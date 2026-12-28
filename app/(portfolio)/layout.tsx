import type { Metadata } from 'next';
import { ThemeProvider } from 'mondrian-ui';
import 'mondrian-ui/style.css';
import './portfolio.css';

const title = 'John McWhirter | Application Engineer';
const description = 'Projects, career history and technical work by John McWhirter, Application Engineer at Vanguard.';

export const metadata: Metadata = {
	title,
	description,
	metadataBase: new URL('https://johnbreamcwhirter.com'),
	alternates: { canonical: '/' },
	authors: [{ name: 'John McWhirter', url: 'https://github.com/JohnMcWhirter10' }],
	openGraph: { title, description, type: 'website', url: '/' },
	twitter: { title, description, creator: '@johnmcwhirter', card: 'summary' },
};

// A separate root keeps Mondrian's document-level theme and portals off the product pages.
export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang='en'>
			<body>
				<ThemeProvider>{children}</ThemeProvider>
			</body>
		</html>
	);
}
