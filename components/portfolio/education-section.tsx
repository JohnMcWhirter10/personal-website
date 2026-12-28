import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'mondrian-ui';
import tamu from '@/assets/images/TAMU-LOGO.png';
import { activities } from '@/lib/activities';
import type { SectionContentProps } from '@/lib/types';

export default function Education({ content }: SectionContentProps) {
	return (
		<>
			<div className='grid items-center gap-8 border-y-2 py-8 md:grid-cols-[22%_1fr]'>
				<Image src={tamu} alt='' sizes='(max-width: 767px) 112px, 210px'
					className='w-28 md:w-full max-w-56 bg-white p-3' />
				<div>
					<p className='eyebrow'>Class of 2023</p>
					<h3 className='mt-2 text-3xl sm:text-4xl font-bold tracking-tight'>Texas A&amp;M University</h3>
					<p className='max-w-prose mt-4 text-lg'>{content}</p>
				</div>
			</div>
			<h3 className='mt-10 mb-6 text-2xl font-bold tracking-tight'>Campus involvement</h3>
			<Accordion type='multiple' theme='neutral'>
				{activities.map(({ title, description, link }) => (
					<AccordionItem value={title} key={title}>
						<AccordionTrigger>{title}</AccordionTrigger>
						<AccordionContent>
							<p className='max-w-prose'>{description}</p>
							{link && (
								<a className='inline-flex items-center gap-2 underline py-3 font-bold'
									href={link} target='_blank' rel='noopener noreferrer'>
									{title}<ArrowUpRight size={16} aria-hidden />
								</a>
							)}
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</>
	);
}
