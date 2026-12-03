import { Avatar, AvatarGroup, Inline, Stack } from '@nanostackorg/design-system';

const many = Array.from({ length: 1204 }, (_, index) => `Member ${index + 1}`);

export default function Example() {
  return (
    <Stack gap={4} align="start">
      <Inline gap={3}>
        <Avatar name="" />
        <Avatar name="   " shape="square" />
        <Avatar name="Madonna" />
        <Avatar name="Ōtākou Ngāi Tahu Whānau Trust of Aotearoa" shape="square" />
        <Avatar name="王小明" />
        <Avatar
          name="a-very-long-unbroken-workspace-name-payments-production-eu-west-1"
          shape="square"
        />
      </Inline>
      <AvatarGroup label="All members of the organization" max={3}>
        {many.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
    </Stack>
  );
}
