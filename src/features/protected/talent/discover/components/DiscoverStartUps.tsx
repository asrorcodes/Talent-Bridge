'use client'

import React from 'react'
import DiscoverStartUpCard from './DiscoverStartUpCard'
import discoverStartupIcon1 from '@/assets/icons/discover-startup-icon1.png'
import discoverStartupIcon2 from '@/assets/icons/discover-startup-icon2.png'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Startup = {
	id: number
	image: any
	title: string
	description: string
	category: string
	location: string
}

const startupSections: { title: string; link: string; startups: Startup[] }[] =
	[
		{
			title: 'Real Estate',
			link: '#',
			startups: [
				{
					id: 1,
					image: discoverStartupIcon1,
					title: 'Home Light',
					description:
						'Our vision is a world where every real estate transaction is simple, certain and...',
					category: 'Real Estate',
					location: 'San Francisco, Scottsdale',
				},
				{
					id: 2,
					image: discoverStartupIcon1,
					title: 'HomeWard',
					description:
						'Our vision is a world where every real estate transaction is simple, certain and...',
					category: 'Real Estate',
					location: 'San Francisco, Scottsdale',
				},
				{
					id: 3,
					image: discoverStartupIcon1,
					title: 'Another Real Estate',
					description:
						'Our vision is a world where every real estate transaction is simple, certain and...',
					category: 'Real Estate',
					location: 'San Francisco, Scottsdale',
				},
			],
		},
		{
			title: 'SaaS',
			link: '#',
			startups: [
				{
					id: 1,
					image: discoverStartupIcon2,
					title: 'HomeWard',
					description:
						'Our vision is a world where every real estate transaction is simple, certain and...',
					category: 'SaaS',
					location: 'San Francisco, Scottsdale',
				},
				{
					id: 2,
					image: discoverStartupIcon2,
					title: 'SaaS Builder',
					description:
						'Our vision is a world where every real estate transaction is simple, certain and...',
					category: 'SaaS',
					location: 'San Francisco, Scottsdale',
				},
				{
					id: 3,
					image: discoverStartupIcon2,
					title: 'PlatformX',
					description:
						'Our vision is a world where every real estate transaction is simple, certain and...',
					category: 'SaaS',
					location: 'San Francisco, Scottsdale',
				},
			],
		},
	]

const DiscoverStartUps: React.FC = () => {
	return (
		<div className='px-4 py-8 space-y-12'>
			<h2 className='text-3xl font-bold'>Find Startups</h2>

			{startupSections.map(section => (
				<Card key={section.title} className='border-none shadow-none'>
					<CardHeader className='flex flex-row items-center justify-between mb-4 p-0'>
						<CardTitle className='text-xl font-semibold'>
							{section.title}
						</CardTitle>
						<Button
							variant='link'
							className='text-sm text-blue-600 p-0 h-auto font-normal'
							asChild
						>
							<a href={section.link}>View all {section.title} Startups</a>
						</Button>
					</CardHeader>

					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
						{section.startups.map(({ id, ...startup }) => (
							<DiscoverStartUpCard key={id} {...startup} />
						))}
					</div>
				</Card>
			))}
		</div>
	)
}

export default DiscoverStartUps
