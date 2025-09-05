'use client'

import Image, { StaticImageData } from 'next/image'
import React from 'react'
import { Card, CardContent } from '@/components/ui/card'

type DiscoverStartUpCardProps = {
	image: StaticImageData
	title: string
	description: string
	category: string
	location: string
}

const DiscoverStartUpCard: React.FC<DiscoverStartUpCardProps> = ({
	image,
	title,
	description,
	category,
	location,
}) => {
	return (
		<Card className='bg-white rounded-xl w-full shadow-md transition hover:shadow-lg'>
			<CardContent className='p-5'>
				{/* Image */}
				<div className='w-[70px] h-[70px] rounded-lg overflow-hidden'>
					<Image
						src={image}
						alt={title}
						width={70}
						height={70}
						className='object-cover'
					/>
				</div>

				{/* Title */}
				<h3 className='text-lg font-semibold text-gray-800 mt-4 line-clamp-1'>
					{title}
				</h3>

				{/* Description */}
				<p className='text-sm text-gray-600 mt-2 line-clamp-2'>{description}</p>

				{/* Meta info */}
				<div className='mt-4 text-sm text-gray-500'>
					<span className='capitalize'>{category}</span> ·{' '}
					<span>{location}</span>
				</div>
			</CardContent>
		</Card>
	)
}

export default DiscoverStartUpCard
