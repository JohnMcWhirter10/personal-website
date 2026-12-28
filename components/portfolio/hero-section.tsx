import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Button } from 'mondrian-ui';
import headshot from '@/assets/images/Headshot.jpg';
import { plane, rise } from '@/lib/motion';
import { profile } from '@/lib/profile';
import type { SectionContentProps } from '@/lib/types';
import styles from './hero.module.css';

export default function Hero({ content }: SectionContentProps) {
	const { name, occupation, socials } = profile;
	return (
		<motion.div className={styles.hero} initial='hidden' animate='visible'
			transition={{ staggerChildren: 0.055 }}>
			<div className={styles.intro}>
				<div className='eyebrow flex flex-wrap items-center justify-between gap-2'>
					<span>01 / About</span>
					{occupation && <span className='flex items-center gap-2'><MapPin size={15} aria-hidden />{occupation.location}</span>}
				</div>
				<div className={styles.copy}>
					<motion.h1 id='about-title' variants={rise}>{name}</motion.h1>
					{occupation && (
						<motion.p variants={rise} className={styles.role}>
							{occupation.title} at <a href={occupation.companyUrl}>{occupation.companyTitle}</a>
						</motion.p>
					)}
					<motion.p className={styles.bio} variants={rise}>{content}</motion.p>
					<motion.div variants={rise} className='flex flex-wrap gap-3'>
						<Button asChild><a href='#projects'>View projects <ArrowDownRight aria-hidden size={18} className='ml-3' /></a></Button>
						<Button asChild theme='neutral'><a href='#connect'>Get in touch</a></Button>
					</motion.div>
				</div>
				<div className={styles.links}>
					{socials.slice(0, 2).map(({ label, href }) => (
						<a key={label} href={href} target='_blank' rel='noopener noreferrer'>
							{label}<ArrowUpRight size={16} aria-hidden />
						</a>
					))}
					<a href='#experience' className='ml-auto' aria-label='Scroll to career history'><ArrowDown size={24} /></a>
				</div>
			</div>
			<div className={styles.art} aria-hidden>
				<motion.div variants={plane} className={styles.red} />
				<div className={styles.paper} />
				<div className={styles.portrait}>
					<Image src={headshot} alt='' priority fill sizes='(max-width: 700px) 58vw, 32vw' />
				</div>
				<motion.div variants={plane} className={styles.yellow} />
				<motion.div variants={plane} className={styles.blue} />
				<div className={styles.stripes}>{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
			</div>
		</motion.div>
	);
}
