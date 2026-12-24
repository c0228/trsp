
import React, { useState, useEffect, useRef, useCallback } from "react";
import "./index.css";

const VALID_POSITIONS = ["left", "center", "right"];
const SWIPE_THRESHOLD = 50;

const DynamicCarousel = ({
  data = [],
  autoplay = true,
  interval = 5000,
  pauseOnHover = true,
  ariaLabel = "Featured highlights carousel",
  className = "",
}) => {
  const slides = Array.isArray(data) ? data : [];
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);

  // Keep active slide within available slide range
  useEffect(() => {
    if (totalSlides === 0 || activeIndex >= totalSlides) {
      setActiveIndex(0);
    }
  }, [totalSlides, activeIndex]);

  // Restart autoplay timer after user interaction
  const restartAutoplay = useCallback(() => {
    setInteractionTick((prev) => prev + 1);
  }, []);

  // Navigate to slide
  const goToSlide = useCallback(
    (index, resetTimer = true) => {
      if (totalSlides === 0) return;

      const normalizedIndex =
        ((index % totalSlides) + totalSlides) % totalSlides;

      setActiveIndex(normalizedIndex);

      if (resetTimer) {
        restartAutoplay();
      }
    },
    [totalSlides, restartAutoplay]
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  // Autoplay
  useEffect(() => {
    if (!autoplay || totalSlides <= 1) return;
    if (pauseOnHover && isHovered) return;

    const safeInterval = Math.max(Number(interval) || 5000, 1000);

    const timerId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, safeInterval);

    return () => {
      window.clearInterval(timerId);
    };
  }, [
    autoplay,
    interval,
    totalSlides,
    pauseOnHover,
    isHovered,
    interactionTick,
  ]);

  // Keyboard navigation
  const handleKeyDown = (event) => {
    if (totalSlides <= 1) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  // Touch navigation
  const handleTouchStart = (event) => {
    if (!event.touches || event.touches.length === 0) return;

    touchStartXRef.current = event.touches[0].clientX;
    touchStartYRef.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event) => {
    if (
      touchStartXRef.current === null ||
      touchStartYRef.current === null ||
      !event.changedTouches ||
      event.changedTouches.length === 0
    ) {
      return;
    }

    const deltaX =
      event.changedTouches[0].clientX - touchStartXRef.current;

    const deltaY =
      event.changedTouches[0].clientY - touchStartYRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (
      Math.abs(deltaX) > SWIPE_THRESHOLD &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  if (totalSlides === 0) return null;

  // Content alignment
  const getPositionClass = (position) => {
    const normalized =
      typeof position === "string"
        ? position.toLowerCase()
        : "left";

    return VALID_POSITIONS.includes(normalized)
      ? `tj-carousel-caption--${normalized}`
      : "tj-carousel-caption--left";
  };

  return (
    <section
      className={`tj-carousel ${className}`.trim()}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onMouseEnter={() => {
        if (pauseOnHover) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => {
        if (pauseOnHover) {
          setIsHovered(false);
          restartAutoplay();
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="tj-carousel-viewport">

        {/* Carousel Slides */}
        <div
          className="tj-carousel-track"
          style={{
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
          }}
        >
          {slides.map((slide, index) => {
            const hasTitle = Boolean(slide?.title);
            const hasDescription = Boolean(slide?.description);

            const hasButton = Boolean(
              slide?.button?.label && slide?.button?.link
            );

            const hasContent = hasTitle || hasDescription || hasButton;

            const isExternalLink =
              typeof slide?.button?.link === "string" &&
              /^https?:\/\//i.test(slide.button.link);

            return (
              <div
                key={slide?.id ?? `slide-${index}`}
                className="tj-carousel-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${totalSlides}`}
                aria-hidden={index !== activeIndex}
                inert={index !== activeIndex}
              >
                {/* Single Responsive Image */}
                <img
                  src={slide.image}
                  alt={
                    slide.imageAlt ||
                    slide.title ||
                    `Carousel slide ${index + 1}`
                  }
                  className="tj-carousel-image"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />

                {/* Dynamic Content */}
                {hasContent && (
                  <>
                    <div
                      className="tj-carousel-overlay"
                      aria-hidden="true"
                    />

                    <div className="tj-carousel-caption-container">
                      <div
                        className={`tj-carousel-caption ${getPositionClass(
                          slide.position
                        )}`}
                      >
                        {hasTitle && (
                          <h2 className="tj-carousel-title">
                            {slide.title}
                          </h2>
                        )}

                        {hasDescription && (
                          <p className="tj-carousel-description">
                            {slide.description}
                          </p>
                        )}

                        {hasButton && (
                          <div className="tj-carousel-actions">
                            <a
                              href={slide.button.link}
                              className="btn tj-carousel-btn"
                              target={
                                isExternalLink ? "_blank" : undefined
                              }
                              rel={
                                isExternalLink
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              tabIndex={
                                index === activeIndex ? 0 : -1
                              }
                            >
                              {slide.button.label}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              className="tj-carousel-control tj-carousel-control--prev"
              onClick={handlePrev}
              aria-label="Previous slide"
            >
              <span aria-hidden="true">&#8249;</span>
            </button>

            <button
              type="button"
              className="tj-carousel-control tj-carousel-control--next"
              onClick={handleNext}
              aria-label="Next slide"
            >
              <span aria-hidden="true">&#8250;</span>
            </button>

            {/* Slide Indicators */}
            <div
              className="tj-carousel-indicators"
              role="group"
              aria-label="Slide pagination"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={slide?.id ?? `dot-${index}`}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`tj-carousel-dot ${
                      isActive ? "tj-carousel-dot--active" : ""
                    }`}
                    onClick={() => goToSlide(index)}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default DynamicCarousel;
