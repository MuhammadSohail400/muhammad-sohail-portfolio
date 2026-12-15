import type { Transition, Variants } from 'motion/react';

/**
 * Motion constants — keep in sync with styles/tokens/motion.css
 * (--dur-reveal 450ms, --ease-reveal, --reveal-distance 12px, --stagger-step 60ms).
 * Only opacity and transform are ever animated.
 */
export const EASE_REVEAL = [0.16, 1, 0.3, 1] as const;
export const EASE_STANDARD = [0.2, 0, 0, 1] as const;
export const DURATION = { state: 0.15, hover: 0.24, reveal: 0.45 } as const;
export const REVEAL_DISTANCE = 12;
export const STAGGER_STEP = 0.06;

export const revealTransition: Transition = { duration: DURATION.reveal, ease: EASE_REVEAL };

/** Fire once, as soon as a sliver of the element clears the bottom 8% of the viewport. */
export const REVEAL_VIEWPORT = { once: true, amount: 'some', margin: '0px 0px -8% 0px' } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: REVEAL_DISTANCE },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

export const staggerContainer = (delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: STAGGER_STEP, delayChildren } },
});

export const menuPanel: Variants = {
  closed: { opacity: 0, y: -8, transition: { duration: DURATION.state, ease: EASE_STANDARD } },
  open: { opacity: 1, y: 0, transition: { duration: DURATION.hover, ease: EASE_STANDARD } },
};

export const statusMessage: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.hover, ease: EASE_STANDARD } },
};
