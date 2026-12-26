import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Simply Control — Third-Party Notices',
	description: 'Open-source licenses and corresponding source downloads for Simply Control.',
};

const runtimePackages = [
	{ name: 'CPython', version: '3.14.11', license: 'PSF License' },
	{
		name: 'python-build-standalone',
		version: '20261215',
		license: 'PSF License and included library licenses',
	},
];

const pythonPackages = [
	['aiohappyeyeballs', '2.7.1', 'PSF-2.0'],
	['aiohttp', '3.14.5', 'Apache-2.0 AND MIT'],
	['aiosignal', '1.4.0', 'Apache-2.0'],
	['annotated-doc', '0.0.7', 'MIT'],
	['annotated-types', '0.8.0', 'MIT'],
	['anyio', '4.16.0', 'MIT'],
	['attrs', '26.1.0', 'MIT'],
	['certifi', '2026.11.20', 'MPL-2.0'],
	['cffi', '2.1.1', 'MIT-0'],
	['chacha20poly1305-reuseable', '0.13.2', 'Apache-2.0 OR BSD-3-Clause'],
	['charset-normalizer', '3.5.3', 'MIT'],
	['click', '8.5.1', 'BSD-3-Clause'],
	['cryptography', '51.0.1', 'Apache-2.0 OR BSD-3-Clause'],
	['fastapi', '0.168.5', 'MIT'],
	['frozenlist', '1.8.0', 'Apache-2.0'],
	['h11', '0.16.0', 'MIT'],
	['idna', '3.22', 'BSD-3-Clause'],
	['ifaddr', '0.2.0', 'MIT'],
	['miniaudio', '1.73', 'MIT'],
	['multidict', '7.3.0', 'Apache-2.0'],
	['opentelemetry-api', '1.46.2', 'Apache-2.0'],
	['pip', '26.3.1', 'MIT'],
	['propcache', '0.5.4', 'Apache-2.0'],
	['protobuf', '7.37.1', 'BSD-3-Clause'],
	['pyatv', '0.18.0', 'MIT'],
	['pycparser', '3.12', 'BSD-3-Clause'],
	['pydantic', '2.14.4', 'MIT'],
	['pydantic_core', '2.50.5', 'MIT'],
	['requests', '2.34.2', 'Apache-2.0'],
	['six', '1.17.0', 'MIT'],
	['srptools', '1.0.1', 'BSD-3-Clause'],
	['starlette', '1.11.2', 'BSD-3-Clause'],
	['tabulate', '0.10.0', 'MIT'],
	['tinytag', '2.3.4', 'MIT'],
	['typing_extensions', '4.16.0', 'PSF-2.0'],
	['typing-inspection', '0.4.5', 'MIT'],
	['urllib3', '2.8.1', 'MIT'],
	['uvicorn', '0.58.0', 'BSD-3-Clause'],
	['yarl', '1.25.1', 'Apache-2.0'],
	['zeroconf', '0.154.1', 'LGPL-2.1-or-later'],
] as const;

const upstreamLinks = [
	{ name: 'CPython', url: 'https://www.python.org/' },
	{ name: 'python-build-standalone', url: 'https://github.com/astral-sh/python-build-standalone' },
	{ name: 'pyatv', url: 'https://github.com/postlund/pyatv' },
	{ name: 'zeroconf', url: 'https://github.com/python-zeroconf/python-zeroconf' },
	{ name: 'FastAPI', url: 'https://github.com/fastapi/fastapi' },
	{ name: 'Svelte', url: 'https://github.com/sveltejs/svelte' },
];

export default function SimplyControlLicensesPage() {
	return (
		<article className='space-y-8 leading-relaxed'>
			<header className='space-y-2'>
				<h1 className='text-3xl font-bold tracking-tight'>Third-party notices</h1>
				<p className='text-muted-foreground'>
					Simply Control includes the components below. Full license texts ship inside the app bundle under{' '}
					<code className='rounded bg-muted px-1.5 py-0.5 text-xs'>Contents/Resources/python/</code> and{' '}
					<code className='rounded bg-muted px-1.5 py-0.5 text-xs'>Contents/Resources/licenses/</code>. This notice
					must remain with binary distributions.
				</p>
			</header>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Runtime</h2>
				<div className='overflow-x-auto'>
					<table className='w-full text-sm border-collapse'>
						<thead>
							<tr className='border-b border-border text-left'>
								<th className='py-2 pr-4 font-semibold'>Component</th>
								<th className='py-2 pr-4 font-semibold'>Version</th>
								<th className='py-2 font-semibold'>License</th>
							</tr>
						</thead>
						<tbody>
							{runtimePackages.map((pkg) => (
								<tr key={pkg.name} className='border-b border-border/60'>
									<td className='py-2 pr-4'>{pkg.name}</td>
									<td className='py-2 pr-4 font-mono text-xs'>{pkg.version}</td>
									<td className='py-2 text-muted-foreground'>{pkg.license}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Python packages</h2>
				<div className='overflow-x-auto'>
					<table className='w-full text-sm border-collapse'>
						<thead>
							<tr className='border-b border-border text-left'>
								<th className='py-2 pr-4 font-semibold'>Component</th>
								<th className='py-2 pr-4 font-semibold'>Version</th>
								<th className='py-2 font-semibold'>License</th>
							</tr>
						</thead>
						<tbody>
							{pythonPackages.map(([name, version, license]) => (
								<tr key={name} className='border-b border-border/60'>
									<td className='py-2 pr-4'>{name}</td>
									<td className='py-2 pr-4 font-mono text-xs'>{version}</td>
									<td className='py-2 text-muted-foreground'>{license}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>UI libraries</h2>
				<p>Svelte and Vite are MIT-licensed. The Mac app ships the compiled UI, not the Node.js toolchain.</p>
				<p className='text-sm text-muted-foreground'>
					Svelte copyright: Copyright (c) 2016-2026 Svelte Contributors.
					<br />
					Vite copyright: Copyright (c) 2019-present, VoidZero Inc. and Vite contributors.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Required notices</h2>
				<p>
					<strong>pyatv.</strong> Copyright (c) 2020 Pierre Ståhl. MIT License.
				</p>
				<p>
					<strong>Svelte.</strong> Copyright (c) 2016-2026 Svelte Contributors. MIT License.
				</p>
				<p>
					<strong>Vite.</strong> Copyright (c) 2019-present, VoidZero Inc. and Vite contributors. MIT License.
				</p>
				<div className='space-y-2'>
					<p>
						<strong>zeroconf.</strong> python-zeroconf 0.154.1 is licensed under the GNU Lesser General Public License,
						version 2.1 or later.
					</p>
					<p className='text-sm text-muted-foreground'>
						Copyright 2003 Paul Scott-Murphy · Copyright 2014 William McBrine · Copyright 2014-2021 Jakub Stasiak ·
						Copyright 2020-2026 J. Nick Koston
					</p>
					<p>
						Recipients must be able to obtain the corresponding source and replace or relink the library. The complete
						corresponding source is available here:{' '}
						<a
							href='/simply-control/zeroconf-0.154.1.tar.gz'
							className='text-primary hover:underline font-medium'
						>
							zeroconf-0.154.1.tar.gz
						</a>{' '}
						(SHA-256:{' '}
						<code className='text-xs break-all'>
							2fca3578ef75cbb4d623b35679849b7dfbb2ed956910153039354d297e1910b9
						</code>
						). The LGPL license text is available at{' '}
						<a href='/simply-control/zeroconf-COPYING' className='text-primary hover:underline font-medium'>
							zeroconf-COPYING
						</a>
						. The same archive and license text are included in the app bundle.
					</p>
				</div>
				<p>
					<strong>certifi.</strong> Mozilla Public License 2.0. Keep the MPL notice with the distribution.
				</p>
			</section>

			<section className='space-y-3'>
				<h2 className='text-2xl font-bold'>Source locations</h2>
				<ul className='list-disc pl-6 space-y-1'>
					{upstreamLinks.map((item) => (
						<li key={item.url}>
							{item.name}:{' '}
							<a href={item.url} target='_blank' rel='noreferrer' className='text-primary hover:underline'>
								{item.url}
							</a>
						</li>
					))}
				</ul>
			</section>
		</article>
	);
}
