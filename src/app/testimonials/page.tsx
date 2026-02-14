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
    title: "Testimonials – NEsoft",
    description: "What our clients say about working with NEsoft. Real testimonials from business owners.",
    baseURL: baseURL,
    path: "/testimonials",
    image: `/api/og/generate?title=${encodeURIComponent("Testimonials – NEsoft")}`,
  });
}

export default function Testimonials() {
  const testimonials = [
    {
      quote: "NEsoft transformed our online presence. The booking system they built increased our reservations by 40% in the first month. The team was professional, responsive, and delivered exactly what we needed.",
      author: "Sarah Johnson",
      role: "Restaurant Owner",
      business: "The Garden Bistro",
    },
    {
      quote: "Working with NEsoft was a game-changer for our fitness center. The mobile app they developed has made it so much easier for our members to book classes and track their progress. Highly recommend!",
      author: "Mike Chen",
      role: "Fitness Center Owner",
      business: "FitZone Gym",
    },
    {
      quote: "Professional, reliable, and delivered exactly what we needed. Our new corporate website has received so many compliments, and we've seen a significant increase in inquiries. Great team to work with.",
      author: "Emily Rodriguez",
      role: "Marketing Director",
      business: "TechCorp Solutions",
    },
    {
      quote: "The e-commerce platform NEsoft built for us exceeded our expectations. It's fast, user-friendly, and has all the features we need. Sales have increased by 60% since launch. Couldn't be happier!",
      author: "David Kim",
      role: "Business Owner",
      business: "Urban Fashion Store",
    },
    {
      quote: "NEsoft helped us modernize our booking system. The process was smooth, and they kept us informed every step of the way. The final product is exactly what we envisioned, and our customers love it.",
      author: "Lisa Anderson",
      role: "Salon Owner",
      business: "Elegance Beauty Salon",
    },
    {
      quote: "As a startup, we needed a solution that could scale with us. NEsoft delivered a robust platform that's already handling our growth. Their expertise and support have been invaluable.",
      author: "James Wilson",
      role: "Founder & CEO",
      business: "StartupHub",
    },
  ];

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/testimonials"
        title="Testimonials – NEsoft"
        description="What our clients say about working with NEsoft"
        image={`/api/og/generate?title=${encodeURIComponent("Testimonials – NEsoft")}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          What Our Clients Say
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          Real feedback from businesses we've helped grow
        </Text>
      </Column>

      <Row fillWidth gap="l" wrap s={{ direction: "column" }}>
        {testimonials.map((testimonial, index) => (
          <Column
            key={index}
            flex={1}
            padding="xl"
            border="neutral-alpha-weak"
            radius="m"
            gap="m"
            minWidth={300}
          >
            <Text variant="body-default-l" onBackground="neutral-weak" style={{ fontStyle: "italic" }}>
              "{testimonial.quote}"
            </Text>
            <Column gap="4" marginTop="m">
              <Text variant="body-default-m" onBackground="neutral-strong" weight="strong">
                {testimonial.author}
              </Text>
              <Text variant="body-default-s" onBackground="neutral-weak">
                {testimonial.role}
              </Text>
              <Text variant="body-default-s" onBackground="neutral-weak">
                {testimonial.business}
              </Text>
            </Column>
          </Column>
        ))}
      </Row>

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
          Ready to Join Our Happy Clients?
        </Heading>
        <Text variant="body-default-m" align="center" onBackground="neutral-weak">
          Let's discuss how we can help your business succeed.
        </Text>
        <Text as="a" href="/start-project" variant="body-default-m" onBackground="brand-weak" weight="strong">
          Start Your Project →
        </Text>
      </Column>
    </Column>
  );
}

