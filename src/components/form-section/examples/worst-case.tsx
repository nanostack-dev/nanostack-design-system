import { Field, FormSection, Input } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <FormSection
      title="payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling"
      description="Reconciles 12,345,678 settled payments against the ledger every night and retries failed lookups for up to 72 hours before posting the unmatched ones to the finance channel, where the on-call member triages them."
    >
      <Field label="Webhook URL">
        <Input
          defaultValue="https://hooks.example.com/services/T0123456789/B0123456789/XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
          width="fill"
        />
      </Field>
      <Field label="Signing secret" optional>
        <Input width="fill" />
      </Field>
    </FormSection>
  );
}
