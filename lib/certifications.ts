export interface CertificationType {
	name: string;
	detail: string;
	href: string;
}

export const certifications: CertificationType[] = [
	{
		name: 'Engineer in Training',
		detail: 'Texas · EIT #81675 · FE exam',
		href: 'https://pels.texas.gov/roster/eitsearch.html',
	},
	{
		name: 'AWS Certified AI Practitioner',
		detail: 'Amazon Web Services',
		href: 'https://www.credly.com/badges/e54a145b-b424-40d2-b5f2-20d55241587c/public_url',
	},
	{
		name: 'AWS Certified Solutions Architect – Associate',
		detail: 'Amazon Web Services',
		href: 'https://www.credly.com/badges/762edb35-ead9-4d4d-8bd3-7aab453fce88/public_url',
	},
];
