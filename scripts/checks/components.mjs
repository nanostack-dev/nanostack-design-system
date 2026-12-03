// Contract checks that need the TypeScript compiler API instead of a regex. Used by
// scripts/check-components.mjs and proved by scripts/test/check-components.test.mjs.
import ts from 'typescript';

/** Names that must be absent or `never` on every component's props. */
const CLOSED = ['className', 'style'];

/**
 * Props of the exported components of one module that accept className or style.
 * @param {ts.Program} program
 * @param {string} indexFile the component folder's index.ts
 * @param {string[]} names exported names to inspect (meta.exports)
 * @returns {string[]} messages
 */
export function openProps(program, indexFile, names) {
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(indexFile);
  if (!source) return [`cannot read ${indexFile}`];
  const moduleSymbol = checker.getSymbolAtLocation(source);
  if (!moduleSymbol) return [];
  const exports = new Map(checker.getExportsOfModule(moduleSymbol).map((s) => [s.name, s]));
  const messages = [];
  for (const name of names) {
    const symbol = exports.get(name);
    if (!symbol) continue;
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
    const type = checker.getTypeOfSymbolAtLocation(target, target.valueDeclaration ?? source);
    const first = type.getCallSignatures()[0]?.getParameters()[0];
    if (!first) continue; // not a component: a hook, a constant or a type
    const props = checker.getTypeOfSymbolAtLocation(first, first.valueDeclaration ?? source);
    for (const prop of CLOSED) {
      const member = checker.getPropertyOfType(props, prop);
      if (!member) continue;
      const memberType = checker.getTypeOfSymbolAtLocation(
        member,
        member.valueDeclaration ?? source,
      );
      // `className?: never` reads as `undefined` under strictNullChecks.
      const definite = checker.getNonNullableType(memberType);
      if (!(definite.flags & ts.TypeFlags.Never)) {
        messages.push(
          `${name} accepts \`${prop}\` (typed ${checker.typeToString(memberType)}); closed components type it \`never\``,
        );
      }
    }
  }
  return messages;
}

function walk(node, visit) {
  visit(node);
  ts.forEachChild(node, (child) => walk(child, visit));
}

const parse = (text, file) =>
  ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

/** Every module specifier a file loads: import, export-from, import(), require(). */
export function moduleSpecifiers(text, file = 'example.tsx') {
  const found = [];
  walk(parse(text, file), (node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteralLike(node.moduleSpecifier)
    ) {
      found.push(node.moduleSpecifier.text);
    } else if (ts.isImportEqualsDeclaration(node)) {
      const ref = node.moduleReference;
      if (ts.isExternalModuleReference(ref) && ts.isStringLiteralLike(ref.expression))
        found.push(ref.expression.text);
    } else if (ts.isCallExpression(node)) {
      const callee = node.expression;
      const isLoad =
        callee.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(callee) && callee.text === 'require');
      const arg = node.arguments[0];
      if (isLoad)
        found.push(arg && ts.isStringLiteralLike(arg) ? arg.text : '<dynamic expression>');
    }
  });
  return found;
}

/** Base UI `*.Portal` elements without a `container` prop: popups would escape the themed root. */
export function portalsWithoutContainer(text, file = 'component.tsx') {
  const missing = [];
  const sourceFile = parse(text, file);
  walk(sourceFile, (node) => {
    if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) return;
    const tag = node.tagName.getText(sourceFile);
    if (!/\.Portal$/.test(tag)) return;
    const hasContainer = node.attributes.properties.some(
      (attr) =>
        ts.isJsxSpreadAttribute(attr) ||
        (ts.isJsxAttribute(attr) && attr.name.getText(sourceFile) === 'container'),
    );
    if (!hasContainer) {
      const { line } = sourceFile.getLineAndCharacterOfPosition(node.getStart());
      missing.push(`<${tag}> at line ${line + 1} has no container prop`);
    }
  });
  return missing;
}

/** A program over the repository's tsconfig, so props types resolve like the build sees them. */
export function createProgram(root, configName = 'tsconfig.json') {
  const configPath = ts.findConfigFile(root, ts.sys.fileExists, configName);
  const config = ts.readConfigFile(configPath, ts.sys.readFile);
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  return ts.createProgram(parsed.fileNames, parsed.options);
}

export { ts };
