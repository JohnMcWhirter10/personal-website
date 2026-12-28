'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { create } from '@/lib/actions';
import { ContactSchema, type ContactValues } from '@/lib/contact-schema';

// Both the portfolio and Simply Control support use this submission contract.
export function useContactForm() {
	const [formSubmitted, setFormSubmitted] = useState('');
	const [submitError, setSubmitError] = useState('');
	const form = useForm<ContactValues>({
		resolver: zodResolver(ContactSchema),
		defaultValues: { name: '', email: '', message: '' },
	});

	const onSubmit = form.handleSubmit(async values => {
		setSubmitError('');
		const data = new FormData();
		data.append('name', values.name);
		data.append('email', values.email);
		data.append('message', values.message);
		try {
			const result = await create(data);
			if (result.ok) setFormSubmitted(values.name);
			else setSubmitError(result.error);
		} catch {
			setSubmitError('The message could not be sent. Please try again later.');
		}
	});

	return { form, onSubmit, formSubmitted, submitError };
}
