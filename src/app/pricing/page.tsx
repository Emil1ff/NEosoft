import {
  Heading,
  Text,
  Column,
  Row,
  Meta,
  Schema,
  Button,
  Badge,
} from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Pricing – NEsoft",
    description: "Transparent pricing for web and mobile development services. Choose the plan that fits your business needs.",
    baseURL: baseURL,
    path: "/pricing",
    image: `/api/og/generate?title=${encodeURIComponent("Pricing – NEsoft")}`,
  });
}

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "From $2,500",
      description: "Perfect for small businesses and startups getting started online.",
      features: [
        "Responsive Website (up to 5 pages)",
        "Basic SEO Setup",
        "Contact Form",
        "Mobile Optimized",
        "1 Month Support",
        "Basic Analytics",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Business",
      price: "From $7,500",
      description: "Ideal for growing businesses needing more features and functionality.",
      features: [
        "Custom Website (up to 15 pages)",
        "Advanced SEO",
        "E-commerce Integration",
        "Booking System",
        "Admin Dashboard",
        "3 Months Support",
        "Advanced Analytics",
        "Content Management",
      ],
      cta: "Get Started",
      popular: true,
    },
    {
      name: "Advanced",
      price: "Custom",
      description: "Enterprise solutions with custom features and dedicated support.",
      features: [
        "Fully Custom Solution",
        "Mobile App Development",
        "Custom Integrations",
        "Dedicated Support",
        "Priority Updates",
        "Custom Analytics",
        "Training & Documentation",
        "Ongoing Maintenance",
      ],
      cta: "Contact Us",
      popular: false,
    },
  ];

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/pricing"
        title="Pricing – NEsoft"
        description="Transparent pricing for web and mobile development"
        image={`/api/og/generate?title=${encodeURIComponent("Pricing – NEsoft")}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          Pricing
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          Transparent pricing for projects of all sizes
        </Text>
      </Column>

      <Row fillWidth gap="l" wrap s={{ direction: "column" }}>
        {plans.map((plan) => (
          <Column
            key={plan.name}
            flex={1}
            padding="xl"
            border={plan.popular ? "brand-alpha-medium" : "neutral-alpha-weak"}
            radius="m"
            background={plan.popular ? "brand-alpha-weak" : undefined}
            gap="m"
            minWidth={250}
          >
            {plan.popular && (
              <Badge
                background="brand-alpha-weak"
                paddingX="8"
                paddingY="4"
                onBackground="brand-weak"
                textVariant="label-default-s"
                arrow={false}
                radius="full"
              >
                Most Popular
              </Badge>
            )}
            <Heading as="h2" variant="display-strong-s" align="center">
              {plan.name}
            </Heading>
            <Text variant="display-strong-l" align="center" onBackground="brand-weak">
              {plan.price}
            </Text>
            <Text variant="body-default-m" align="center" onBackground="neutral-weak" marginBottom="m">
              {plan.description}
            </Text>
            <Column gap="m" marginBottom="l">
              {plan.features.map((feature, index) => (
                <Row key={index} gap="8" vertical="center">
                  <Text variant="body-default-m" onBackground="brand-weak">✓</Text>
                  <Text variant="body-default-m" onBackground="neutral-weak">
                    {feature}
                  </Text>
                </Row>
              ))}
            </Column>
            <Button
              href={plan.name === "Advanced" ? "/contact" : "/start-project"}
              variant={plan.popular ? "primary" : "secondary"}
              size="m"
              fillWidth
              arrowIcon
            >
              {plan.cta}
            </Button>
          </Column>
        ))}
      </Row>

      <Column
        fillWidth
        padding="xl"
        border="neutral-alpha-weak"
        radius="m"
        gap="m"
        align="center"
        marginTop="xl"
      >
        <Heading as="h2" variant="display-strong-s" align="center">
          Need a Custom Quote?
        </Heading>
        <Text variant="body-default-m" align="center" onBackground="neutral-weak">
          Every project is unique. Contact us for a personalized quote tailored to your specific needs.
        </Text>
        <Button href="/contact" variant="secondary" size="m" arrowIcon>
          Contact Us
        </Button>
      </Column>
    </Column>
  );
}

