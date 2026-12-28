'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
	{ href: '/simply-control', label: 'Overview' },
	{ href: '/simply-control/support', label: 'Support' },
	{ href: '/simply-control/privacy', label: 'Privacy' },
	{ href: '/simply-control/privacy-choices', label: 'Privacy choices' },
	{ href: '/simply-control/terms', label: 'Terms' },
	{ href: '/simply-control/licenses', label: 'Licenses' },
];

export function SimplyControlNav() {
	const pathname = usePathname();

	return (
		<nav aria-label='Simply Control navigation' className='mt-6 flex flex-wrap gap-x-5 gap-y-2'>
			{navItems.map(({ href, label }) => (
				<Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
					{label}
				</Link>
			))}
		</nav>
	);
}
