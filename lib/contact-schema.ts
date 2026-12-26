import { z } from 'zod';

export const CONTACT_NAME_MAX = 80;
export const CONTACT_MESSAGE_MAX = 4000;

export const ContactSchema = z.object({
	name: z.string().trim().min(1, 'Name is required').max(CONTACT_NAME_MAX, `Max ${CONTACT_NAME_MAX} characters`),
	email: z.string().trim().min(1, 'Email is required').email('Invalid email'),
	message: z
		.string()
		.trim()
		.min(1, 'Message is required')
		.max(CONTACT_MESSAGE_MAX, `Max ${CONTACT_MESSAGE_MAX} characters`),
});

export type ContactValues = z.infer<typeof ContactSchema>;
