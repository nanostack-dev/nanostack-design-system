import { CodeBlock } from '@nanostackorg/design-system';

const lines = Array.from(
  { length: 40 },
  (_, index) =>
    `09:14:${String(index).padStart(2, '0')}  step ${index + 1}  POST /v1/payment_intents  201 Created  ${120 + index * 7} ms`,
);

export default function Example() {
  return <CodeBlock title="run_2f9a41.log" language="Log" maxHeight="sm" code={lines.join('\n')} />;
}
