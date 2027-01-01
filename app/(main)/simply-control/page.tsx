import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Simply Control — Local Wi-Fi TV Remote for macOS',
	description:
		'Find a compatible TV on your Wi-Fi, pair once with a PIN, and control playback, volume, apps, and text entry from your Mac.',
};

const shortcuts = [
	{ key: 'Arrow keys', action: 'Up, Down, Left, Right' },
	{ key: 'Return', action: 'Select' },
	{ key: 'Escape / Backspace / M', action: 'Back or Menu' },
	{ key: 'Space / P', action: 'Play or Pause' },
	{ key: 'H', action: 'Home' },
	{ key: '+ / =', action: 'Volume up' },
	{ key: '- / _', action: 'Volume down' },
];

export default function SimplyControlMarketingPage() {
	return (
		<article className='space-y-10'>
			<header className='space-y-3'>
				<div className='flex flex-wrap items-center gap-4'>
					<Image src='/simply-control/icon.png' alt='Simply Control app icon' width={80} height={80} />
					<div>
						<p className='text-sm'>macOS App · Entertainment</p>
						<h1 className='font-bold'>Simply Control</h1>
					</div>
				</div>
				<p className='text-lg'>
					Local Wi-Fi TV remote for your Mac. Scan this Wi-Fi network, pair once with a PIN, and control playback,
					volume, apps, and text entry directly from your computer.
				</p>
				<p className='text-sm'>
					Version 1.0.0 · Requires macOS 13.0 or later · Copyright © 2026 John McWhirter
				</p>
				<div className='flex flex-wrap gap-x-5 gap-y-2 text-sm'>
					<Link href='/simply-control/support'>Get Support</Link>
					<Link href='/simply-control/privacy'>Privacy Policy</Link>
					<Link href='/simply-control/privacy-choices'>Privacy Choices</Link>
				</div>
			</header>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>What it does</h2>
				<p className='leading-relaxed text-muted-foreground'>
					Simply Control turns your Mac into a remote for a compatible TV on the same Wi-Fi network, including Apple TV
					digital media extenders. Scan this Wi-Fi network, choose a TV, and connect. Pairing happens once per device
					using the PIN shown on the TV screen.
				</p>
				<ul className='list-disc pl-6 space-y-2 leading-relaxed'>
					<li>
						<strong>Remote controls:</strong> clickpad (swipe or tap), directional arrows, Select, Menu, Home, hold Home
						or Panel for the TV control panel, Play/Pause, skip −15 / +15, volume, On, and Off.
					</li>
					<li>
						<strong>Now playing:</strong> displays the current title, artwork, and playback progress when the TV provides
						it.
					</li>
					<li>
						<strong>App launcher:</strong> browse installed TV apps with search and launch them directly.
					</li>
					<li>
						<strong>On-screen keyboard:</strong> send, append, or clear text whenever the TV is waiting for text input.
					</li>
					<li>
						<strong>Device management:</strong> use Forget to remove saved pairing credentials and require a new PIN on
						the next connection.
					</li>
				</ul>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Mac keyboard shortcuts</h2>
				<div className='overflow-x-auto'>
					<table className='w-full text-sm border-collapse'>
						<thead>
							<tr className='border-b border-border text-left'>
								<th className='py-2 pr-4 font-semibold'>Key</th>
								<th className='py-2 font-semibold'>Action</th>
							</tr>
						</thead>
						<tbody>
							{shortcuts.map((row) => (
								<tr key={row.key} className='border-b border-border/60'>
									<td className='py-2 pr-4'>
										<code className='rounded bg-muted px-1.5 py-0.5 text-xs'>{row.key}</code>
									</td>
									<td className='py-2 text-muted-foreground'>{row.action}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Built for local privacy</h2>
				<p className='leading-relaxed text-muted-foreground'>
					Simply Control operates on your local network with no publisher account, analytics, advertising, or cloud
					backend. Its privacy manifest declares tracking off and no collected data types. Pairing credentials stay on
					your Mac in <code className='rounded bg-muted px-1.5 py-0.5 text-xs'>~/Library/Application Support/Simply Control/</code>.
				</p>
				<p className='text-sm text-muted-foreground'>
					Local Network permission text:{' '}
					<em>
						&ldquo;Simply Control uses the local network to find and control compatible TV devices on this Wi-Fi
						network.&rdquo;
					</em>
				</p>
				<p className='text-sm text-muted-foreground'>
					Discovery uses Bonjour services:{' '}
					<code className='text-xs'>_companion-link._tcp</code>,{' '}
					<code className='text-xs'>_mediaremotetv._tcp</code>,{' '}
					<code className='text-xs'>_airplay._tcp</code>,{' '}
					<code className='text-xs'>_raop._tcp</code>, and{' '}
					<code className='text-xs'>_appletv-v2._tcp</code>.
				</p>
			</section>

			<section className='space-y-2 border-t border-border pt-6'>
				<h2 className='text-xl font-bold'>More information</h2>
				<ul className='list-disc pl-6 space-y-1 text-sm'>
					<li>
						<Link href='/simply-control/support' className='text-primary hover:underline'>
							Support &amp; troubleshooting
						</Link>
					</li>
					<li>
						<Link href='/simply-control/privacy' className='text-primary hover:underline'>
							Privacy Policy
						</Link>
					</li>
					<li>
						<Link href='/simply-control/privacy-choices' className='text-primary hover:underline'>
							User Privacy Choices (deleting local data &amp; permissions)
						</Link>
					</li>
					<li>
						<Link href='/simply-control/terms' className='text-primary hover:underline'>
							Terms of Use
						</Link>
					</li>
					<li>
						<Link href='/simply-control/licenses' className='text-primary hover:underline'>
							Third-party open-source notices
						</Link>
					</li>
				</ul>
			</section>
		</article>
	);
}
