'use client';

import { useState } from 'react';
import { MailIcon, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { create } from '@/lib/actions';
import {
	CONTACT_MESSAGE_MAX,
	CONTACT_NAME_MAX,
	ContactSchema,
	type ContactValues,
} from '@/lib/contact-schema';
import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function ContactForm() {
	const [formSubmitted, setFormSubmitted] = useState('');
	const [submitError, setSubmitError] = useState('');
	const form = useForm({
		resolver: zodResolver(ContactSchema),
		defaultValues: { name: '', email: '', message: '' },
	});

	const onSubmit = async (values: ContactValues) => {
		setSubmitError('');
		const formData = new FormData();
		formData.append('name', values.name);
		formData.append('email', values.email);
		formData.append('message', values.message);
		const result = await create(formData);
		if (!result.ok) {
			setSubmitError(result.error);
			return;
		}
		setFormSubmitted(values.name);
	};

	if (formSubmitted) {
		return (
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				className='flex flex-col items-center text-center py-6'
			>
				<MailIcon className='h-8 w-8 text-green-600 mb-2' />
				<h3 className='text-lg font-medium'>Message Sent!</h3>
				<p className='text-muted-foreground'>Thanks, {formSubmitted}! I&apos;ll be in touch soon.</p>
			</motion.div>
		);
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)} className='space-y-3'>
				{(['name', 'email', 'message'] as const).map((fieldName) => (
					<FormField
						key={fieldName}
						control={form.control}
						name={fieldName}
						render={({ field }) => (
							<FormItem>
								<FormLabel className='text-base'>
									{fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}
								</FormLabel>
								<FormControl>
									{fieldName === 'message' ? (
										<Textarea
											{...field}
											rows={6}
											placeholder='Your Message'
											maxLength={CONTACT_MESSAGE_MAX}
											className='resize-y text-base md:text-lg'
										/>
									) : (
										<Input
											{...field}
											placeholder={`Your ${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}`}
											maxLength={fieldName === 'name' ? CONTACT_NAME_MAX : undefined}
											className='text-base md:text-lg'
										/>
									)}
								</FormControl>
								<FormMessage className='text-right text-xs text-red-500' />
							</FormItem>
						)}
					/>
				))}
				{submitError ? <p className='text-sm text-red-500'>{submitError}</p> : null}
				<Button type='submit' className='w-full text-base py-6 flex items-center gap-2' disabled={form.formState.isSubmitting}>
					Send Message <Send size={16} />
				</Button>
			</form>
		</Form>
	);
}
