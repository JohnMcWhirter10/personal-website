import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './product-document.module.css';

type ProductDocumentProps = {
	children: ReactNode;
	navigation?: ReactNode;
	footer?: ReactNode;
};

export function ProductDocument({ children, navigation, footer }: ProductDocumentProps) {
	return (
		<div className={styles.page}>
			<header>
				<Link href='/'>← John McWhirter</Link>
				{navigation}
			</header>
			<main>{children}</main>
			{footer && <footer>{footer}</footer>}
		</div>
	);
}
