import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
	title: 'Simply Control — Privacy Policy',
	description: 'Privacy Policy for the Simply Control macOS application.',
};

export default function SimplyControlPrivacyPage() {
	return (
		<article className='space-y-6 leading-relaxed'>
			<header className='space-y-2'>
				<h1 className='text-3xl font-bold tracking-tight'>Privacy Policy</h1>
				<p className='text-sm text-muted-foreground'>
					<strong>App:</strong> Simply Control
					<br />
					<strong>Effective date:</strong> 26 December 2026
					<br />
					<strong>Publisher:</strong> John McWhirter
					<br />
					<strong>Contact:</strong>{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						Simply Control contact form
					</Link>
				</p>
			</header>

			<p>
				This policy describes how Simply Control handles information. The Mac App Store online marketplace requires a
				privacy policy for this app. The same policy is published at{' '}
				<Link href='/simply-control/privacy' className='text-primary hover:underline'>
					https://www.johnbreamcwhirter.com/simply-control/privacy
				</Link>{' '}
				and linked from inside the app.
			</p>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Summary</h2>
				<p>
					Simply Control is a local remote control for a Mac computer. It looks for compatible TVs on the Wi-Fi network
					you are already using, pairs with a TV you choose, and sends remote commands to that TV.
				</p>
				<p>
					The publisher does not operate an account system, analytics service, advertising service, or cloud backend for
					this app. The app does not sell personal information. The app does not track you across other companies&rsquo;
					apps or websites. The app&rsquo;s privacy manifest declares tracking off and no collected data types.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Information the app handles on your Mac computer</h2>
				<p>The app processes the following information on the Mac computer where it is installed:</p>
				<ul className='list-disc pl-6 space-y-1.5'>
					<li>
						Local network details needed to find TVs, including device names, local IP addresses, and device identifiers
						advertised on that network
					</li>
					<li>Pairing credentials created when you enter the PIN shown on the TV</li>
					<li>
						Remote-control state from the connected TV, such as power, volume, current app, playback title, artist,
						album, artwork, and installed app names
					</li>
					<li>Text that the TV is currently showing in a focused text field, when you use the in-app keyboard</li>
					<li>A local server log used to start and diagnose the bundled remote service</li>
				</ul>
				<p>This information is used only to provide the remote-control features you request.</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Information the publisher collects</h2>
				<p>
					Apple defines &ldquo;collect&rdquo; as transmitting data off the device so the developer or a third-party
					partner can access it.
				</p>
				<p>Simply Control does not transmit the information listed above to the publisher. Through the app, the publisher does not collect:</p>
				<ul className='list-disc pl-6 space-y-1.5'>
					<li>Contact information</li>
					<li>Account credentials</li>
					<li>Precise or coarse location from GPS</li>
					<li>Contacts, photos, or files you did not ask the app to use</li>
					<li>Browsing history</li>
					<li>Advertising identifiers</li>
					<li>Crash reports or analytics sent to the publisher</li>
					<li>Payment information</li>
				</ul>
				<p>App Store purchase and payment are handled by Apple. The app does not receive your payment card details.</p>
				<p>
					If you use the contact form on this website, the publisher receives the name, email address, and message you
					choose to send. That correspondence is used only to answer you. The same form is available on the{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						support page
					</Link>{' '}
					and the{' '}
					<Link href='/#connect' className='text-primary hover:underline'>
						homepage contact section
					</Link>
					.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Local network permission</h2>
				<p>
					macOS operating system software asks for Local Network access so the app can discover and control TVs on your
					Wi-Fi network. The purpose string in the app is:
				</p>
				<blockquote className='border-l-2 border-border pl-4 italic text-muted-foreground'>
					Simply Control uses the local network to find and control compatible TV devices on this Wi-Fi network.
				</blockquote>
				<p>
					Discovery uses Bonjour service types <code className='text-xs'>_companion-link._tcp</code>,{' '}
					<code className='text-xs'>_mediaremotetv._tcp</code>, <code className='text-xs'>_airplay._tcp</code>,{' '}
					<code className='text-xs'>_raop._tcp</code>, and <code className='text-xs'>_appletv-v2._tcp</code>. If you
					deny Local Network permission, discovery and control will not work.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Storage and retention</h2>
				<p>Pairing credentials and the local server log are stored on this Mac in the app&rsquo;s Application Support folder:</p>
				<p>
					<code className='rounded bg-muted px-1.5 py-0.5 text-sm'>~/Library/Application Support/Simply Control/</code>
				</p>
				<p>
					The Mac App Store build keeps that folder inside the app sandbox container after installation from the Mac App
					Store. The information stays on the Mac until you delete it. The app does not upload it to the publisher.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>How to delete information</h2>
				<p>
					You can remove pairing credentials for a single TV inside the app with <strong>Forget</strong>, or delete all
					local data:
				</p>
				<ol className='list-decimal pl-6 space-y-1.5'>
					<li>Quit Simply Control.</li>
					<li>Remove the app&rsquo;s Application Support folder listed above.</li>
					<li>Delete the app if you no longer want it installed.</li>
				</ol>
				<p>
					After credentials are deleted, the next connection to a TV requires pairing again. To withdraw Local Network
					permission, use System Settings on the Mac. See{' '}
					<Link href='/simply-control/privacy-choices' className='text-primary hover:underline'>
						User Privacy Choices
					</Link>{' '}
					for a short step-by-step summary.
				</p>
				<p>
					To ask the publisher a privacy question, use the{' '}
					<Link href='/simply-control/support#contact' className='text-primary hover:underline'>
						Simply Control contact form
					</Link>
					. Because the publisher does not keep a copy of your pairing credentials or TV metadata, a deletion request to
					the publisher applies to contact-form messages you previously sent.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Third parties</h2>
				<p>
					The app includes open-source components that run on your Mac, including a Python runtime and the libraries
					listed on the{' '}
					<Link href='/simply-control/licenses' className='text-primary hover:underline'>
						licenses page
					</Link>
					. Those components are used locally to provide app functionality. They are not used by the publisher to collect
					data from you.
				</p>
				<p>
					The app communicates with TVs on your local network. Those TVs are devices you already own or control. The
					publisher does not receive that traffic.
				</p>
				<p>
					Apple may process App Store download, crash, or diagnostic information under Apple&rsquo;s own terms if you have
					enabled those Apple services. That processing is controlled by Apple, not by this app.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Children</h2>
				<p>
					Simply Control is a general-purpose remote control. It is not directed at children under 13, and it does not
					knowingly collect personal information from children.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Security</h2>
				<p>
					The app is designed to keep pairing credentials on the Mac and to talk to TVs on the local network. No method
					of storage or transmission is perfect. Keep your Mac account protected, and pair only with TVs you trust.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>International use</h2>
				<p>
					The app is intended to run on your Mac and local network. Support and privacy requests sent through the
					contact form are handled by the publisher.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Changes</h2>
				<p>
					If this policy changes, the updated policy will be posted at{' '}
					<Link href='/simply-control/privacy' className='text-primary hover:underline'>
						https://www.johnbreamcwhirter.com/simply-control/privacy
					</Link>{' '}
					with a new effective date. Continued use of the app after an update means you should review the revised policy.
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
					<br />
					Need help with the app? Visit the{' '}
					<Link href='/simply-control/support' className='text-primary hover:underline'>
						Simply Control support page
					</Link>
					.
				</p>
			</section>
		</article>
	);
}
