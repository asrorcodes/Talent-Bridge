'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface ArticleCardProps {
	id: string | number
	imageUrl?: string
	title: string
}

const ArticleCard = ({ imageUrl = '', title, id }: ArticleCardProps) => {
	return (
		<div
			className='relative w-full h-[350px] rounded-xl overflow-hidden bg-black group'
			style={{
				backgroundImage: `url(${imageUrl})`,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
			}}
		>
			{/* Overlay */}
			<div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300' />

			{/* Content */}
			<div className='absolute inset-0 flex flex-col justify-between p-5'>
				<h2 className='text-white font-bold text-2xl leading-9 max-w-[85%] line-clamp-3'>
					{title}
				</h2>

				<Button
					asChild
					className='bg-[#07B012] hover:bg-green-600 text-white px-4 py-3 rounded-md text-base font-semibold w-max transition-colors duration-300'
				>
					<Link href={`/talent/discover/${id}`}>Read full article</Link>
				</Button>
			</div>
		</div>
	)
}

export default ArticleCard
