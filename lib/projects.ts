import type { ProjectType } from './types';

import BPhotography from '@/assets/images/b-photography.png';
import VectorVetted from '@/assets/images/vectorVettedLogo.png';
import ULSWAPDAQ from '@/assets/images/ULSWAPDAQ.png';
import TexasInstruments from '@/assets/images/TexasInstruments.png';
import MondrianUI from '@/assets/images/mondrian-ui.png';
import Avalon from '@/assets/images/Avalon.png';
import Aetheron from '@/assets/images/aetheron.png';
import DCCapture from '@/assets/images/DC_Capture.png';
import Guacstack from '@/assets/images/guacstack.png';
import SimplyControl from '@/assets/images/simply-control.png';

export const projects: ProjectType[] = [
	{
		title: 'Guacstack',
		status: 'deployed',
		description:
			'A serverless personal budgeting app for planning monthly income, tracking transactions by category, and staying on top of cash flow. Built with an Expo client for web, iOS, and Android on AWS with Cognito, API Gateway, Lambda, and DynamoDB.',
		link: 'https://guacstack.com',
		image: Guacstack,
		categories: ['AWS', 'Serverless', 'Expo', 'React Native', 'TypeScript'],
	},
	{
		title: 'Simply Control',
		status: 'deployed',
		description:
			'A macOS remote that finds compatible TVs on the local Wi-Fi network, pairs once with a PIN, and controls playback, volume, apps, and text entry from a Mac. Runs entirely on the local network with no publisher account or cloud backend.',
		link: '/simply-control',
		image: SimplyControl,
		categories: ['macOS', 'Swift', 'Svelte', 'Python', 'Local Network'],
	},
	{
		title: 'Aggies Invent: Sandia',
		status: 'archived',
		description:
			'Developed and pitched a Python Flask AI document declassification system for Sandia National Laboratories, automating secure content flagging for enhanced workplace security.',
		link: 'https://github.com/JohnMcWhirter10/aggies-invent-team-5',
		image: DCCapture,
		categories: ['Python', 'AI', 'Flask', 'Security'],
	},
	{
		title: 'Vector Vetted',
		status: 'archived',
		description:
			'A web application that semantically analyzes and verifies the relevance of a resume against a specific job description. Uses vector embeddings and cosine similarity to determine resume-job compatibility with complete client-side operation for enhanced privacy.',
		link: 'https://github.com/JohnMcWhirter10/vector-vetted',
		image: VectorVetted,
		categories: ['Web Development', 'AI', 'NextJS', 'ReactJS'],
	},
	{
		title: 'B Photography',
		status: 'deployed',
		description:
			'Professional photo gallery website created for a photographer with responsive design and optimized image loading. Built with NextJS and deployed on Vercel.',
		image: BPhotography,
		categories: ['Web Development', 'NextJS', 'Vercel'],
	},
	{
		title: 'Aetheron',
		status: 'in-progress',
		image: Aetheron,
		description:
			'A futuristic pass-and-play social deduction game for local multiplayer on a single device. Players take secret roles in the Aetheron facility, hide information between turns, and work through security cycles completely offline.',
		categories: ['Mobile Development', 'Flutter', 'Dart', 'Game Development'],
	},
	{
		title: 'Avalon Game',
		image: Avalon,
		description:
			'Mobile implementation of the popular social deduction board game Avalon with a pass-and-play format. Features complex navigation handling multiple game phases and secure information hiding between player turns.',
		categories: ['Mobile Development', 'Flutter', 'Dart', 'Game Development'],
	},
	{
		title: 'UL-SWAP DAQ',
		status: 'archived',
		link: 'https://github.com/jmcwhirter1608/ULSWAPDAQ',
		image: ULSWAPDAQ,
		description:
			'The Ultra Low Size Weight and Power Data Acquisition Unit (UL-SWaP DaQ) was a collaborative project undertaken at Texas A&M University, sponsored by Sandia National Laboratories. Led a 3-person team in designing a Data Acquisition Unit for rocket environment applications.',
		categories: ['Hardware', 'Engineering', 'Python'],
	},
	{
		title: 'ADC Configuration GUI',
		status: 'archived',
		description:
			'Developed a Python-based graphical user interface for configuring High Speed Analog-to-Digital Converters (ADCs) at Texas Instruments. Simplified the testing and validation process for high-speed converters and integrated with hardware testing equipment.',
		image: TexasInstruments,
		categories: ['Python', 'GUI', 'Hardware'],
	},
	{
		title: 'Mondrian UI',
		status: 'deployed',
		description:
			'I built the React component library behind this site. It pairs accessible Radix primitives with the grid lines, primary colors and asymmetric compositions of Piet Mondrian.',
		link: 'https://github.com/JohnMcWhirter10/mondrian-ui',
		image: MondrianUI,
		categories: ['UI/UX', 'Component Library', 'ReactJS'],
	},
];
