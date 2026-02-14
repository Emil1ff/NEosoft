"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "./Footer";

export function FooterWrapper() {
  const pathname = usePathname();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Reset on route change
    setIsLoaded(false);

    // Get connection speed for minimum wait time
    const getConnectionSpeed = () => {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      const effectiveType = connection?.effectiveType || '4g';
      
      if (effectiveType === 'slow-2g' || effectiveType === '2g') {
        return 2000;
      } else if (effectiveType === '3g') {
        return 1500;
      }
      return 800; // Default for fast connections
    };

    const minLoadTime = getConnectionSpeed();
    let timer: NodeJS.Timeout;

    // Wait for page to fully load
    if (document.readyState === 'complete') {
      timer = setTimeout(() => {
        setIsLoaded(true);
      }, minLoadTime + 300); // Match PageLoader fade out
    } else {
      const handleLoad = () => {
        timer = setTimeout(() => {
          setIsLoaded(true);
        }, minLoadTime + 300);
      };

      window.addEventListener('load', handleLoad);
      
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(timer);
      };
    }

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  if (!isLoaded) return null;

  return <Footer />;
}

