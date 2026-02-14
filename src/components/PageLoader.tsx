"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Column, Row } from "@once-ui-system/core";
import styles from "./PageLoader.module.scss";

export function PageLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [animationIndex, setAnimationIndex] = useState(0);

  useEffect(() => {
    // Reset loading state on route change
    setIsLoading(true);
    setIsFadingOut(false);
    setAnimationIndex(0);

    // Cycle through 3 animations
    const animationInterval = setInterval(() => {
      setAnimationIndex((prev) => (prev + 1) % 3);
    }, 500); // Change animation every 500ms

    // Get connection speed
    const getConnectionSpeed = () => {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      const effectiveType = connection?.effectiveType || '4g';
      
      // Minimum loading time based on connection speed
      if (effectiveType === 'slow-2g' || effectiveType === '2g') {
        return 2000;
      } else if (effectiveType === '3g') {
        return 1500;
      }
      return 800; // Default for fast connections (4g)
    };

    const minLoadTime = getConnectionSpeed();
    let fadeOutTimer: NodeJS.Timeout;
    let loadTimer: NodeJS.Timeout;
    const startTime = Date.now();

    // Function to complete loading
    const completeLoading = () => {
      const elapsed = Date.now() - startTime;
      const remainingTime = Math.max(0, minLoadTime - elapsed);
      
      fadeOutTimer = setTimeout(() => {
        setIsFadingOut(true);
        loadTimer = setTimeout(() => {
          setIsLoading(false);
        }, 300);
      }, remainingTime);
    };

    // Small delay to allow DOM to update after route change
    const initTimer = setTimeout(() => {
      // Check if page is already loaded
      if (document.readyState === 'complete') {
        // Wait for images and resources to load
        const images = document.querySelectorAll('img');
        let loadedImages = 0;
        const totalImages = images.length;

        if (totalImages === 0) {
          // No images, complete after min time
          completeLoading();
        } else {
          // Check already loaded images
          images.forEach((img) => {
            if ((img as HTMLImageElement).complete) {
              loadedImages++;
            }
          });

          if (loadedImages === totalImages) {
            // All images already loaded
            completeLoading();
          } else {
            // Wait for remaining images to load
            images.forEach((img) => {
              if (!(img as HTMLImageElement).complete) {
                img.addEventListener('load', () => {
                  loadedImages++;
                  if (loadedImages === totalImages) {
                    completeLoading();
                  }
                }, { once: true });
                img.addEventListener('error', () => {
                  loadedImages++;
                  if (loadedImages === totalImages) {
                    completeLoading();
                  }
                }, { once: true });
              }
            });

            // Fallback: complete after max time even if images not loaded
            const maxWaitTime = minLoadTime + 2000;
            setTimeout(() => {
              completeLoading();
            }, maxWaitTime);
          }
        }
      } else {
        // Wait for page to load
        const handleLoad = () => {
          completeLoading();
        };

        window.addEventListener('load', handleLoad, { once: true });
      }
    }, 100);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(fadeOutTimer);
      clearTimeout(loadTimer);
      clearInterval(animationInterval);
    };
  }, [pathname]);

  if (!isLoading) return null;

  return (
    <div className={`${styles.loader} ${isFadingOut ? styles.fadeOut : ''}`}>
      <Column horizontal="center" vertical="center" gap="l" className={styles.loaderContent}>
        <div className={`${styles.animationContainer} ${styles[`animation${animationIndex + 1}`]}`}>
          {animationIndex === 0 && (
            <div className={styles.spinner}>
              <div className={styles.spinnerCircle}></div>
              <div className={styles.spinnerCircle}></div>
              <div className={styles.spinnerCircle}></div>
            </div>
          )}
          {animationIndex === 1 && (
            <div className={styles.pulse}>
              <div className={styles.pulseDot}></div>
              <div className={styles.pulseDot}></div>
              <div className={styles.pulseDot}></div>
            </div>
          )}
          {animationIndex === 2 && (
            <div className={styles.wave}>
              <div className={styles.waveBar}></div>
              <div className={styles.waveBar}></div>
              <div className={styles.waveBar}></div>
              <div className={styles.waveBar}></div>
              <div className={styles.waveBar}></div>
            </div>
          )}
        </div>
      </Column>
    </div>
  );
}

