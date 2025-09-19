'use client'

import { Card, CardContent } from '@/components/ui/card'
import ArticleCard from './ArticleCard'
import DiscoverArticles from './DiscoverArticles'
import { useArticles } from '../hooks/useArticles'
import { Skeleton } from '@/components/ui/skeleton'

const DiscoverPage = () => {
	const { data: articles, isLoading, isError } = useArticles()

	if (isError) {
		return (
			<div className='w-full p-6'>
				<Card className='rounded-xl shadow-sm'>
					<CardContent className='p-5 text-center text-red-500'>
						Error loading articles. Please try again later.
					</CardContent>
				</Card>
			</div>
		)
	}

	return (
		<div className='w-full space-y-6'>
			{/* Header */}
			<Card className='rounded-2xl shadow-profile-shadow'>
				<CardContent className='p-6'>
					<h2 className='text-xl md:text-2xl font-semibold text-gray-800'>
						Discover
					</h2>
				</CardContent>
			</Card>

			{/* Main Content */}
			<Card className='rounded-xl shadow-sm'>
				<CardContent className='p-5 space-y-10'>
					{/* Featured Articles */}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						{isLoading
							? Array.from({ length: 2 }).map((_, idx) => (
									<Skeleton key={idx} className='w-full h-[350px] rounded-xl' />
							  ))
							: articles
									?.slice(-2)
									.map(article => (
										<ArticleCard
											key={article.id}
											id={article.id.toString()}
											imageUrl={article.imageUrl || ''}
											title={article.title}
										/>
									))}
					</div>

					{/* Dynamic Articles */}
					<DiscoverArticles />
				</CardContent>
			</Card>
		</div>
	)
}

export default DiscoverPage
