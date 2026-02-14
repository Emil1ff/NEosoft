"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
  distance?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 50,
  className = "",
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial loading animation
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      clearTimeout(loadingTimer);
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [delay]);

  const getTransform = () => {
    if (!isVisible || isLoading) {
      switch (direction) {
        case "up":
          return `translateY(${distance}px) scale(0.95)`;
        case "down":
          return `translateY(-${distance}px) scale(0.95)`;
        case "left":
          return `translateX(${distance}px) scale(0.95)`;
        case "right":
          return `translateX(-${distance}px) scale(0.95)`;
        case "fade":
          return "scale(0.98)";
        default:
          return `translateY(${distance}px) scale(0.95)`;
      }
    }
    return "translateY(0) translateX(0) scale(1)";
  };

  const getOpacity = () => {
    if (isLoading) return 0.3;
    return isVisible ? 1 : direction === "fade" ? 0 : 0.2;
  };

  return (
    <div
      ref={elementRef}
      className={`${className} ${isLoading ? "loading-animation" : ""}`}
      style={{
        opacity: getOpacity(),
        transform: getTransform(),
        transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

