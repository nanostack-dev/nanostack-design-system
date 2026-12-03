import type { NoStyleProps } from '../../lib/types';
import { CopyButton } from '../copy-button/copy-button';
import { ScrollArea, type ScrollAreaMaxHeight } from '../scroll-area/scroll-area';

export interface CodeBlockProps extends NoStyleProps {
  /** The code, with its line breaks. Shown as plain monospace text and copied as is. */
  code: string;
  /** A file name or a short caption shown above the code: `checkout.flow.yaml`. */
  title?: string;
  /** The language or format, shown as a label: `JSON`, `YAML`, `cURL`. It does not colour the code. */
  language?: string;
  /**
   * Height limit before the block scrolls: sm 320 px, md 480 px, lg 640 px. `none` shows every line.
   * @default 'none'
   */
  maxHeight?: ScrollAreaMaxHeight;
  /**
   * Shows the copy button.
   * @default true
   */
  copyable?: boolean;
}

/** A multi-line code sample on a subtle surface, with an optional title, language label and copy button. */
export function CodeBlock({
  code,
  title,
  language,
  maxHeight = 'none',
  copyable = true,
}: CodeBlockProps) {
  const hasHeader = Boolean(title || language);
  const label = title ?? (language ? `${language} code` : 'Code');
  return (
    <figure className="ns-code-block" data-has-header={hasHeader || undefined}>
      {hasHeader ? (
        <figcaption className="ns-code-block-header">
          {title ? <span className="ns-code-block-title">{title}</span> : null}
          {language ? <span className="ns-code-block-language">{language}</span> : null}
          {copyable ? (
            <CopyButton value={code} label={title ? `Copy ${title}` : 'Copy code'} size="sm" />
          ) : null}
        </figcaption>
      ) : copyable ? (
        <div className="ns-code-block-float">
          {/* Outline gives the button a solid surface, so code scrolled under it stays out of its way. */}
          <CopyButton value={code} label="Copy code" size="sm" variant="outline" />
        </div>
      ) : null}
      <ScrollArea label={label} orientation="both" maxHeight={maxHeight}>
        <pre className="ns-code-block-pre">
          <code>{code}</code>
        </pre>
      </ScrollArea>
    </figure>
  );
}
