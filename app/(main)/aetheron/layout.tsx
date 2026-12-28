import type { Metadata } from 'next';
import { ProductDocument } from '../product-document';

export const metadata: Metadata = {
	title: 'Aetheron - Privacy Policy',
	description: 'Privacy Policy for Aetheron mobile application',
};

export default function AetheronLayout({ children }: { children: React.ReactNode }) {
	return <ProductDocument>{children}</ProductDocument>;
}
