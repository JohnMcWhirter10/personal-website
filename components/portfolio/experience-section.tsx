import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'mondrian-ui';
import { jobs } from '@/lib/jobs';
import { rise } from '@/lib/motion';
import type { JobType } from '@/lib/types';

function Timeline({ roles }: { roles: JobType[] }) {
	return (
		<ol>
			{roles.map(job => (
				<motion.li key={`${job.companyTitle}-${job.title}`} variants={rise}
					initial='hidden' whileInView='visible' viewport={{ once: true }}
					className='grid gap-4 border-t-2 py-7 md:grid-cols-[30%_1fr] md:gap-8'>
					<div>
						<p className='eyebrow'>
							{job.startDate}{job.endDate && ` – ${job.endDate}`}
						</p>
						<p className='mt-1 text-sm'>{job.location}</p>
					</div>
					<div>
						<h3 className='text-2xl sm:text-3xl font-bold leading-tight tracking-tight'>
							{job.companyUrl ? (
								<a href={job.companyUrl} target='_blank' rel='noopener noreferrer' className='hover:underline'>
									{job.companyTitle} <ArrowUpRight size={20} className='inline align-top' aria-hidden />
								</a>
							) : job.companyTitle}
						</h3>
						<p className='mt-1 font-bold'>{job.title}</p>
						{job.bulletPoints.map(point => <p key={point} className='max-w-prose mt-3'>{point}</p>)}
						{job.technologies.length > 0 && (
							<p className='eyebrow mt-4'>{job.technologies.join(' / ')}</p>
						)}
					</div>
				</motion.li>
			))}
		</ol>
	);
}

export default function Experience() {
	const engineering = jobs.filter(job => job.technologies.length);
	const earlier = jobs.filter(job => !job.technologies.length);
	return (
		<>
			<Timeline roles={engineering} />
			<Accordion type='single' theme='neutral'>
				<AccordionItem value='earlier'>
					<AccordionTrigger>Earlier roles ({earlier.length})</AccordionTrigger>
					<AccordionContent><Timeline roles={earlier} /></AccordionContent>
				</AccordionItem>
			</Accordion>
		</>
	);
}
