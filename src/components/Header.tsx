"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Fade, Flex, Line, Row, ToggleButton } from "@once-ui-system/core";

import { routes, display, person, about, blog, work } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.scss";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

export const Header = () => {
  const pathname = usePathname() ?? "";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <Fade s={{ hide: true }} fillWidth position="fixed" height="80" zIndex={9} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      {/* Mobile: Hamburger button outside header */}
      <button
        type="button"
        className={styles.mobileHamburgerButton}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
        style={{ zIndex: 100001, pointerEvents: 'auto' }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <title>Open menu</title>
          <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>
      <Row
        fitHeight
        className={styles.position}
        position="fixed"
        as="header"
        zIndex={10}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        style={{ zIndex: 100000 }}
      >
        <Row paddingLeft="12" fillWidth vertical="center" textVariant="body-default-s">
          {display.location && <Row s={{ hide: true }}>{person.location}</Row>}
        </Row>
        <Row fillWidth horizontal="center">
          <Row
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row gap="2" vertical="center" textVariant="body-default-s" suppressHydrationWarning className={styles.headerNav}>
              {/* Desktop: All menus */}
              <Row className={styles.desktopNav} gap="2" vertical="center">
                {routes["/"] && (
                  <ToggleButton prefixIcon="home" href="/" label="Home" selected={pathname === "/"} />
                )}
                <Line background="neutral-alpha-medium" vert maxHeight="24" />
                {routes["/about"] && (
                  <ToggleButton
                    prefixIcon="person"
                    href="/about"
                    label={about.label}
                    selected={pathname === "/about"}
                  />
                )}
                {routes["/services"] && (
                  <ToggleButton
                    prefixIcon="grid"
                    href="/services"
                    label="Services"
                    selected={pathname === "/services"}
                  />
                )}
                {routes["/portfolio"] && (
                  <ToggleButton
                    prefixIcon="grid"
                    href="/portfolio"
                    label="Portfolio"
                    selected={pathname.startsWith("/portfolio")}
                  />
                )}
                {routes["/process"] && (
                  <ToggleButton
                    prefixIcon="grid"
                    href="/process"
                    label="Process"
                    selected={pathname === "/process"}
                  />
                )}
                {routes["/technologies"] && (
                  <ToggleButton
                    prefixIcon="document"
                    href="/technologies"
                    label="Technologies"
                    selected={pathname === "/technologies"}
                  />
                )}
                {routes["/pricing"] && (
                  <ToggleButton
                    prefixIcon="rocket"
                    href="/pricing"
                    label="Pricing"
                    selected={pathname === "/pricing"}
                  />
                )}
                {routes["/testimonials"] && (
                  <ToggleButton
                    prefixIcon="book"
                    href="/testimonials"
                    label="Testimonials"
                    selected={pathname === "/testimonials"}
                  />
                )}
                {routes["/contact"] && (
                  <>
                    <Line background="neutral-alpha-medium" vert maxHeight="24" />
                    <ToggleButton
                      prefixIcon="email"
                      href="/contact"
                      label="Contact"
                      selected={pathname === "/contact"}
                    />
                  </>
                )}
                {routes["/blog"] && (
                  <ToggleButton
                    prefixIcon="book"
                    href="/blog"
                    label={blog.label}
                    selected={pathname.startsWith("/blog")}
                  />
                )}
                {display.themeSwitcher && (
                  <>
                    <Line background="neutral-alpha-medium" vert maxHeight="24" />
                    <ThemeToggle />
                  </>
                )}
              </Row>
              
              {/* Mobile: Home, Portfolio, Contact (icons only) */}
              <Row className={styles.mobileNav} gap="2" vertical="center">
                {routes["/"] && (
                  <ToggleButton prefixIcon="home" href="/" selected={pathname === "/"} />
                )}
                {routes["/portfolio"] && (
                  <ToggleButton
                    prefixIcon="grid"
                    href="/portfolio"
                    selected={pathname.startsWith("/portfolio")}
                  />
                )}
                {routes["/contact"] && (
                  <ToggleButton
                    prefixIcon="email"
                    href="/contact"
                    selected={pathname === "/contact"}
                  />
                )}
              </Row>
            </Row>
          </Row>
        </Row>
        <Flex fillWidth horizontal="end" vertical="center">
          <Flex
            paddingRight="12"
            horizontal="end"
            vertical="center"
            textVariant="body-default-s"
            gap="20"
          >
            <Flex s={{ hide: true }}>
              {display.time && <TimeDisplay timeZone={person.location} />}
            </Flex>
          </Flex>
        </Flex>
      </Row>
    </>
  );
};
