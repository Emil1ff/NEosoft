"use client";

import {
  Heading,
  Text,
  Column,
  Row,
  Input,
  Button,
} from "@once-ui-system/core";
import { useState } from "react";

export default function StartProject() {
  const [formData, setFormData] = useState({
    name: "",
    businessType: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
    if (!formData.businessType.trim()) {
      newErrors.businessType = "Business type is required";
    }
    if (!formData.projectType.trim()) {
      newErrors.projectType = "Project type is required";
    }
    if (!formData.budget.trim()) {
      newErrors.budget = "Budget range is required";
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
          We'll review your project and get back to you within 24 hours.
        </Text>
      </Column>
    );
  }

  return (
    <Column maxWidth="m" paddingTop="24" gap="xl">
      <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
        <Heading variant="display-strong-l" align="center" wrap="balance">
          Start Your Project
        </Heading>
        <Text variant="heading-default-xl" align="center" onBackground="neutral-weak" wrap="balance">
          Tell us about your project and we'll get back to you with a proposal
        </Text>
      </Column>

      <Column maxWidth="xs" fillWidth gap="l">
        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <Column gap="m">
            <Input
              id="name"
              name="name"
              label="Your Name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              errorMessage={errors.name}
              required
            />
            <Input
              id="businessType"
              name="businessType"
              label="Business Type"
              placeholder="e.g., Restaurant, E-commerce, SaaS"
              value={formData.businessType}
              onChange={handleChange}
              errorMessage={errors.businessType}
              required
            />
            <Input
              id="projectType"
              name="projectType"
              label="Project Type"
              placeholder="e.g., Website, Mobile App, Booking System"
              value={formData.projectType}
              onChange={handleChange}
              errorMessage={errors.projectType}
              required
            />
            <Input
              id="budget"
              name="budget"
              label="Budget Range"
              placeholder="e.g., $5,000 - $10,000"
              value={formData.budget}
              onChange={handleChange}
              errorMessage={errors.budget}
              required
            />
            <Column gap="4">
              <Text as="label" htmlFor="message" variant="label-default-m" onBackground="neutral-strong">
                Project Details
              </Text>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us more about your project..."
                value={formData.message}
                onChange={handleChange}
                rows={6}
                style={{
                  minHeight: "120px",
                }}
              />
            </Column>
            <Button type="submit" variant="primary" size="m" arrowIcon fillWidth>
              Submit Project Request
            </Button>
          </Column>
        </form>

        <Column
          fillWidth
          padding="l"
          border="neutral-alpha-weak"
          radius="m"
          gap="m"
          marginTop="l"
        >
          <Text variant="body-default-s" onBackground="neutral-strong" weight="strong">
            What happens next?
          </Text>
          <Column as="ol" gap="8" paddingLeft="l">
            <Text as="li" variant="body-default-m" onBackground="neutral-weak">
              We'll review your project details
            </Text>
            <Text as="li" variant="body-default-m" onBackground="neutral-weak">
              Schedule a call to discuss requirements
            </Text>
            <Text as="li" variant="body-default-m" onBackground="neutral-weak">
              Provide a detailed proposal and timeline
            </Text>
            <Text as="li" variant="body-default-m" onBackground="neutral-weak">
              Start building your solution
            </Text>
          </Column>
        </Column>
      </Column>
    </Column>
  );
}

