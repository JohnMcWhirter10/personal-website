'use server';

import { neon } from '@neondatabase/serverless';
import { headers } from 'next/headers';
import { ContactSchema } from '@/lib/contact-schema';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
	const now = Date.now();
	const recent = (hits.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);
	if (recent.length >= MAX_REQUESTS) {
		hits.set(ip, recent);
		return true;
	}
	recent.push(now);
	hits.set(ip, recent);
	return false;
}

export async function create(formData: FormData): Promise<{ ok: true } | { ok: false; error: string }> {
	const databaseUrl = process.env.DATABASE_URL;
	if (!databaseUrl) {
		return { ok: false, error: 'The contact form is unavailable right now. Please try again later.' };
	}

	const headerStore = await headers();
	const ip =
		headerStore.get('x-forwarded-for')?.split(',')[0]?.trim() ||
		headerStore.get('x-real-ip') ||
		'unknown';

	if (isRateLimited(ip)) {
		return { ok: false, error: 'Too many messages were sent from this network. Please try again later.' };
	}

	const parsed = ContactSchema.safeParse({
		name: formData.get('name'),
		email: formData.get('email'),
		message: formData.get('message'),
	});

	if (!parsed.success) {
		return { ok: false, error: 'Please check the form fields and try again.' };
	}

	const sql = neon(databaseUrl);

	try {
		await sql('INSERT INTO form_submissions (name, email, message) VALUES ($1, $2, $3)', [
			parsed.data.name,
			parsed.data.email,
			parsed.data.message,
		]);
		return { ok: true };
	} catch (error) {
		console.error('Error inserting form data:', error);
		return { ok: false, error: 'The message could not be sent. Please try again later.' };
	}
}
