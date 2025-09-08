'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import componyLogo from '@/assets/icons/apple-logo.png'
import checkMark from '@/assets/icons/checkmark.svg'
import { Separator } from '@/components/ui/separator'

const CompanyInfoDetailsPage = () => {
	return (
		<div className='w-full p-6 space-y-6'>
			{/* Company Header */}
			<Card className='rounded-2xl shadow-sm'>
				<CardHeader className='flex flex-col'>
					<Image
						src={componyLogo}
						alt='company logo'
						width={80}
						height={80}
						className='rounded-xl'
					/>
					<div className='flex items-start gap-4'>
						<div className='flex-1'>
							<CardTitle className='text-[24px] leading-[32px] font-bold text-[#282F3D] flex items-center gap-2'>
								Apple Inc. 🍏
							</CardTitle>
							<p className='text-sm text-[#697696] flex items-center gap-2 mt-1'>
								LLC "Apple" • Cupertino, California
								<Image src={checkMark} alt='verified' width={16} height={16} />
							</p>
							<p className='text-base font-medium text-[#697696] mt-4'>
								Google is a global technology leader focused on improving the
								ways people connect with information.
							</p>
						</div>
					</div>
				</CardHeader>

				<CardContent className='p-6 space-y-8'>
					{/* About Us */}
					<section>
						<h2 className='text-lg font-semibold'>About Us</h2>
						<p className='text-sm text-muted-foreground mt-2 leading-relaxed'>
							Talent bridge is an AI-powered recruitment and talent intelligence
							platform built to revolutionize how companies discover, evaluate,
							and hire top talent across the globe. Our end-to-end hiring
							infrastructure combines artificial intelligence, predictive
							analytics, and human insight to make recruitment smarter, faster,
							and more inclusive. From early-stage startups to global
							enterprises, Talent bridge provides the tools needed to scale
							hiring operations with speed, precision, and fairness. We’re not
							just automating recruitment — we’re redefining it.
						</p>
					</section>

					{/* What We Offer */}
					<section>
						<h2 className='text-lg font-semibold'>What We Offer</h2>
						<ul className='mt-3 space-y-2 text-sm text-muted-foreground list-disc pl-5'>
							<li>
								<span className='font-medium'>
									AI-based Candidate Matching:
								</span>{' '}
								Intelligent algorithms that match talent to roles based on
								skills, experience, and cultural fit.
							</li>
							<li>
								<span className='font-medium'>
									Automated Screening & Ranking:
								</span>{' '}
								Save hours with smart filters, resume parsing, and interview
								scheduling.
							</li>
							<li>
								<span className='font-medium'>Diversity-Driven Insights:</span>{' '}
								Tools to reduce hiring bias and improve inclusivity through
								anonymized evaluation.
							</li>
							<li>
								<span className='font-medium'>
									Collaborative Hiring Platform:
								</span>{' '}
								Involve teams, track decisions, and streamline feedback in one
								intuitive workspace.
							</li>
							<li>
								<span className='font-medium'>
									Remote & Global Talent Marketplace:
								</span>{' '}
								Access a curated network of tech and creative professionals
								across emerging markets.
							</li>
						</ul>
					</section>
				</CardContent>
			</Card>
		</div>
	)
}

export default CompanyInfoDetailsPage
