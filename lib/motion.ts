import type { Transition, Variants } from 'framer-motion';

// Framer accepts easing functions rather than CSS steps().
const steps = (count: number) => (progress: number) => Math.floor(progress * count) / count;

export const stateChange: Transition = { type: 'tween', duration: 0.12, ease: steps(2) };
export const reveal: Transition = { type: 'tween', duration: 0.2, ease: steps(4) };

export const rise: Variants = {
	hidden: { y: 16 },
	visible: { y: 0, transition: reveal },
};

export const plane: Variants = {
	hidden: { scaleX: 0 },
	visible: { scaleX: 1, transition: reveal },
};
