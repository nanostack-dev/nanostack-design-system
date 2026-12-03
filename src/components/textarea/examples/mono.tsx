import { Field, Textarea } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Field label="Request body" description="Sent as application/json.">
      <Textarea
        mono
        rows={5}
        defaultValue={'{\n  "order_id": "ord_9f3a",\n  "amount": 4200,\n  "currency": "eur"\n}'}
      />
    </Field>
  );
}
