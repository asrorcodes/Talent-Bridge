'use client'

import React from 'react'
import DiscoverStartUpCard from './DiscoverStartUpCard'
import discoverStartupIcon1 from '@/assets/icons/discover-startup-icon1.png'
import discoverStartupIcon2 from '@/assets/icons/discover-startup-icon2.png'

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
				<section key={section.title}>
					<div className='flex justify-between items-center mb-4'>
						<h3 className='text-xl font-semibold'>{section.title}</h3>
						<a
							href={section.link}
							className='text-sm text-blue-600 hover:underline'
						>
							View all {section.title} Startups
						</a>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
						{section.startups.map(({ id, ...startup }) => (
							<DiscoverStartUpCard key={id} {...startup} />
						))}
					</div>
				</section>
			))}
		</div>
	)
}

export default DiscoverStartUps
