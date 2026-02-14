import {
  Heading,
  Text,
  Column,
  Button,
} from "@once-ui-system/core";

export default function ThankYou() {
  return (
    <Column maxWidth="m" paddingTop="24" gap="xl" horizontal="center" align="center" vertical="center" style={{ minHeight: "60vh" }}>
      <Column maxWidth="s" gap="l" horizontal="center" align="center">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          Thank You!
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          We've received your message
        </Text>
        <Text variant="body-default-l" align="center" onBackground="neutral-weak" wrap="balance">
          Our team will review your request and get back to you within 24 hours. We're excited to work with you!
        </Text>
        <Column gap="m" paddingTop="l">
          <Button href="/" variant="primary" size="m" arrowIcon>
            Back to Home
          </Button>
          <Button href="/portfolio" variant="secondary" size="m">
            View Our Work
          </Button>
        </Column>
      </Column>
    </Column>
  );
}

