import { jobs } from './jobs';

export const profile = {
	name: 'John McWhirter',
	occupation: jobs.find(job => job.endDate === 'Present'),
	bio: 'I build applications and automation that help teams spend less time on handoffs and more time on the work itself.',
	resume: '/resume.pdf',
	socials: [
		{ label: 'GitHub', href: 'https://github.com/JohnMcWhirter10' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/johnbreamcwhirter/' },
		{ label: 'Instagram', href: 'https://www.instagram.com/itsjohnbrea/' },
	],
};
