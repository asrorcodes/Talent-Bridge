'use client'

import React, { useState } from 'react'
import DiscoverArticleCard from './DiscoverArticleCard'
import { FiSearch } from 'react-icons/fi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useArticles } from '../hooks/useArticles'
import Error from '@/components/common/Error'
import ArticlesSkeleton from './ArticlesSkeleton'

const DiscoverArticles: React.FC = () => {
	const [searchQuery, setSearchQuery] = useState('')
	const [selectedCategory, setSelectedCategory] = useState('all')

	const categories = [
		{ label: 'All', value: 'all' },
		{ label: 'Startups', value: 'STARTUPS' },
		{ label: 'Blog', value: 'BLOG' },
		{ label: 'Featured Lists', value: 'FEATURED_LISTS' },
	]

	const {
		data: articles,
		isLoading,
		isError,
		error,
	} = useArticles(selectedCategory !== 'all' ? selectedCategory : undefined)

	const filteredArticles = articles?.filter(article =>
		article.title.toLowerCase().includes(searchQuery.toLowerCase())
	)

	return (
		<div className='w-full'>
			{/* Top bar */}
			<div className='flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-6 my-10'>
				<ul className='flex flex-wrap gap-3'>
					{categories.map(cat => {
						const isSelected = selectedCategory === cat.value
						return (
							<li key={cat.value}>
								<Button
									variant={isSelected ? 'default' : 'secondary'}
									onClick={() => setSelectedCategory(cat.value)}
									className={
										isSelected
											? 'bg-green-500 h-8 hover:bg-green-600 text-white'
											: 'bg-gray-100 h-8 text-gray-700 hover:bg-gray-200'
									}
								>
									{cat.label}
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
						className='pl-11 pr-4 h-10 text-sm text-[#697696] border-[#E2E6F5] shadow-sm'
						aria-label='Search articles'
					/>
				</div>
			</div>

			{/* States */}
			{isLoading ? (
				<ArticlesSkeleton />
			) : isError ? (
				<Error message={(error as Error).message} />
			) : filteredArticles && filteredArticles.length > 0 ? (
				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
					{filteredArticles.map(article => (
						<DiscoverArticleCard
							key={article.id}
							id={article.id}
							title={article.title}
							image={article.imageUrl}
							category={article.type}
							createdAt={article.createdAt}
							viewCount={article.viewCount}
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
