import type { Metadata } from 'next';
import Link from 'next/link';
import { SimplyControlNav } from './nav';

export const metadata: Metadata = {
	title: 'Simply Control | Local Wi-Fi TV remote for macOS',
	description:
		'Simply Control turns your Mac into a local Wi-Fi remote for compatible Apple TV digital media extenders.',
};

export default function SimplyControlLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className='min-h-screen bg-background text-foreground flex flex-col select-text'>
			<header className='border-b border-border'>
				<div className='container mx-auto max-w-4xl px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
					<Link
						href='/'
						className='inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium text-sm w-fit'
					>
						← My webpage
					</Link>
					<SimplyControlNav />
				</div>
			</header>

			<main className='container mx-auto max-w-4xl px-4 py-10 flex-1'>
				{children}
			</main>

			<footer className='border-t border-border'>
				<div className='container mx-auto max-w-4xl px-4 py-6 text-sm text-muted-foreground space-y-2'>
					<p>
						<strong>Simply Control</strong> · Version 1.0.0 · macOS 13.0 or later · Publisher: John McWhirter (
						<a
							href='mailto:bravoke1999@gmail.com'
							className='text-primary hover:underline'
						>
							bravoke1999@gmail.com
						</a>
						)
					</p>
					<p>
						Apple, Apple TV, Mac, macOS, and App Store are trademarks of Apple Inc., registered in the U.S. and other
						countries and regions. Simply Control is not affiliated with or endorsed by Apple.
					</p>
				</div>
			</footer>
		</div>
	);
}
