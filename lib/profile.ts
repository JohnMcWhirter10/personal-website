import { jobs } from './jobs';

export const profile = {
	name: 'John McWhirter',
	occupation: jobs.find(job => job.endDate === 'Present'),
	bio: 'I design systems that make work more efficient. As an Application Engineer I map messy processes, cut friction from workflows, and ship the applications, automation, and architecture that let teams move faster with fewer handoffs.',
	resume: '/resume.pdf',
	socials: [
		{ label: 'GitHub', href: 'https://github.com/JohnMcWhirter10' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/johnbreamcwhirter/' },
		{ label: 'Instagram', href: 'https://www.instagram.com/itsjohnbrea/' },
	],
};
