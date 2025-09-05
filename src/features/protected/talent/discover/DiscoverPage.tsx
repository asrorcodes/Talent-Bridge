'use client'

import { ArticleCard, DiscoverArticles, DiscoverStartUps } from '..'
import discoverImage1 from '@/assets/images/discover-article-card-image1.png'
import discoverImage2 from '@/assets/images/discover-article-card-image2.png'
import { Card, CardContent } from '@/components/ui/card'

const DiscoverPage = () => {
	return (
		<div className='w-full'>
			{/* Header */}
			<Card className='rounded-2xl shadow-profile-shadow'>
				<CardContent className='p-6'>
					<h2 className='text-xl md:text-2xl font-semibold text-gray-800'>
						Discover
					</h2>
				</CardContent>
			</Card>

			{/* Main Content */}
			<Card className='mt-6 rounded-xl shadow-sm'>
				<CardContent className='p-5 space-y-10'>
					{/* Featured Articles */}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<ArticleCard
							imageUrl={discoverImage1.src}
							title='Hiring Now: 5 Startups Merging the Tech and Sports Industries in 2023'
							link='/articles/startups-tech-sports'
						/>
						<ArticleCard
							imageUrl={discoverImage2.src}
							title='How AI Is Revolutionizing Frontend Development in 2025'
							link='/articles/ai-frontend-2025'
						/>
					</div>

					{/* Dynamic Articles */}
					<DiscoverArticles />

					{/* Startups Section */}
					<DiscoverStartUps />
				</CardContent>
			</Card>
		</div>
	)
}

export default DiscoverPage
