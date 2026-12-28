import { ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from 'mondrian-ui';
import { certifications } from '@/lib/certifications';
import { preferredTechStacks, softwareLanguages } from '@/lib/skills';

export default function Skills() {
	return (
		<div className='grid gap-6 md:grid-cols-[1.1fr_1fr]'>
			<Card theme='yellow'>
				<CardHeader><CardTitle>Software languages</CardTitle></CardHeader>
				<CardContent>
					{Object.entries(softwareLanguages).map(([level, languages]) => (
						<div key={level} className='py-3'>
							<p className='eyebrow mb-2'>{level}</p>
							<p className='text-xl font-bold tracking-tight'>{languages.join(' · ')}</p>
						</div>
					))}
				</CardContent>
			</Card>
			<div className='md:row-span-2 md:[&>div]:h-full'>
				<Card theme='blue'>
					<CardHeader><CardTitle>Preferred tech stacks</CardTitle></CardHeader>
					<CardContent>
						<dl className='divide-y-2'>
							{preferredTechStacks.map(({ name, tools }) => (
								<div key={name} className='py-5'>
									<dt className='font-bold text-xl tracking-tight'>{name}</dt>
									<dd className='mt-1'>{tools.join(' / ')}</dd>
								</div>
							))}
						</dl>
					</CardContent>
				</Card>
			</div>
			<Card theme='neutral'>
				<CardHeader><CardTitle>Certifications</CardTitle></CardHeader>
				<CardContent>
					<ul className='divide-y-2'>
						{certifications.map(({ name, href, detail }) => (
							<li key={name}>
								<a className='flex items-start justify-between gap-4 py-3 hover:underline'
									href={href} target='_blank' rel='noopener noreferrer'>
									<span><strong>{name}</strong><span className='block text-sm'>{detail}</span></span>
									<ArrowUpRight aria-hidden size={18} className='shrink-0' />
								</a>
							</li>
						))}
					</ul>
				</CardContent>
			</Card>
		</div>
	);
}
