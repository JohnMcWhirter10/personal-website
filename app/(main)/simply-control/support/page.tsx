import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
	title: 'Simply Control — Support',
	description: 'Support, troubleshooting, and contact form for Simply Control on macOS.',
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

export default function SimplyControlSupportPage() {
	return (
		<article className='space-y-6 leading-relaxed'>
			<header className='space-y-2'>
				<h1 className='text-3xl font-bold tracking-tight'>Simply Control Support</h1>
				<p className='text-sm text-muted-foreground'>
					<strong>App:</strong> Simply Control (version 1.0.0)
					<br />
					<strong>Requires:</strong> macOS 13.0 or later
					<br />
					<strong>Publisher:</strong> John McWhirter
					<br />
					<strong>Contact:</strong>{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						contact form on this page
					</Link>
					<br />
					<strong>Privacy policy:</strong>{' '}
					<Link href='/simply-control/privacy' className='text-primary hover:underline'>
						https://www.johnbreamcwhirter.com/simply-control/privacy
					</Link>
				</p>
			</header>

			<section id='contact' className='space-y-3 scroll-mt-6'>
				<h2 className='text-2xl font-bold'>Contact</h2>
				<p>
					Use the contact form below for app issues, pairing problems, feedback, privacy questions, or feature
					requests. Include:
				</p>
				<ul className='list-disc pl-6 space-y-1.5'>
					<li>Mac computer model and macOS operating system version</li>
					<li>App version (for example, 1.0.0)</li>
					<li>TV model and software version, if known</li>
					<li>What you expected, and what happened</li>
				</ul>
				<p>
					You can also use the{' '}
					<Link href='/#connect' className='text-primary hover:underline'>
						contact form on the homepage
					</Link>
					. The publisher aims to reply within 5 business days.
				</p>
				<div className='max-w-xl rounded-lg border border-border p-6'>
					<ContactForm />
				</div>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>What the app does</h2>
				<p>
					Simply Control runs on a Mac computer and controls a compatible TV on the same Wi-Fi network, including Apple
					TV digital media extenders. It provides a clickpad (swipe or tap), directional arrows, Select, Menu, Home
					(hold Home or tap Panel for the TV control panel), Play/Pause, skip −15 / +15, volume, On/Off power controls,
					now playing info with artwork and progress, an app launcher with search, and an on-screen keyboard when the TV
					is waiting for text. The app does not require a publisher account.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Before you write</h2>
				<ol className='list-decimal pl-6 space-y-1.5'>
					<li>Connect the Mac computer and the TV to the same Wi-Fi network.</li>
					<li>Wake the TV.</li>
					<li>Allow Local Network access if macOS operating system software asks.</li>
					<li>
						Open Simply Control and choose <strong>Scan</strong>.
					</li>
					<li>
						Select the TV. If the TV asks to <strong>Pair</strong>, enter the PIN shown on the TV.
					</li>
				</ol>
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
				<h2 className='text-2xl font-bold'>Common issues</h2>
				<p>
					<strong>No TVs appear.</strong> Confirm both devices are on the same Wi-Fi network, the TV is awake, and Local
					Network permission is allowed for Simply Control in System Settings. Guest networks and client isolation can
					block discovery.
				</p>
				<p>
					<strong>Pairing fails.</strong> Start pairing again and enter the current PIN shown on the TV. If the TV was
					previously paired with another remote app, you may need to remove the old pairing on the TV.
				</p>
				<p>
					<strong>The remote connects, then stops responding.</strong> Quit and reopen the app, then connect again. Only
					one remote session should control the TV at a time.
				</p>
				<p>
					<strong>The app cannot find a previously paired TV.</strong> Choose <strong>Scan</strong> again. If you used{' '}
					<strong>Forget</strong> or deleted pairing credentials, pair again with a new PIN.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Delete local pairing data</h2>
				<p>
					You can click <strong>Forget</strong> next to a paired TV in the app to remove its pairing credentials. To
					remove all local data, quit Simply Control and delete:
				</p>
				<p>
					<code className='rounded bg-muted px-1.5 py-0.5 text-sm'>~/Library/Application Support/Simply Control/</code>
				</p>
				<p>The next connection will require pairing again.</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Privacy, terms, and licenses</h2>
				<p>
					Read the{' '}
					<Link href='/simply-control/privacy' className='text-primary hover:underline'>
						privacy policy
					</Link>{' '}
					and{' '}
					<Link href='/simply-control/privacy-choices' className='text-primary hover:underline'>
						user privacy choices
					</Link>
					. The publisher does not receive your pairing credentials or TV playback information through the app. Read the{' '}
					<Link href='/simply-control/terms' className='text-primary hover:underline'>
						terms of use
					</Link>
					. Open-source license notices are on the{' '}
					<Link href='/simply-control/licenses' className='text-primary hover:underline'>
						licenses page
					</Link>
					, including the LGPL source archive for <code className='text-xs'>zeroconf</code>.
				</p>
			</section>

			<section className='space-y-2'>
				<h2 className='text-2xl font-bold'>Legal</h2>
				<p>
					Purchases and refunds for Mac App Store copies are handled by Apple under the App Store terms.
				</p>
			</section>
		</article>
	);
}
