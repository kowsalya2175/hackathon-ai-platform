import { useEffect, useRef } from "react";

/**
 * Hook to apply a premium WAAPI fade-in and slide-up animation on load.
 */
export function useWaapiFadeIn(delay = 0, duration = 800) {
  const ref = useRef<any>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Prepare initial state to prevent flash
    element.style.opacity = "0";
    element.style.transform = "translateY(24px)";

    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(24px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration,
        delay,
        fill: "forwards",
        easing: "cubic-bezier(0.16, 1, 0.3, 1)", // Premium easeOutExpo
      }
    );

    return () => {
      animation.cancel();
    };
  }, [delay, duration]);

  return ref;
}

/**
 * Triggers a subtle hover expansion and glowing accent highlight on an element.
 */
export function animateHoverScale(element: HTMLElement, active: boolean) {
  if (!element) return;
  element.animate(
    active
      ? [
          { transform: "scale(1)", borderColor: "rgba(217, 232, 226, 0.08)" },
          { transform: "scale(1.02)", borderColor: "rgba(255, 153, 50, 0.35)" },
        ]
      : [
          { transform: "scale(1.02)", borderColor: "rgba(255, 153, 50, 0.35)" },
          { transform: "scale(1)", borderColor: "rgba(217, 232, 226, 0.08)" },
        ],
    {
      duration: 250,
      fill: "forwards",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    }
  );
}

/**
 * Animates pipeline flow particles moving along connection lines.
 */
export function animatePipelineNode(element: HTMLElement) {
  if (!element) return;
  element.animate(
    [
      { strokeDashoffset: "20" },
      { strokeDashoffset: "0" }
    ],
    {
      duration: 1000,
      iterations: Infinity,
      easing: "linear"
    }
  );
}
