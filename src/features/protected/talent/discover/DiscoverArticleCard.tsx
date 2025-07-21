'use client'

import Image, { StaticImageData } from 'next/image'

export interface Article {
	id: number
	title: string
	category: string
	image?: StaticImageData
}

interface DiscoverArticleCardProps {
	title: string
	image?: StaticImageData
	category?: string
}

const DiscoverArticleCard: React.FC<DiscoverArticleCardProps> = ({
	title,
	image,
	category,
}) => {
	return (
		<div className='bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
			<div className='relative aspect-video bg-gray-100'>
				{image ? (
					<Image
						src={image}
						alt={title}
						fill
						className='object-cover'
						sizes='(max-width: 768px) 100vw, 33vw'
					/>
				) : (
					<div className='w-full h-full flex items-center justify-center text-gray-400 text-sm'>
						No image
					</div>
				)}
			</div>

			<div className='p-5'>
				{category && (
					<p className='text-xs text-gray-500 mb-2 uppercase'>{category}</p>
				)}

				<h3 className='text-gray-800 font-semibold text-base leading-snug mb-4 line-clamp-2'>
					{title}
				</h3>

				<button
					className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors'
					aria-label={`Read full article: ${title}`}
				>
					Read full article
				</button>
			</div>
		</div>
	)
}

export default DiscoverArticleCard
