import {
  Heading,
  Text,
  Column,
  Row,
  Meta,
  Schema,
  Tag,
} from "@once-ui-system/core";
import { baseURL, person } from "@/resources";

export async function generateMetadata() {
  return Meta.generate({
    title: "Services – NEsoft",
    description: "Our web and mobile development services: Business Websites, E-commerce Platforms, Booking Systems, Admin Dashboards, and Mobile Applications.",
    baseURL: baseURL,
    path: "/services",
    image: `/api/og/generate?title=${encodeURIComponent("Services – NEsoft")}`,
  });
}

export default function Services() {
  const services = [
    {
      title: "Business Websites",
      description: "Modern, responsive websites that represent your brand and drive results. Perfect for businesses looking to establish a strong online presence.",
      whoFor: "Small to medium businesses, startups, and organizations",
      features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Modern UI/UX"],
    },
    {
      title: "E-commerce Platforms",
      description: "Full-featured online stores with secure payment processing, inventory management, and order tracking. Built to scale with your business.",
      whoFor: "Retailers, online stores, and businesses selling products online",
      features: ["Payment Integration", "Inventory Management", "Order Tracking", "Admin Dashboard"],
    },
    {
      title: "Booking Systems",
      description: "Custom booking and scheduling platforms for service-based businesses. Streamline appointments and manage your calendar efficiently.",
      whoFor: "Restaurants, fitness centers, salons, clinics, and service providers",
      features: ["Calendar Integration", "Real-time Availability", "Email Notifications", "Customer Management"],
    },
    {
      title: "Admin Dashboards",
      description: "Powerful admin panels and management systems to control your business operations. Monitor analytics, manage content, and track performance.",
      whoFor: "Businesses needing internal tools, content management, and data analytics",
      features: ["Data Analytics", "Content Management", "User Management", "Custom Reports"],
    },
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile applications for iOS and Android. Reach your customers wherever they are with a seamless mobile experience.",
      whoFor: "Businesses wanting to expand to mobile, startups, and established companies",
      features: ["iOS & Android", "Cross-platform", "Offline Support", "Push Notifications"],
    },
  ];

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/services"
        title="Services – NEsoft"
        description="Our web and mobile development services"
        image={`/api/og/generate?title=${encodeURIComponent("Services – NEsoft")}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          Our Services
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          Comprehensive web and mobile development solutions for your business
        </Text>
      </Column>

      <Column fillWidth gap="xl">
        {services.map((service, index) => (
          <Column
            key={service.title}
            fillWidth
            padding="l"
            border="neutral-alpha-weak"
            radius="m"
            gap="m"
          >
            <Heading as="h2" variant="display-strong-s">
              {service.title}
            </Heading>
            <Text variant="body-default-l" onBackground="neutral-weak">
              {service.description}
            </Text>
            <Column gap="8" marginTop="m">
              <Text variant="body-default-s" onBackground="neutral-strong" weight="strong">
                Perfect for:
              </Text>
              <Text variant="body-default-m" onBackground="neutral-weak">
                {service.whoFor}
              </Text>
            </Column>
            <Row wrap gap="8" paddingTop="m">
              {service.features.map((feature) => (
                <Tag key={feature} size="m">
                  {feature}
                </Tag>
              ))}
            </Row>
          </Column>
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
          Ready to Get Started?
        </Heading>
        <Text variant="body-default-m" align="center" onBackground="neutral-weak">
          Let's discuss which service is right for your business.
        </Text>
        <Row gap="m" s={{ direction: "column" }}>
          <Text as="a" href="/start-project" variant="body-default-m" onBackground="brand-weak" weight="strong">
            Start Your Project →
          </Text>
          <Text as="a" href="/contact" variant="body-default-m" onBackground="neutral-weak">
            Contact Us →
          </Text>
        </Row>
      </Column>
    </Column>
  );
}

