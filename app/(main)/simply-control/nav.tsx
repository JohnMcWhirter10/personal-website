'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
	{ href: '/simply-control', label: 'Marketing' },
	{ href: '/simply-control/support', label: 'Support' },
	{ href: '/simply-control/privacy', label: 'Privacy' },
	{ href: '/simply-control/privacy-choices', label: 'Privacy choices' },
	{ href: '/simply-control/terms', label: 'Terms' },
	{ href: '/simply-control/licenses', label: 'Licenses' },
];

export function SimplyControlNav() {
	const pathname = usePathname();

	return (
		<nav aria-label='Simply Control navigation' className='flex flex-wrap gap-x-4 gap-y-2 text-sm'>
			{navItems.map((item) => {
				const isActive = pathname === item.href;
				return (
					<Link
						key={item.href}
						href={item.href}
						className={cn(
							'transition-colors hover:text-primary',
							isActive ? 'text-primary font-medium underline underline-offset-4' : 'text-muted-foreground'
						)}
					>
						{item.label}
					</Link>
				);
			})}
		</nav>
	);
}
