import {
  Heading,
  Text,
  Button,
  RevealFx,
  Column,
  Row,
  Schema,
  Meta,
  Line,
  Tag,
  Badge,
  Icon,
} from "@once-ui-system/core";
import { home, person, baseURL, routes } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { ScrollReveal } from "@/components/ScrollReveal";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <Column maxWidth="m" gap="xl" paddingY="xl" paddingX="l" horizontal="center" fillWidth>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      
      {/* Hero Section */}
      <Column fillWidth horizontal="center" gap="l" paddingY="l" marginBottom="l">
        <Column maxWidth="l" horizontal="center" align="center" gap="l">
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="8">
              <Badge
                background="brand-alpha-weak"
              paddingX="16"
              paddingY="s"
              onBackground="brand-strong"
                textVariant="label-default-s"
                arrow={false}
              >
              <Row gap="8" vertical="center">
                <Icon name="rocket" onBackground="brand-strong" />
                <Text onBackground="brand-strong" weight="strong">Modern Digital Solutions</Text>
              </Row>
              </Badge>
            </RevealFx>
          
          <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="24">
            <Heading wrap="balance" variant="display-strong-xl" align="center">
              {home.headline}
            </Heading>
          </RevealFx>
          
          <RevealFx translateY="8" delay={0.2} fillWidth horizontal="center" paddingBottom="l">
            <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-l" align="center" style={{ maxWidth: "48rem" }}>
              {home.subline}
            </Text>
          </RevealFx>
          
          <RevealFx paddingTop="8" delay={0.4} horizontal="center" gap="m" s={{ direction: "column", horizontal: "center" }}>
            <Button
              data-border="rounded"
              href="/start-project"
              variant="primary"
              size="l"
              weight="strong"
              arrowIcon
            >
              Start Your Project
            </Button>
            <Button
              data-border="rounded"
              href="/portfolio"
              variant="secondary"
              size="l"
              weight="default"
              arrowIcon
            >
              View Our Work
            </Button>
          </RevealFx>

          <RevealFx delay={0.6} horizontal="center" paddingTop="l">
            <Row gap="l" wrap horizontal="center" s={{ direction: "column", gap: "m" }}>
              <Row gap="8" vertical="center">
                <Icon name="check" onBackground="brand-weak" />
                <Text variant="body-default-m" onBackground="neutral-weak">Fast Delivery</Text>
              </Row>
              <Row gap="8" vertical="center">
                <Icon name="check" onBackground="brand-weak" />
                <Text variant="body-default-m" onBackground="neutral-weak">Modern Stack</Text>
              </Row>
              <Row gap="8" vertical="center">
                <Icon name="check" onBackground="brand-weak" />
                <Text variant="body-default-m" onBackground="neutral-weak">24/7 Support</Text>
              </Row>
            </Row>
          </RevealFx>
        </Column>
      </Column>

      {/* Services Preview */}
      <ScrollReveal direction="up" distance={30} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Our Services
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Comprehensive solutions to help your business thrive in the digital world
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="m" wrap s={{ direction: "column", gap: "m" }} className="services-cards-row">
            <ScrollReveal direction="up" distance={30} delay={0}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="globe" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Business Websites</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Modern, responsive websites that represent your brand and drive results.
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={100}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="grid" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">E-commerce Platforms</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Full-featured online stores with secure payment processing and inventory management.
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={200}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="calendar" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Booking Systems</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Custom booking and scheduling platforms for service-based businesses.
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={300}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="rocket" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Mobile Apps</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Native and cross-platform mobile applications for iOS and Android.
                </Text>
              </Column>
            </ScrollReveal>
          </Row>
          <ScrollReveal direction="fade" delay={400}>
            <Row fillWidth horizontal="center" paddingTop="m">
              <Button href="/services" variant="secondary" size="m" arrowIcon>
                View All Services
              </Button>
            </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>

      {/* Why Choose Us */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Why Choose NEsoft
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                We deliver exceptional results through expertise, innovation, and dedication
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="m" wrap s={{ direction: "column", gap: "m" }} className="equal-height-cards-row">
            <ScrollReveal direction="up" distance={30} delay={0}>
              <Column flex={1} gap="m" minWidth={220} padding="l" border="neutral-alpha-weak" radius="m" style={{ minWidth: "220px", maxWidth: "100%" }} className="equal-height-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="rocket" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Performance Focus</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  We build fast, scalable solutions that perform under any load.
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={150}>
              <Column flex={1} gap="m" minWidth={220} padding="l" border="neutral-alpha-weak" radius="m" style={{ minWidth: "220px", maxWidth: "100%" }} className="equal-height-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="document" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Modern Stack</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Using the latest technologies to ensure your solution stays current.
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={300}>
              <Column flex={1} gap="m" minWidth={220} padding="l" border="neutral-alpha-weak" radius="m" style={{ minWidth: "220px", maxWidth: "100%" }} className="equal-height-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="person" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">User Experience</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Every project prioritizes intuitive design and seamless user experience.
                </Text>
              </Column>
            </ScrollReveal>
          </Row>
        </Column>
      </ScrollReveal>

      {/* Featured Projects */}
      <ScrollReveal direction="up" distance={50} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Featured Projects
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Explore some of our recent work and see how we've helped businesses succeed
              </Text>
            </Column>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={200}>
            <Projects range={[1, 3]} />
          </ScrollReveal>
          <ScrollReveal direction="fade" delay={400}>
            <Row fillWidth horizontal="center" paddingTop="m">
              <Button href="/portfolio" variant="secondary" size="m" arrowIcon>
                View Full Portfolio
              </Button>
            </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>

      {/* Process Preview */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Our Process
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                A proven methodology that ensures successful project delivery
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="m" wrap s={{ direction: "column", gap: "m" }} className="equal-height-cards-row">
            {["Discovery", "Planning", "Design", "Development", "Testing", "Launch"].map((step, index) => (
              <ScrollReveal key={step} direction="up" distance={30} delay={index * 100}>
                <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={140} horizontal="center" style={{ minWidth: "140px", maxWidth: "100%" }} className="equal-height-card">
                  <Column padding="m" background="brand-alpha-weak" radius="full" marginBottom="s">
                    <Text variant="heading-strong-l" onBackground="brand-strong">{index + 1}</Text>
                  </Column>
                  <Text variant="body-strong-m" align="center">{step}</Text>
                </Column>
              </ScrollReveal>
            ))}
          </Row>
          <ScrollReveal direction="fade" delay={600}>
            <Row fillWidth horizontal="center" paddingTop="m">
              <Button href="/process" variant="secondary" size="m" arrowIcon>
                Learn More About Our Process
              </Button>
            </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>

      {/* Tech Stack */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Technologies We Use
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Built with cutting-edge technologies for modern, scalable solutions
              </Text>
            </Column>
          </ScrollReveal>
          <Row 
            fillWidth 
            gap="m" 
            wrap 
            horizontal="center" 
            s={{ gap: "s" }}
          >
            {["React", "Next.js", ".NET", "NestJS", "React Native", "SpringBoot", "Java", "C#"].map((tech, index) => (
              <ScrollReveal key={tech} direction="fade" distance={20} delay={index * 50}>
                <Tag size="m" s={{ size: "s" }}>{tech}</Tag>
              </ScrollReveal>
            ))}
          </Row>
          <ScrollReveal direction="fade" delay={400}>
            <Row fillWidth horizontal="center" paddingTop="m">
              <Button href="/technologies" variant="secondary" size="m" arrowIcon>
                View Full Tech Stack
              </Button>
            </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>

      {/* Testimonials Preview */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl" paddingY="xl" background="surface" radius="l" padding="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                What Our Clients Say
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Don't just take our word for it - hear from businesses we've helped succeed
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="l" wrap s={{ direction: "column", gap: "m" }} className="equal-height-cards-row">
            <ScrollReveal direction="up" distance={30} delay={0}>
              <Column flex={1} padding="xl" border="neutral-alpha-medium" radius="l" gap="m" minWidth={280} background="page" style={{ minWidth: "280px", maxWidth: "100%" }} className="equal-height-card">
                <Row gap="m" vertical="center" marginBottom="m">
                  <Icon name="book" size="l" onBackground="brand-weak" />
                  <Text variant="body-default-l" onBackground="neutral-weak" style={{ fontStyle: "italic" }}>
                    "NEsoft transformed our online presence. The booking system they built increased our reservations by 40%."
                  </Text>
                </Row>
                <Text variant="body-strong-s" onBackground="brand-weak">— Restaurant Owner</Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={200}>
              <Column flex={1} padding="xl" border="neutral-alpha-medium" radius="l" gap="m" minWidth={280} background="page" style={{ minWidth: "280px", maxWidth: "100%" }} className="equal-height-card">
                <Row gap="m" vertical="center" marginBottom="m">
                  <Icon name="book" size="l" onBackground="brand-weak" />
                  <Text variant="body-default-l" onBackground="neutral-weak" style={{ fontStyle: "italic" }}>
                    "Professional, reliable, and delivered exactly what we needed. Highly recommend their services."
                  </Text>
                </Row>
                <Text variant="body-strong-s" onBackground="brand-weak">— Business Owner</Text>
              </Column>
            </ScrollReveal>
          </Row>
          <ScrollReveal direction="fade" delay={400}>
            <Row fillWidth horizontal="center" paddingTop="m">
              <Button href="/testimonials" variant="secondary" size="m" arrowIcon>
                Read More Testimonials
              </Button>
            </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>

      {/* Statistics Section */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl" paddingY="xl" background="surface" radius="l" padding="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Our Impact
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Numbers that reflect our commitment to excellence
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="l" wrap horizontal="center" s={{ gap: "m" }}>
            {[
              { number: "50+", label: "Projects Completed" },
              { number: "30+", label: "Happy Clients" },
              { number: "5+", label: "Years Experience" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <ScrollReveal key={stat.label} direction="up" distance={30} delay={index * 100}>
                <Column horizontal="center" align="center" gap="s" padding="l" minWidth={180} style={{ minWidth: "180px", maxWidth: "100%" }}>
                  <Heading variant="display-strong-l" onBackground="brand-weak">
                    {stat.number}
                  </Heading>
                  <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                    {stat.label}
                  </Text>
                </Column>
              </ScrollReveal>
            ))}
          </Row>
        </Column>
      </ScrollReveal>

      {/* Industries We Serve */}
      <ScrollReveal direction="up" distance={30} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Industries We Serve
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                We work with businesses across various industries to deliver tailored solutions
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="m" wrap s={{ direction: "column", gap: "m" }} className="services-cards-row">
            <ScrollReveal direction="up" distance={30} delay={0}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="globe" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Restaurants & Food</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Online ordering, reservations, and delivery platforms
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={100}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="rocket" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Fitness & Wellness</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Booking systems, member management, and class scheduling
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={200}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="grid" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">E-commerce & Retail</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Online stores, inventory management, and payment solutions
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={300}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="person" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Healthcare</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Appointment booking, patient management, and telemedicine
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={400}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="document" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Education</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Learning platforms, course management, and student portals
                </Text>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={500}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" minWidth={240} style={{ minWidth: "240px", maxWidth: "100%" }} className="service-card">
                <Row gap="m" vertical="center" marginBottom="s">
                  <Icon name="home" size="m" onBackground="brand-weak" />
                  <Heading as="h3" variant="heading-strong-m">Real Estate</Heading>
                </Row>
                <Text onBackground="neutral-weak" variant="body-default-m">
                  Property listings, virtual tours, and client management
                </Text>
              </Column>
            </ScrollReveal>
          </Row>
        </Column>
      </ScrollReveal>

      {/* FAQ Section */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl" paddingY="xl" background="surface" radius="l" padding="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Frequently Asked Questions
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Common questions about our services and process
              </Text>
            </Column>
          </ScrollReveal>
          <Column fillWidth gap="m" maxWidth="l">
            {[
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on complexity. A simple website typically takes 2-4 weeks, while complex platforms may take 2-3 months. We provide detailed timelines during the planning phase.",
              },
              {
                question: "Do you provide ongoing support?",
                answer: "Yes, we offer 24/7 support and maintenance packages. We ensure your solution stays updated, secure, and performs optimally after launch.",
              },
              {
                question: "What technologies do you use?",
                answer: "We use modern, industry-standard technologies including React, Next.js, .NET, NestJS, and React Native. Our stack is chosen based on your project requirements.",
              },
              {
                question: "Can you work with our existing systems?",
                answer: "Absolutely! We can integrate with your current systems, APIs, and third-party services to create seamless workflows.",
              },
            ].map((faq, index) => (
              <ScrollReveal key={faq.question} direction="fade" delay={index * 100}>
                <Column padding="l" border="neutral-alpha-weak" radius="m" gap="s">
                  <Heading as="h3" variant="heading-strong-m" marginBottom="s">
                    {faq.question}
                  </Heading>
                  <Text variant="body-default-m" onBackground="neutral-weak">
                    {faq.answer}
                  </Text>
                </Column>
              </ScrollReveal>
            ))}
          </Column>
          <ScrollReveal direction="fade" delay={400}>
            <Row fillWidth horizontal="center" paddingTop="m">
              <Button href="/contact" variant="secondary" size="m" arrowIcon>
                Have More Questions? Contact Us
              </Button>
          </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>

      {/* Contact Info Section */}
      <ScrollReveal direction="up" distance={40} delay={0}>
        <Column fillWidth gap="l" marginBottom="xl">
          <ScrollReveal direction="fade" delay={100}>
            <Column fillWidth horizontal="center" gap="s" marginBottom="xl">
              <Heading as="h2" variant="display-strong-s" align="center">
                Get In Touch
              </Heading>
              <Text variant="body-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
                Ready to discuss your project? We're here to help
              </Text>
            </Column>
          </ScrollReveal>
          <Row fillWidth gap="m" wrap horizontal="center" s={{ direction: "column", gap: "m" }} className="services-cards-row">
            <ScrollReveal direction="up" distance={30} delay={0}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" align="center" minWidth={200} style={{ minWidth: "200px", maxWidth: "100%" }} className="service-card">
                <Icon name="email" size="l" onBackground="brand-weak" />
                <Heading as="h3" variant="heading-strong-m" align="center">
                  Email Us
                </Heading>
                <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                  info@nesoft.com
                </Text>
                <Button href="mailto:info@nesoft.com" variant="secondary" size="s">
                  Send Email
                </Button>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={150}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" align="center" minWidth={200} style={{ minWidth: "200px", maxWidth: "100%" }} className="service-card">
                <Icon name="calendar" size="l" onBackground="brand-weak" />
                <Heading as="h3" variant="heading-strong-m" align="center">
                  Schedule a Call
                </Heading>
                <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                  Book a free consultation
                </Text>
                <Button href="/contact" variant="secondary" size="s">
                  Book Now
                </Button>
              </Column>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={300}>
              <Column flex={1} padding="l" border="neutral-alpha-weak" radius="m" gap="m" align="center" minWidth={200} style={{ minWidth: "200px", maxWidth: "100%" }} className="service-card">
                <Icon name="rocket" size="l" onBackground="brand-weak" />
                <Heading as="h3" variant="heading-strong-m" align="center">
                  Start a Project
                </Heading>
                <Text variant="body-default-m" align="center" onBackground="neutral-weak">
                  Get a quote today
                </Text>
                <Button href="/start-project" variant="secondary" size="s">
                  Get Started
                </Button>
              </Column>
            </ScrollReveal>
          </Row>
        </Column>
      </ScrollReveal>

      {/* CTA Banner */}
      <ScrollReveal direction="up" distance={50} delay={0}>
        <Column 
          fillWidth 
          padding="l" 
          border="brand-alpha-strong" 
          radius="l" 
          gap="m" 
          align="center"
          marginTop="l"
          style={{
            background: "linear-gradient(135deg, rgba(111, 148, 241, 0.15) 0%, rgba(255, 107, 107, 0.1) 100%)",
          }}
        >
          <ScrollReveal direction="fade" delay={100}>
            <Heading as="h2" variant="display-strong-m" align="center">
              Ready to Start Your Project?
            </Heading>
          </ScrollReveal>
          <ScrollReveal direction="fade" delay={200}>
            <Text variant="heading-default-m" align="center" onBackground="neutral-weak" style={{ maxWidth: "40rem" }}>
              Let's discuss how we can help bring your vision to life. Get a free consultation today.
            </Text>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={20} delay={300}>
            <Row gap="m" s={{ direction: "column" }}>
              <Button href="/start-project" variant="primary" size="l" weight="strong" arrowIcon>
                Start Your Project
              </Button>
              <Button href="/contact" variant="secondary" size="l">
                Contact Us
              </Button>
            </Row>
          </ScrollReveal>
        </Column>
      </ScrollReveal>
    </Column>
  );
}
