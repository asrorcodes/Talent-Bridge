'use client'

import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface DiscoverArticleCardProps {
	id: number
	title: string
	image?: string
	category?: string
	createdAt: string
	viewCount?: number
}

const formatDate = (dateStr: string) => {
	const date = new Date(dateStr)
	return date.toLocaleString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	})
}

const formatViews = (views?: number) => {
	if (!views) return '0 views'
	if (views >= 1000) return (views / 1000).toFixed(1) + 'k views'
	return views + ' views'
}

const DiscoverArticleCard: React.FC<DiscoverArticleCardProps> = ({
	id,
	title,
	image,
	category,
	createdAt,
	viewCount,
}) => {
	return (
		<Card className='rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow'>
			<div className='relative aspect-video bg-gray-100'>
				{image ? (
					<Image
						src={image}
						alt={title}
						fill
						className='object-cover'
						sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
					/>
				) : (
					<div className='w-full h-full flex items-center justify-center text-gray-400 text-sm'>
						No image
					</div>
				)}
			</div>

			<CardContent className='p-5 flex flex-col justify-between min-h-[150px] sm:min-h-[180px]'>
				<div className='text-xs text-gray-500 mb-2 flex justify-between'>
					<span>{formatDate(createdAt)}</span>
					<span>{formatViews(viewCount)}</span>
				</div>

				<h3 className='text-gray-800 font-semibold text-base leading-snug mb-4 line-clamp-2'>
					{title}
				</h3>

				<Button
					asChild
					className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors self-start'
				>
					<Link href={`/talent/discover/${id}`}>Read full article</Link>
				</Button>
			</CardContent>
		</Card>
	)
}

export default DiscoverArticleCard
