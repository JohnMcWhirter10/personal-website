import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Menu } from 'lucide-react';
import {
	DarkModeToggle, Drawer, DrawerContent, DrawerTitle, DrawerTrigger,
	Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarToggle,
} from 'mondrian-ui';
import { sections } from '@/lib/data';
import { profile } from '@/lib/profile';
import { stateChange } from '@/lib/motion';

function Mark() {
	return <a href='#about' className='mark' aria-label={`JM — ${profile.name} home`}>JM</a>;
}

function Resume() {
	return (
		<a className='inline-flex items-center gap-2 py-3 font-bold hover:underline'
			href={profile.resume} download='JohnMcWhirter-Resume.pdf' aria-label='Download resume'>
			<Download aria-hidden size={18} /><span className='rail-label'>Resume</span>
		</a>
	);
}

type LinksProps = { active: string; placement: 'desktop' | 'tablet' | 'mobile'; onSelect?: (id: string) => void };

function Links({ active, placement, onSelect }: LinksProps) {
	return (
		<nav aria-label='Portfolio' className={`chapter-links ${placement}`}>
			{sections.map(({ title, id }, i) => (
				<a key={id} href={`#${id}`} title={title}
					aria-current={id === active ? 'location' : undefined}
					onClick={() => onSelect?.(id)}>
					<span className='index'>{String(i + 1).padStart(2, '0')}</span>{' '}
					<span className='chapter-label'>{title}</span>
					{id === active && (
						<motion.span aria-hidden layoutId={`marker-${placement}`} transition={stateChange}
							className='ml-auto rail-label'>
							<ArrowRight size={18} />
						</motion.span>
					)}
				</a>
			))}
		</nav>
	);
}

export function Navigation({ active }: { active: string }) {
	const [collapsed, setCollapsed] = useState(false);
	const [open, setOpen] = useState(false);
	const destination = useRef<string | null>(null);

	useEffect(() => {
		if (!open) return;
		const wide = window.matchMedia('(min-width: 48rem)');
		const closeIfWide = () => {
			if (wide.matches) setOpen(false);
		};
		closeIfWide();
		wide.addEventListener('change', closeIfWide);
		return () => wide.removeEventListener('change', closeIfWide);
	}, [open]);

	return (
		<>
			<div className='rail' data-compact={collapsed}>
				<Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed}>
					<SidebarHeader>
						{!collapsed && <div><Mark /></div>}
						<SidebarToggle />
					</SidebarHeader>
					<SidebarContent>
						<div className='rail-label px-6 py-8'>
							<strong className='text-xl tracking-tight'>{profile.name}</strong>
							<p className='text-sm'>{profile.occupation?.title}</p>
						</div>
						<Links active={active} placement='desktop' />
					</SidebarContent>
					<SidebarFooter>
						<div className='flex flex-col gap-3 py-2'>
							<Resume />
							<DarkModeToggle aria-label='Dark mode'>{!collapsed && 'Dark mode'}</DarkModeToggle>
						</div>
					</SidebarFooter>
				</Sidebar>
			</div>
			<header className='topbar'>
				<Mark />
				<Links active={active} placement='tablet' />
				<div className='hidden md:flex items-center gap-4'>
					<Resume /><DarkModeToggle><span className='sr-only'>Dark mode</span></DarkModeToggle>
				</div>
				<div className='md:hidden'>
					<Drawer open={open} onOpenChange={setOpen}>
						<DrawerTrigger theme='neutral' aria-label='Open navigation'><Menu aria-hidden /></DrawerTrigger>
						<DrawerContent aria-describedby={undefined} onCloseAutoFocus={event => {
							const target = destination.current
								? document.getElementById(destination.current)
								: Array.from(document.querySelectorAll<HTMLAnchorElement>('.chapter-links:not(.mobile) a[aria-current]'))
									.find(link => link.getClientRects().length);
							if (!target) return;
							event.preventDefault();
							target.focus({ preventScroll: true });
							destination.current = null;
						}}>
							<DrawerTitle>{profile.name}</DrawerTitle>
							<Links active={active} placement='mobile' onSelect={id => {
								destination.current = id;
								setOpen(false);
							}} />
							<div className='flex flex-wrap items-center justify-between gap-2 mt-6'>
								<Resume /><DarkModeToggle>Dark mode</DarkModeToggle>
							</div>
						</DrawerContent>
					</Drawer>
				</div>
			</header>
		</>
	);
}
