import { Avatar, AvatarGroup, Stack } from '@nanostackorg/design-system';

const members = [
  'Maya Okafor',
  'Tomás Ibarra',
  'Priya Raman',
  'Jonas Weber',
  'Lea Fontaine',
  'Sam Adeyemi',
  'Yuki Tanaka',
];

export default function Example() {
  return (
    <Stack gap={4} align="start">
      <AvatarGroup label="Workspace members">
        {members.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
      <AvatarGroup label="Environment owners" max={3} size="sm">
        {members.slice(0, 3).map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
      <AvatarGroup label="Organizations" shape="square" max={2}>
        <Avatar name="Acme Payments" />
        <Avatar name="Northwind Logistics" />
        <Avatar name="Globex" />
      </AvatarGroup>
    </Stack>
  );
}
