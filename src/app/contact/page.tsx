"use client";

import {
  Heading,
  Text,
  Column,
  Row,
  Meta,
  Schema,
  Input,
  Button,
} from "@once-ui-system/core";
import { baseURL, person } from "@/resources";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // In a real app, you would send this to an API
      setSubmitted(true);
      setTimeout(() => {
        window.location.href = "/thank-you";
      }, 1500);
    }
  };

  if (submitted) {
    return (
      <Column maxWidth="m" paddingTop="24" gap="xl" horizontal="center" align="center">
        <Heading variant="display-strong-l" align="center">
          Thank You!
        </Heading>
        <Text variant="body-default-l" align="center" onBackground="neutral-weak">
          We'll get back to you soon.
        </Text>
      </Column>
    );
  }

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          Contact Us
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          Get in touch with our team
        </Text>
      </Column>

      <Row fillWidth gap="xl" wrap s={{ direction: "column" }}>
        <Column flex={1} gap="l">
          <Column gap="m">
            <Heading as="h2" variant="display-strong-s">
              Send us a message
            </Heading>
            <Text variant="body-default-m" onBackground="neutral-weak">
              Fill out the form and we'll get back to you as soon as possible.
            </Text>
          </Column>

          <form onSubmit={handleSubmit} style={{ width: "100%" }}>
            <Column gap="m">
              <Input
                id="name"
                name="name"
                label="Name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                errorMessage={errors.name}
                required
              />
              <Input
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                errorMessage={errors.email}
                required
              />
              <Column gap="4">
                <Text as="label" htmlFor="message" variant="label-default-m" onBackground="neutral-strong">
                  Message <Text as="span" onBackground="neutral-strong">*</Text>
                </Text>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  style={{
                    border: errors.message 
                      ? "1px solid var(--feedback-error-border-strong, #ef4444)" 
                      : undefined,
                    minHeight: "120px",
                  }}
                />
                {errors.message && (
                  <Text 
                    variant="label-default-s" 
                    style={{ color: "var(--feedback-error-foreground-strong, #ef4444)" }}
                  >
                    {errors.message}
                  </Text>
                )}
              </Column>
              <Button type="submit" variant="primary" size="m" arrowIcon>
                Send Message
              </Button>
            </Column>
          </form>
        </Column>

        <Column flex={1} gap="l" padding="l" border="neutral-alpha-weak" radius="m">
          <Column gap="m">
            <Heading as="h2" variant="display-strong-s">
              Other ways to reach us
            </Heading>
          </Column>
          <Column gap="m">
            <Column gap="4">
              <Text variant="body-default-s" onBackground="neutral-strong" weight="strong">
                Email
              </Text>
              <Text as="a" href={`mailto:${person.email}`} variant="body-default-m" onBackground="brand-weak">
                {person.email}
              </Text>
            </Column>
            <Column gap="4">
              <Text variant="body-default-s" onBackground="neutral-strong" weight="strong">
                WhatsApp
              </Text>
              <Text as="a" href="https://wa.me/1234567890" variant="body-default-m" onBackground="brand-weak">
                Chat with us on WhatsApp
              </Text>
            </Column>
          </Column>
        </Column>
      </Row>
    </Column>
  );
}

