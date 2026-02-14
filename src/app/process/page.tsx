import {
  Heading,
  Text,
  Column,
  Row,
  Meta,
  Schema,
} from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Our Process – NEsoft",
    description: "Our 6-step development process: Discovery, Planning, Design, Development, Testing, and Launch.",
    baseURL: baseURL,
    path: "/process",
    image: `/api/og/generate?title=${encodeURIComponent("Our Process – NEsoft")}`,
  });
}

export default function Process() {
  const steps = [
    {
      number: 1,
      title: "Discovery",
      description: "We start by understanding your business, goals, and requirements. Through detailed discussions, we identify the best approach and create a comprehensive project plan.",
    },
    {
      number: 2,
      title: "Planning",
      description: "We create a detailed roadmap, define features, set milestones, and establish timelines. This phase ensures everyone is aligned before development begins.",
    },
    {
      number: 3,
      title: "Design",
      description: "Our design phase focuses on creating intuitive user interfaces and experiences. We create wireframes, mockups, and prototypes that align with your brand and user needs.",
    },
    {
      number: 4,
      title: "Development",
      description: "Using modern technologies and best practices, we build your solution with clean, maintainable code. We follow agile methodologies and keep you updated throughout.",
    },
    {
      number: 5,
      title: "Testing",
      description: "Rigorous testing ensures quality and performance. We test functionality, compatibility, security, and user experience to deliver a reliable product.",
    },
    {
      number: 6,
      title: "Launch",
      description: "We deploy your solution and provide training and documentation. Post-launch support ensures everything runs smoothly as you grow.",
    },
  ];

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/process"
        title="Our Process – NEsoft"
        description="Our 6-step development process"
        image={`/api/og/generate?title=${encodeURIComponent("Our Process – NEsoft")}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          Our Process
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          A structured approach to delivering exceptional results
        </Text>
      </Column>

      <Column fillWidth gap="xl">
        {steps.map((step) => (
          <Row
            key={step.number}
            fillWidth
            gap="l"
            s={{ direction: "column" }}
            padding="l"
            border="neutral-alpha-weak"
            radius="m"
          >
            <Column minWidth="80" horizontal="center" vertical="center">
              <Text
                variant="display-strong-xl"
                onBackground="brand-weak"
                style={{ fontSize: "3rem", lineHeight: "1" }}
              >
                {step.number}
              </Text>
            </Column>
            <Column flex={1} gap="m">
              <Heading as="h2" variant="display-strong-s">
                {step.title}
              </Heading>
              <Text variant="body-default-l" onBackground="neutral-weak">
                {step.description}
              </Text>
            </Column>
          </Row>
        ))}
      </Column>

      <Column
        fillWidth
        padding="xl"
        border="brand-alpha-medium"
        radius="m"
        background="brand-alpha-weak"
        gap="m"
        align="center"
        marginTop="xl"
      >
        <Heading as="h2" variant="display-strong-s" align="center">
          Ready to Start?
        </Heading>
        <Text variant="body-default-m" align="center" onBackground="neutral-weak">
          Let's begin your project with our proven process.
        </Text>
        <Text as="a" href="/start-project" variant="body-default-m" onBackground="brand-weak" weight="strong">
          Start Your Project →
        </Text>
      </Column>
    </Column>
  );
}

