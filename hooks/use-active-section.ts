'use client';

import { useEffect, useState, type RefObject } from 'react';

const SENTINEL_FRACTION = 0.25;
const BOTTOM_PX = 8;

export function useActiveSection(
	sectionRefs: RefObject<(HTMLElement | null)[]>,
	sectionIds: readonly string[]
) {
	const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '');

	useEffect(() => {
		let frame = 0;

		const update = () => {
			frame = 0;
			const ids = sectionIds;
			if (ids.length === 0) return;

			const root = document.scrollingElement ?? document.documentElement;
			const atBottom = root.scrollTop + window.innerHeight >= root.scrollHeight - BOTTOM_PX;
			if (atBottom) {
				setActiveSection(ids[ids.length - 1]);
				return;
			}

			const first = sectionRefs.current[0];
			const header = first ? parseFloat(getComputedStyle(first).scrollMarginTop) : 0;
			const sentinel = header + window.innerHeight * SENTINEL_FRACTION;

			let current = ids[0];
			for (let i = 0; i < ids.length; i++) {
				const el = sectionRefs.current?.[i];
				if (!el) continue;
				if (el.getBoundingClientRect().top <= sentinel) {
					current = ids[i];
				}
			}

			setActiveSection(current);
		};

		const onScrollOrResize = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};

		// Filters and disclosures can change the visible section without a scroll event.
		const observer = new ResizeObserver(onScrollOrResize);
		sectionRefs.current.forEach(el => { if (el) observer.observe(el); });
		window.addEventListener('scroll', onScrollOrResize, { passive: true });
		window.addEventListener('resize', onScrollOrResize);
		update();

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScrollOrResize);
			window.removeEventListener('resize', onScrollOrResize);
		};
	}, [sectionRefs, sectionIds]);

	return activeSection;
}
