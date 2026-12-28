import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductDocument } from '../product-document';
import { SimplyControlNav } from './nav';

export const metadata: Metadata = {
	title: 'Simply Control | Local Wi-Fi TV remote for macOS',
	description:
		'Simply Control turns your Mac into a local Wi-Fi remote for compatible Apple TV digital media extenders.',
};

export default function SimplyControlLayout({ children }: { children: React.ReactNode }) {
	return (
		<ProductDocument
			navigation={<SimplyControlNav />}
			footer={
				<>
					<p>
						<strong>Simply Control</strong> · Version 1.0.0 · macOS 13.0 or later · Publisher: John McWhirter ·{' '}
						<Link href='/simply-control/support#contact'>Contact</Link>
					</p>
					<p>
						Apple, Apple TV, Mac, macOS, and App Store are trademarks of Apple Inc., registered in the U.S. and other
						countries and regions. Simply Control is not affiliated with or endorsed by Apple.
					</p>
				</>
			}
		>
			{children}
		</ProductDocument>
	);
}
