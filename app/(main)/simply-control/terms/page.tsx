import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Simply Control — Terms of Use',
	description: 'Terms of Use for the Simply Control macOS application.',
};

export default function SimplyControlTermsPage() {
	return (
		<article className='space-y-6 leading-relaxed'>
			<header className='space-y-2'>
				<h1 className='text-3xl font-bold tracking-tight'>Terms of Use</h1>
				<p className='text-sm text-muted-foreground'>
					<strong>App:</strong> Simply Control
					<br />
					<strong>Publisher:</strong> John McWhirter
					<br />
					<strong>Effective date:</strong> 26 December 2026
					<br />
					<strong>Contact:</strong>{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						Simply Control contact form
					</Link>
				</p>
			</header>

			<p>
				These terms apply to Simply Control distributed by the publisher. If you download the app from the Mac App Store
				online marketplace,{' '}
				<a
					href='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'
					target='_blank'
					rel='noreferrer'
					className='text-primary hover:underline'
				>
					Apple&rsquo;s Licensed Application End User License Agreement
				</a>{' '}
				also applies. If those Apple terms conflict with these terms on App Store download, payment, or refund issues,
				the Apple terms control for that subject.
			</p>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>License</h2>
				<p>
					The publisher grants you a personal, non-exclusive, non-transferable license to install and use Simply Control
					on Mac computers that you own or control, for controlling compatible TVs on your local network.
				</p>
				<p>
					You may not reverse engineer the app except where applicable law allows, rent the app, or misrepresent the app
					as an Apple product.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Your responsibilities</h2>
				<ul className='list-disc pl-6 space-y-1.5'>
					<li>Using the app only with TVs and networks you are authorized to use</li>
					<li>Keeping your Mac computer and Wi-Fi network secure</li>
					<li>The content you type or launch on the TV through the app</li>
				</ul>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>No Apple affiliation</h2>
				<p>
					Apple TV, Mac, macOS, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries
					and regions. Simply Control is an independent product. It is not affiliated with, endorsed by, or sponsored by
					Apple.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Third-party software</h2>
				<p>
					The app includes open-source software. Those components remain under their own licenses. See the{' '}
					<Link href='/simply-control/licenses' className='text-primary hover:underline'>
						third-party notices
					</Link>
					.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Disclaimer</h2>
				<p>
					The app is provided &ldquo;as is.&rdquo; To the extent allowed by law, the publisher disclaims warranties of
					merchantability, fitness for a particular purpose, and non-infringement. The app depends on local network
					conditions and on TV software the publisher does not control.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Limitation of liability</h2>
				<p>
					To the extent allowed by law, the publisher is not liable for indirect, incidental, special, or consequential
					damages, or for lost data, arising from use of the app. Some places do not allow these limits, so they may not
					apply to you.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Privacy</h2>
				<p>
					Use of the app is also described in the privacy policy at{' '}
					<Link href='/simply-control/privacy' className='text-primary hover:underline'>
						https://www.johnbreamcwhirter.com/simply-control/privacy
					</Link>
					.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Changes</h2>
				<p>
					The publisher may update these terms. The current version will be posted with the support materials at{' '}
					<Link href='/simply-control/support' className='text-primary hover:underline'>
						https://www.johnbreamcwhirter.com/simply-control/support
					</Link>
					.
				</p>
			</section>

			<section className='space-y-2'>
				<h2 className='text-2xl font-bold'>Contact</h2>
				<p>
					John McWhirter
					<br />
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						Simply Control contact form
					</Link>
				</p>
			</section>
		</article>
	);
}
