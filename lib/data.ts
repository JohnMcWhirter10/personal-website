import type { SectionType } from './types';
import { profile } from './profile';

export const sections: SectionType[] = [
	{
		id: 'about',
		title: 'About',
		content: profile.bio,
	},
	{
		id: 'experience',
		title: 'Career',
		content: '',
	},
	{
		id: 'projects',
		title: 'Projects',
		content: '',
	},
	{
		id: 'skills',
		title: 'Skills',
		content: '',
	},
	{
		id: 'education',
		title: 'Education',
		content:
			'I graduated from Texas A&M University in 2023 with a degree in Computer and Electrical Engineering. I finished on an accelerated path through transfer credit and concurrent enrollment at Blinn College, after South Plains College, where I held a 4.0 GPA and was named a NASA Community College Aerospace Scholar.',
	},
	{
		id: 'connect',
		title: 'Connect',
		content: 'Feel free to reach out to me for any inquiries or contract opportunities.',
	},
];
