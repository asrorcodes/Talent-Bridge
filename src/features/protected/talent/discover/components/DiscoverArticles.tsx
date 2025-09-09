'use client'

import React, { useState } from 'react'
import DiscoverArticleCard, { Article } from './DiscoverArticleCard'
import { FiSearch } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import image1 from '@/assets/images/discover-article-card-image1.png'

const DiscoverArticles: React.FC = () => {
	const allArticles: Article[] = [
		{
			id: 1,
			title:
				'Hiring Now: 5 Startups Merging the Tech and Sports Industries in 2023',
			category: 'startups',
			image: image1,
		},
		{
			id: 2,
			title: 'The Future of AI in Content Creation: What Bloggers Need to Know',
			category: 'blog',
			image: image1,
		},
		{
			id: 3,
			title: 'Top 10 Productivity Tools for Remote Teams in 2024',
			category: 'featured-lists',
			image: image1,
		},
	]

	const [searchQuery, setSearchQuery] = useState('')
	const [selectedCategory, setSelectedCategory] = useState('all')

	const categories = ['All', 'Startups', 'Blog', 'Featured Lists']

	const filteredArticles = allArticles.filter(({ category, title }) => {
		const categoryMatch =
			selectedCategory.toLowerCase() === 'all' ||
			category.toLowerCase() === selectedCategory.toLowerCase()

		const searchMatch = title.toLowerCase().includes(searchQuery.toLowerCase())

		return categoryMatch && searchMatch
	})

	return (
		<div className='w-full'>
			{/* Top bar */}
			<div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4 my-10'>
				{/* Category buttons */}
				<ul className='flex flex-wrap gap-3'>
					{categories.map(cat => {
						const isSelected =
							selectedCategory.toLowerCase() === cat.toLowerCase()
						return (
							<li key={cat}>
								<Button
									variant={isSelected ? 'default' : 'secondary'}
									onClick={() => setSelectedCategory(cat)}
									className={
										isSelected
											? 'bg-green-500 h-8 hover:bg-green-600 text-white'
											: 'bg-gray-100 h-8 text-gray-700 hover:bg-gray-200'
									}
								>
									{cat}
								</Button>
							</li>
						)
					})}
				</ul>

				{/* Search input */}
				<div className='relative w-full max-w-md'>
					<FiSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-[#99A7C4] text-xl pointer-events-none' />
					<Input
						type='text'
						value={searchQuery}
						onChange={e => setSearchQuery(e.target.value)}
						placeholder='Search articles...'
						className='pl-11 pr-4 h-9 text-sm text-[#697696] border-[#E2E6F5] shadow-sm '
						aria-label='Search articles'
					/>
				</div>
			</div>

			{/* Cards */}
			{filteredArticles.length > 0 ? (
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
					{filteredArticles.map(({ id, title, image, category }) => (
						<DiscoverArticleCard
							key={id}
							title={title}
							image={image}
							category={category}
						/>
					))}
				</div>
			) : (
				<p className='text-center text-gray-500 py-10'>No articles found.</p>
			)}
		</div>
	)
}

export default DiscoverArticles
