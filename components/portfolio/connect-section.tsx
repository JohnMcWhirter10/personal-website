import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Send } from 'lucide-react';
import { Alert, AlertDescription, Button, Form, Input, Label, Textarea } from 'mondrian-ui';
import { useContactForm } from '@/hooks/use-contact-form';
import { CONTACT_MESSAGE_MAX, CONTACT_NAME_MAX } from '@/lib/contact-schema';
import { rise } from '@/lib/motion';
import { profile } from '@/lib/profile';
import type { SectionContentProps } from '@/lib/types';

function ContactForm() {
	const { form, onSubmit, formSubmitted, submitError } = useContactForm();
	const { errors, isSubmitting } = form.formState;

	if (formSubmitted) {
		return (
			<motion.div variants={rise} initial='hidden' animate='visible'>
				<Alert theme='green' label='Message sent'>
					<AlertDescription>Thanks, {formSubmitted}! I&apos;ll be in touch soon.</AlertDescription>
				</Alert>
			</motion.div>
		);
	}

	return (
		<Form onSubmit={onSubmit} noValidate aria-label='Contact'>
			{(['name', 'email', 'message'] as const).map(field => {
				const id = `contact-${field}`;
				const error = errors[field]?.message;
				const control = {
					...form.register(field),
					id,
					required: true,
					'aria-invalid': !!error,
					'aria-describedby': error ? `${id}-error` : undefined,
				};
				return (
					<div key={field} className='grid gap-2'>
						<Label htmlFor={id}>{field[0].toUpperCase() + field.slice(1)}</Label>
						{field === 'message' ? (
							<Textarea {...control} rows={6} maxLength={CONTACT_MESSAGE_MAX} />
						) : (
							<Input {...control} autoComplete={field} type={field === 'email' ? 'email' : 'text'}
								maxLength={field === 'name' ? CONTACT_NAME_MAX : undefined} />
						)}
						{error && <p id={`${id}-error`} role='alert' className='text-sm font-bold'>{error}</p>}
					</div>
				);
			})}
			{submitError && <Alert theme='red'><AlertDescription>{submitError}</AlertDescription></Alert>}
			<Button type='submit' disabled={isSubmitting}>
				{isSubmitting ? 'Sending…' : 'Send message'} <Send size={16} className='ml-3' aria-hidden />
			</Button>
		</Form>
	);
}

export default function Connect({ content }: SectionContentProps) {
	return (
		<>
			<div className='grid gap-10 md:grid-cols-[2fr_3fr]'>
				<div>
					<p className='max-w-sm text-2xl font-bold leading-tight tracking-tight'>{content}</p>
					<div className='mt-8 flex flex-col items-start'>
						{profile.socials.map(({ href, label }) => (
							<a href={href} key={label} target='_blank' rel='noopener noreferrer'
								className='inline-flex items-center gap-2 py-3 font-bold hover:underline'>
								{label}<ArrowUpRight size={18} aria-hidden />
							</a>
						))}
					</div>
				</div>
				<div className='min-w-0'><ContactForm /></div>
			</div>
			<footer className='mt-16 flex flex-wrap items-center justify-between gap-3 border-t-2 pt-6 text-sm'>
				<span>© {new Date().getFullYear()} {profile.name}</span>
				<a href='#about' className='inline-flex items-center gap-2 py-3 font-bold hover:underline'>
					Back to top <ArrowUp size={16} aria-hidden />
				</a>
			</footer>
		</>
	);
}
