'use client';
import { useRef } from 'react';
import { GithubIcon, InstagramIcon, LinkedinIcon, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ContactForm } from '@/components/contact-form';
import { motion, useInView } from 'framer-motion';
import { SectionContentProps } from '@/lib/types';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const Connect = ({ content }: SectionContentProps) => {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.2 });

	const socialLinks = [
		{
			href: 'https://www.linkedin.com/in/johnbreamcwhirter/',
			icon: LinkedinIcon,
			label: 'LinkedIn',
			color: 'bg-[#0077B5] hover:bg-[#0077B5]/80',
		},
		{
			href: 'https://www.instagram.com/itsjohnbrea/',
			icon: InstagramIcon,
			label: 'Instagram',
			color: 'bg-linear-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-90',
		},
		{
			href: 'https://github.com/JohnMcWhirter10',
			icon: GithubIcon,
			label: 'GitHub',
			color: 'bg-[#333] hover:bg-[#333]/80',
		},
	];

	return (
		<div ref={ref} className='w-full'>
			<div className='flex flex-col md:flex-row gap-6'>
				<motion.div
					className='md:w-1/2 w-full'
					initial={{ opacity: 0, y: 20 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.4, delay: 0.1 }}
				>
					<Card className='h-full border-2 border-primary shadow-md p-8 md:p-10'>
						<CardHeader className='pb-2 px-0 pt-0'>
							<CardTitle className='text-2xl md:text-3xl font-heading'>Get In Touch</CardTitle>
						</CardHeader>
						<CardContent className='px-0 pb-0'>
							<ContactForm />
						</CardContent>
					</Card>
				</motion.div>

				<motion.div
					className='md:w-1/2 w-full'
					initial={{ opacity: 0, y: 20 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.4, delay: 0.2 }}
				>
					<Card className='h-full border-2 border-primary shadow-md p-8 md:p-10'>
						<CardHeader className='pb-2 px-0 pt-0'>
							<CardTitle className='text-2xl md:text-3xl font-heading'>Connect With Me</CardTitle>
						</CardHeader>
						<CardContent className='px-0 pb-0'>
							<div className='space-y-4'>
								<div>
									<h3 className='font-medium mb-2 text-base md:text-lg'>Social Media</h3>
									<TooltipProvider delayDuration={0}>
										<div className='flex gap-3'>
											{socialLinks.map(({ href, icon: Icon, label, color }, idx) => (
												<Tooltip key={idx}>
													<TooltipTrigger asChild>
														<Button
															asChild
															variant='outline'
															size='icon'
															className='rounded-lg p-0'
														>
															<Link
																href={href}
																target='_blank'
																rel='noopener noreferrer'
																className={`size-12 flex items-center justify-center rounded-lg text-white ${color}`}
															>
																<Icon size={18} />
															</Link>
														</Button>
													</TooltipTrigger>
													<TooltipContent>
														<p>{label}</p>
													</TooltipContent>
												</Tooltip>
											))}
										</div>
									</TooltipProvider>
								</div>

								<div className='flex items-center'>
									<MapPin size={18} className='mr-2 text-muted-foreground' />
									<p className='text-muted-foreground text-base md:text-lg'>Malvern, PA</p>
								</div>

								<p className='text-base md:text-lg text-muted-foreground pt-2'>{content}</p>
							</div>
						</CardContent>
					</Card>
				</motion.div>
			</div>
		</div>
	);
};

export default Connect;
