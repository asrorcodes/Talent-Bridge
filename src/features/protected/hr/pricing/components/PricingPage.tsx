'use client'

import React from 'react'
import PricingCards from './PricingCards'
import PlanCards from './PlanCards'

export const PricingPage: React.FC = () => {
	const plans = [
		{
			id: 'pro',
			name: 'Professional',
			price: '$19',
			desc: '/month per user, billing annually',
			altPrice: 'or 16.99 USD with monthly invoices',
			popular: true,
			features: [
				{ title: 'Conferences', description: 'duration up to 40 minutes' },
				{ title: '100 people present', description: 'to the conference' },
				{ title: 'Collective chat', description: null },
				{ title: 'Clips Base', description: 'Five two-minute videos' },
				{ title: 'Mail and calendar', description: 'Client' },
				{ title: 'Docs Base', description: 'Sharing up to 10 documents' },
				{ title: 'Tasks Base', description: 'Manual input' },
				{ title: 'Notes', description: null },
				{ title: 'Basic', description: 'Manual input' },
			],
		},
		{
			id: 'free',
			name: 'Free',
			price: '$0',
			desc: '/month per user, billing annually',
			current: true,
			features: [
				{ title: 'Conferences', description: 'duration up to 40 minutes' },
				{ title: '100 people present', description: 'to the conference' },
				{ title: 'Collective chat', description: null },
				{ title: 'Clips Base', description: 'Five two-minute videos' },
				{ title: 'Mail and calendar', description: 'Client' },
				{ title: 'Docs Base', description: 'Sharing up to 10 documents' },
				{ title: 'Tasks Base', description: 'Manual input' },
				{ title: 'Notes', description: null },
				{ title: 'Basic', description: 'Manual input' },
			],
		},
		{
			id: 'business',
			name: 'Business',
			price: '$30',
			desc: '/month per user, billing annually',
			altPrice: 'or 21.99 USD with monthly invoices',
			ctaPrimary: 'Start trial',
			features: [
				{ title: 'Conferences', description: 'duration up to 40 minutes' },
				{ title: '100 people present', description: 'to the conference' },
				{ title: 'Collective chat', description: null },
				{ title: 'Clips Base', description: 'Five two-minute videos' },
				{ title: 'Mail and calendar', description: 'Client' },
				{ title: 'Docs Base', description: 'Sharing up to 10 documents' },
				{ title: 'Tasks Base', description: 'Manual input' },
				{ title: 'Notes', description: null },
				{ title: 'Basic', description: 'Manual input' },
			],
		},
	]

	const pricingData = [
		{
			id: 'companion-1',
			title: 'Custom AI Companion',
			subtitle: 'Boost your Talent Bridge capabilities',
			description:
				'Increase productivity with an AI-based note-taking tool. Record, organize, and share conference minutes at any time and in any place.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-2',
			title: 'Custom AI Companion',
			subtitle: 'Automated meeting minutes',
			description:
				'Capture key decisions, action items and highlights automatically so your team can move faster.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-3',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-4',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-5',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-6',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-7',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-8',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
		{
			id: 'companion-9',
			title: 'Custom AI Companion',
			subtitle: 'Shareable summaries',
			description:
				'Generate concise, shareable summaries and searchable transcripts for all your meetings.',
			ctaPrimary: 'Buy now',
			ctaSecondary: 'More details',
		},
	]

	return (
		<div className='w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14] flex flex-col gap-10'>
			{/* Title */}
			<h2 className='text-slate-800 text-xl md:text-2xl font-bold leading-7'>
				Pricing
			</h2>

			{/* Tariff Plans */}
			<PlanCards plans={plans} />

			{/* AI Companion Cards */}
			<PricingCards cards={pricingData} />
		</div>
	)
}

export default PricingPage
