import type { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";
import React from "react";

const person: Person = {
  firstName: "NEsoft",
  lastName: "",
  name: "NEsoft",
  role: "Web & Mobile Development Agency",
  avatar: "/images/avatar.jpg",
  email: "info@nesoft.com",
  location: "Asia/Baku", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Azerbaijani"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to NEsoft Newsletter</>,
  description: <>Stay updated with our latest projects and insights</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/nesoft",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/company/nesoft",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: "mailto:info@nesoft.com",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: "NEsoft – Modern Digital Solutions",
  description: "We build modern digital solutions for growing businesses. Web & mobile development agency specializing in React, Next.js, .NET, and React Native.",
  headline: <>We build modern websites, systems and mobile apps.</>,
  featured: {
    display: false,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">NEsoft</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/portfolio",
  },
  subline: (
    <>
    NEsoft helps businesses grow through high-quality digital solutions including websites, booking platforms and custom systems.
</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: "About – NEsoft",
  description: "NEsoft is a web & mobile development agency founded by Emil and Nahid, specializing in modern digital solutions.",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: false,
  },
  calendar: {
    display: true,
    link: "/start-project",
  },
  intro: {
    display: true,
    title: "Our Story",
    description: (
      <>
        NEsoft is a web & mobile development agency founded by Emil and Nahid. We specialize in building
        scalable, modern and reliable software solutions for growing businesses. Our focus is on performance,
        scalability and user experience, delivering high-quality digital products that help businesses thrive.
      </>
    ),
  },
  work: {
    display: true,
    title: "Our Team",
    experiences: [
      {
        company: "Emil",
        timeframe: "Co-Founder",
        role: "Frontend & Fullstack Developer",
        achievements: [
          <React.Fragment key="emil-1">
            Specializes in React, Next.js, React Native, and NestJS development.
          </React.Fragment>,
          <React.Fragment key="emil-2">
            Expert in building modern web applications and mobile apps with focus on performance and user experience.
          </React.Fragment>,
          <React.Fragment key="emil-3">
            Experienced in Java and SpringBoot for enterprise-level backend solutions.
          </React.Fragment>,
        ],
        images: [],
      },
      {
        company: "Nahid",
        timeframe: "Co-Founder",
        role: "Backend Engineer",
        achievements: [
          <React.Fragment key="nahid-1">
            Specializes in C# and .NET development for robust backend systems.
          </React.Fragment>,
          <React.Fragment key="nahid-2">
            Expert in building scalable APIs and enterprise solutions.
          </React.Fragment>,
          <React.Fragment key="nahid-3">
            Focuses on clean architecture and maintainable code.
          </React.Fragment>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: false,
    title: "Studies",
    institutions: [],
  },
  technical: {
    display: true,
    title: "Our Mission",
    skills: [
      {
        title: "Deliver Scalable Solutions",
        description: (
          <>We build software that grows with your business, ensuring scalability from day one.</>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Modern Technology Stack",
        description: (
          <>We use cutting-edge technologies to build fast, reliable, and maintainable applications.</>
        ),
        tags: [],
        images: [],
      },
      {
        title: "Focus on User Experience",
        description: (
          <>Every solution we build prioritizes user experience and performance.</>
        ),
        tags: [],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "NEsoft Blog – Insights & Updates",
  description: "Read our latest insights on web development, mobile apps, and digital solutions",
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/portfolio",
  label: "Portfolio",
  title: "Portfolio – NEsoft",
  description: "Explore our portfolio of web and mobile development projects",
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /portfolio routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Gallery – NEsoft",
  description: "A collection of our project screenshots and designs",
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
