"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Column, Row, ToggleButton, Line, Text } from "@once-ui-system/core";
import { routes, display, about, blog } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./MobileMenu.module.scss";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname() ?? "";
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsClosing(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300); // Match animation duration
  };

  if (!isOpen && !isClosing) return null;

  return (
    <>
      <div 
        className={`${styles.overlay} ${isClosing ? styles.closing : ''}`} 
        onClick={handleClose} 
      />
      <Column 
        className={`${styles.menu} ${isClosing ? styles.closing : ''}`} 
        background="page" 
        border="neutral-alpha-medium" 
        shadow="xl"
      >
        <Row fillWidth horizontal="between" vertical="center" padding="l" border="neutral-alpha-weak">
          <Text variant="heading-strong-m">Menu</Text>
          <ToggleButton prefixIcon="close" onClick={handleClose} />
        </Row>
        <Column fillWidth gap="s" padding="l">
          {routes["/about"] && (
            <ToggleButton
              prefixIcon="person"
              href="/about"
              label={about.label}
              selected={pathname === "/about"}
              onClick={handleClose}
              fillWidth
            />
          )}
          {routes["/services"] && (
            <ToggleButton
              prefixIcon="grid"
              href="/services"
              label="Services"
              selected={pathname === "/services"}
              onClick={handleClose}
              fillWidth
            />
          )}
          {routes["/process"] && (
            <ToggleButton
              prefixIcon="grid"
              href="/process"
              label="Process"
              selected={pathname === "/process"}
              onClick={handleClose}
              fillWidth
            />
          )}
          {routes["/technologies"] && (
            <ToggleButton
              prefixIcon="document"
              href="/technologies"
              label="Technologies"
              selected={pathname === "/technologies"}
              onClick={handleClose}
              fillWidth
            />
          )}
          {routes["/pricing"] && (
            <ToggleButton
              prefixIcon="rocket"
              href="/pricing"
              label="Pricing"
              selected={pathname === "/pricing"}
              onClick={handleClose}
              fillWidth
            />
          )}
          {routes["/testimonials"] && (
            <ToggleButton
              prefixIcon="book"
              href="/testimonials"
              label="Testimonials"
              selected={pathname === "/testimonials"}
              onClick={handleClose}
              fillWidth
            />
          )}
          {routes["/blog"] && (
            <ToggleButton
              prefixIcon="book"
              href="/blog"
              label={blog.label}
              selected={pathname.startsWith("/blog")}
              onClick={handleClose}
              fillWidth
            />
          )}
          {display.themeSwitcher && (
            <>
              <Line background="neutral-alpha-medium" />
              <Row fillWidth horizontal="between" vertical="center" paddingY="m">
                <Text variant="body-default-m">Theme</Text>
                <ThemeToggle />
              </Row>
            </>
          )}
        </Column>
      </Column>
    </>
  );
}

