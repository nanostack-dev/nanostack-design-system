import { Combobox, Field } from '@nanostackorg/design-system';
import { useEffect, useState } from 'react';

const flows = [
  'Checkout happy path',
  'Checkout declined card',
  'Refund webhook',
  'Invoice paid webhook',
  'Signup and verify email',
  'Rotate API key',
].map((name) => ({ value: name.toLowerCase().replace(/\s+/g, '-'), label: name }));

/** Stands in for a request to the flows API. */
function searchFlows(query: string) {
  return new Promise<typeof flows>((resolve) => {
    setTimeout(
      () => resolve(flows.filter((flow) => flow.label.toLowerCase().includes(query.toLowerCase()))),
      150,
    );
  });
}

export default function Example() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(flows);
  const [selected, setSelected] = useState<(typeof flows)[number] | undefined>();

  useEffect(() => {
    let current = true;
    searchFlows(query).then((found) => {
      if (current) setResults(found);
    });
    return () => {
      current = false;
    };
  }, [query]);

  return (
    <Field label="Flow" description="Searches all flows in the workspace.">
      <Combobox
        items={results}
        selectedOption={selected}
        onValueChange={(value) =>
          setSelected(results.find((flow) => flow.value === value) ?? undefined)
        }
        clientFilter={false}
        onInputValueChange={setQuery}
        placeholder="Search flows"
        emptyText="No flows match"
      />
    </Field>
  );
}
