import { Button, Dialog, DialogClose, Stack, Text } from '@nanostackorg/design-system';

const steps = Array.from(
  { length: 24 },
  (_, index) =>
    `Step ${index + 1}: assert response status is 200 and body.data.object.status equals "succeeded"`,
);

export default function Example() {
  return (
    <Dialog
      trigger={<Button>Review imported steps</Button>}
      title="Review the 24 steps imported from payment-intents-reconciliation-production.openapi.yaml before saving"
      footer={
        <>
          <DialogClose />
          <Button variant="solid" tone="accent">
            Save flow
          </Button>
        </>
      }
    >
      <Stack gap={2}>
        {steps.map((step) => (
          <Text key={step} size="sm">
            {step}
          </Text>
        ))}
      </Stack>
    </Dialog>
  );
}
