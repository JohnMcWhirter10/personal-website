'use client';

import { useRef } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Navigation } from '@/components/portfolio/navigation';
import Hero from '@/components/portfolio/hero-section';
import Experience from '@/components/portfolio/experience-section';
import Projects from '@/components/portfolio/projects-section';
import Skills from '@/components/portfolio/skills-section';
import Education from '@/components/portfolio/education-section';
import Connect from '@/components/portfolio/connect-section';
import { sections } from '@/lib/data';
import { rise } from '@/lib/motion';
import { useActiveSection } from '@/hooks/use-active-section';

const sectionIds = sections.map((section) => section.id);
const views = {
	about: Hero,
	experience: Experience,
	projects: Projects,
	skills: Skills,
	education: Education,
	connect: Connect,
};

export default function Home() {
	return (
		<MotionConfig reducedMotion='user'>
			<Portfolio />
		</MotionConfig>
	);
}

function Portfolio() {
	const sectionRefs = useRef<(HTMLElement | null)[]>([]);
	const activeSection = useActiveSection(sectionRefs, sectionIds);

	return (
		<div className='portfolio' data-active={activeSection}>
			<a className='skip' href='#main'>Skip to content</a>
			<Navigation active={activeSection} />
			<main id='main' className='min-w-0 flex-1'>
				{sections.map(({ id, title, content }, index) => {
					const View = views[id];
					return (
						<section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}
							ref={node => { sectionRefs.current[index] = node; }}>
							{id !== 'about' && (
								<motion.h2 id={`${id}-title`} className='chapter-title' variants={rise}
									initial='hidden' whileInView='visible' viewport={{ once: true }}>
									<span className='index'>{String(index + 1).padStart(2, '0')}</span>
									{id === 'experience' ? 'Career history' : title}
								</motion.h2>
							)}
							<View content={content} />
						</section>
					);
				})}
			</main>
		</div>
	);
}
