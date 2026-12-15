'use client';
import { m, type HTMLMotionProps } from 'motion/react';
import { REVEAL_VIEWPORT, fadeUp, revealTransition, staggerContainer } from './variants';

type Tag = 'div' | 'section' | 'article' | 'ul' | 'li' | 'p' | 'h2' | 'span';
type BaseProps = { as?: Tag } & Omit<HTMLMotionProps<'div'>, 'variants' | 'initial' | 'whileInView' | 'viewport'>;

const pick = (as: Tag = 'div') => m[as] as typeof m.div;

/** Fades and lifts its own element when it scrolls into view (once). Renders the element itself — no wrapper — so existing CSS classes keep working. */
export function Reveal({ as, delay = 0, ...props }: BaseProps & { delay?: number }) {
  const Component = pick(as);
  return (
    <Component
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={REVEAL_VIEWPORT}
      transition={delay ? { ...revealTransition, delay } : undefined}
      {...props}
    />
  );
}

/** Container that staggers its <StaggerItem> / variant-aware children when scrolled into view (once). */
export function Stagger({ as, delay = 0, ...props }: BaseProps & { delay?: number }) {
  const Component = pick(as);
  return (
    <Component
      variants={staggerContainer(delay)}
      initial="hidden"
      whileInView="show"
      viewport={REVEAL_VIEWPORT}
      {...props}
    />
  );
}

/** Child of <Stagger>; inherits timing from the container. */
export function StaggerItem({ as, ...props }: BaseProps) {
  const Component = pick(as);
  return <Component variants={fadeUp} {...props} />;
}
