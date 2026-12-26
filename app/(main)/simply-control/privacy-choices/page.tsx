import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Simply Control — User Privacy Choices',
	description: 'How to delete local pairing data and manage Local Network permissions for Simply Control.',
};

export default function SimplyControlPrivacyChoicesPage() {
	return (
		<article className='space-y-6 leading-relaxed'>
			<header className='space-y-2'>
				<h1 className='text-3xl font-bold tracking-tight'>User Privacy Choices</h1>
				<p className='text-sm text-muted-foreground'>
					<strong>App:</strong> Simply Control · <strong>Publisher:</strong> John McWhirter ·{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						Contact form
					</Link>
				</p>
			</header>

			<p>
				Simply Control does not create user accounts, track you, or send your pairing credentials or TV metadata to the
				publisher. Its privacy manifest declares tracking off and no collected data types. All data stays on your Mac
				until you remove it.
			</p>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Forget a single TV</h2>
				<ol className='list-decimal pl-6 space-y-1.5'>
					<li>Open Simply Control.</li>
					<li>
						Click <strong>Forget</strong> next to the paired TV (either on the device picker or in the connected view).
					</li>
					<li>Confirm that you want to forget the TV. The next connection will require a new PIN.</li>
				</ol>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Delete all local pairing data and logs</h2>
				<ol className='list-decimal pl-6 space-y-1.5'>
					<li>Quit Simply Control.</li>
					<li>
						Delete the folder{' '}
						<code className='rounded bg-muted px-1.5 py-0.5 text-sm'>
							~/Library/Application Support/Simply Control/
						</code>
						.
					</li>
					<li>Delete the app if you no longer want it installed.</li>
				</ol>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Revoke Local Network permission</h2>
				<ol className='list-decimal pl-6 space-y-1.5'>
					<li>Open macOS System Settings.</li>
					<li>Go to Privacy &amp; Security &gt; Local Network.</li>
					<li>Turn off Simply Control.</li>
				</ol>
				<p className='text-muted-foreground text-sm'>
					When Local Network access is turned off, Simply Control cannot discover or control TVs on your Wi-Fi network.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Contact form messages</h2>
				<p>
					If you have previously sent a support or privacy message through the contact form and want those messages
					deleted, send a new request from the same email address using the{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						Simply Control contact form
					</Link>{' '}
					and ask to remove your correspondence.
				</p>
			</section>

			<p className='text-sm text-muted-foreground'>
				For full details, see the{' '}
				<Link href='/simply-control/privacy' className='text-primary hover:underline'>
					Privacy Policy
				</Link>{' '}
				or visit{' '}
				<Link href='/simply-control/support' className='text-primary hover:underline'>
					Support
				</Link>
				.
			</p>
		</article>
	);
}
