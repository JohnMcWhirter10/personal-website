import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import {
	AspectRatio, Badge, Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
	Tabs, TabsList, TabsTrigger, TabsContent,
} from 'mondrian-ui';
import { projects } from '@/lib/projects';
import type { ProjectStatus, ProjectType } from '@/lib/types';
import { reveal, stateChange } from '@/lib/motion';
import styles from './projects.module.css';

const statuses = {
	deployed: { label: 'Deployed', theme: 'neutral' },
	'in-progress': { label: 'In Progress', theme: 'yellow' },
	archived: { label: 'Archived', theme: 'neutral' },
} as const satisfies Record<ProjectStatus, { label: string; theme: string }>;

function ProjectLink({ href, title }: { href: string; title: string }) {
	const internal = href.startsWith('/') && !href.startsWith('//');
	const label = href.startsWith('https://github.com/') ? 'Source' : 'Visit';
	return (
		<Link href={href} target={internal ? undefined : '_blank'} rel={internal ? undefined : 'noopener noreferrer'}
			className='relative z-10 inline-flex items-center gap-1 py-3 text-sm font-bold hover:underline'
			aria-label={`${label} — ${title}`}>
			{label}<ArrowUpRight size={16} aria-hidden />
		</Link>
	);
}

function ProjectCard({ project }: { project: ProjectType }) {
	const { image, title, description, status, categories, link } = project;
	const badge = status && statuses[status];
	return (
		<Dialog>
			<article className={styles.project}>
				<AspectRatio ratio={2.4} theme='blue'>
					<div className='absolute inset-0 bg-white'>
						<Image src={image} alt='' fill sizes='(max-width: 600px) 90vw, (max-width: 900px) 45vw, 380px' className='object-contain' />
					</div>
				</AspectRatio>
				<div className='flex flex-wrap items-center justify-between gap-2 mt-2'>
					{badge && <Badge size='sm' theme={badge.theme} data-status={status}>{badge.label}</Badge>}
					{link && <ProjectLink href={link} title={title} />}
				</div>
				<h3>
					<DialogTrigger theme='neutral'>
						{title} <Plus size={20} className='shrink-0' aria-hidden />
					</DialogTrigger>
				</h3>
				<p className='line-clamp-2 text-sm'>{description}</p>
				<p className='eyebrow mt-2'>{categories.join(' / ')}</p>
			</article>
			<DialogContent>
				<DialogTitle>{title}</DialogTitle>
				<Image src={image} alt='' sizes='480px' className='my-5 w-full max-h-[30svh] bg-white object-contain' />
				<DialogDescription>{description}</DialogDescription>
				<p className='eyebrow mt-4'>{categories.join(' / ')}</p>
				{link && <ProjectLink href={link} title={title} />}
			</DialogContent>
		</Dialog>
	);
}

export default function Projects() {
	const [filter, setFilter] = useState('all');
	const visible = projects.filter(p => filter === 'all' || p.status === filter);
	return (
		<div className={styles.gallery}>
			<Tabs value={filter} onValueChange={setFilter} theme='blue'>
				<TabsList aria-label='Project status'>
					{Object.entries({ all: { label: 'All' }, ...statuses }).map(([value, { label }]) => (
						<TabsTrigger key={value} value={value}>
							{label}
							{filter === value && <motion.span aria-hidden className={styles.marker}
								layoutId='project-filter' transition={stateChange} />}
						</TabsTrigger>
					))}
				</TabsList>
				<TabsContent value={filter}>
					<p role='status' className='sr-only'>{visible.length} projects shown</p>
					<div className={styles.grid}>
						<AnimatePresence initial={false} mode='popLayout'>
							{visible.map(project => (
								<motion.div key={project.title} layout='position' transition={reveal}
									initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} exit={{ scaleY: 0 }}
									className='origin-top min-w-0'>
									<ProjectCard project={project} />
								</motion.div>
							))}
						</AnimatePresence>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
