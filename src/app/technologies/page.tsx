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
    title: "Technologies – NEsoft",
    description: "Our technology stack: React, Next.js, .NET, NestJS, React Native, SpringBoot, and more.",
    baseURL: baseURL,
    path: "/technologies",
    image: `/api/og/generate?title=${encodeURIComponent("Technologies – NEsoft")}`,
  });
}

export default function Technologies() {
  const techCategories = [
    {
      title: "Frontend",
      description: "Modern frontend technologies for building responsive and interactive user interfaces.",
      technologies: [
        { name: "React", description: "Component-based UI library" },
        { name: "Next.js", description: "React framework for production" },
        { name: "TypeScript", description: "Typed JavaScript for better code quality" },
        { name: "HTML5 & CSS3", description: "Modern web standards" },
      ],
    },
    {
      title: "Backend",
      description: "Robust backend solutions built with enterprise-grade technologies.",
      technologies: [
        { name: ".NET", description: "Microsoft's powerful framework" },
        { name: "C#", description: "Modern object-oriented language" },
        { name: "NestJS", description: "Progressive Node.js framework" },
        { name: "SpringBoot", description: "Java-based application framework" },
        { name: "Java", description: "Enterprise-level programming language" },
      ],
    },
    {
      title: "Mobile",
      description: "Cross-platform mobile development for iOS and Android.",
      technologies: [
        { name: "React Native", description: "Cross-platform mobile framework" },
        { name: "iOS Development", description: "Native iOS applications" },
        { name: "Android Development", description: "Native Android applications" },
      ],
    },
    {
      title: "Deployment & Infrastructure",
      description: "Cloud-ready solutions with scalable infrastructure.",
      technologies: [
        { name: "Cloud Deployment", description: "AWS, Azure, Vercel, and more" },
        { name: "CI/CD", description: "Automated deployment pipelines" },
        { name: "Docker", description: "Containerization for consistent deployments" },
        { name: "Database Management", description: "SQL and NoSQL solutions" },
      ],
    },
  ];

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/technologies"
        title="Technologies – NEsoft"
        description="Our technology stack and expertise"
        image={`/api/og/generate?title=${encodeURIComponent("Technologies – NEsoft")}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column 
        fillWidth 
        horizontal="center" 
        gap="m" 
        marginBottom="xl"
        s={{ gap: "s", marginBottom: "l" }}
      >
        <Heading 
          variant="display-strong-l" 
          align="center" 
          wrap="balance"
        >
          Technologies We Use
        </Heading>
        <Text 
          variant="heading-default-xl" 
          align="center" 
          onBackground="neutral-weak" 
          wrap="balance"
        >
          Modern tools and frameworks for building scalable solutions
        </Text>
      </Column>

      <Column fillWidth gap="xl">
        {techCategories.map((category) => (
          <Column
            key={category.title}
            fillWidth
            padding="l"
            border="neutral-alpha-weak"
            radius="m"
            gap="m"
            s={{ padding: "m", gap: "s" }}
          >
            <Heading as="h2" variant="display-strong-s">
              {category.title}
            </Heading>
            <Text 
              variant="body-default-m" 
              onBackground="neutral-weak" 
              marginBottom="m"
            >
              {category.description}
            </Text>
            <Column gap="m">
              {category.technologies.map((tech) => (
                <Row 
                  key={tech.name} 
                  fillWidth 
                  gap="m" 
                  vertical="start"
                  s={{ direction: "column", gap: "s", vertical: "start" }}
                >
                  <Tag size="l" s={{ size: "m" }}>{tech.name}</Tag>
                  <Text 
                    variant="body-default-m" 
                    onBackground="neutral-weak"
                  >
                    {tech.description}
                  </Text>
                </Row>
              ))}
            </Column>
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
        s={{ padding: "l", gap: "s", marginTop: "l" }}
      >
        <Heading 
          as="h2" 
          variant="display-strong-s" 
          align="center"
        >
          Have Questions About Our Stack?
        </Heading>
        <Text 
          variant="body-default-m" 
          align="center" 
          onBackground="neutral-weak"
        >
          We're happy to discuss which technologies are best for your project.
        </Text>
        <Text 
          as="a" 
          href="/contact" 
          variant="body-default-m" 
          onBackground="brand-weak" 
          weight="strong"
        >
          Contact Us →
        </Text>
      </Column>
    </Column>
  );
}

