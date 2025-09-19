'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { HiArrowLongLeft } from 'react-icons/hi2'
import checkMark from '@/assets/icons/checkmark.svg'
import DiscoverArticleCard from '../DiscoverArticleCard'
import Error from '@/components/common/Error'
import Loading from '@/components/common/Loading'
import { useArticle } from '../../hooks/useArticles'

const DiscoverDetailsPage = () => {
	const params = useParams()
	const id = Number(params?.id)

	const { data, isLoading, isError, error } = useArticle(id)

	if (isLoading) return <Loading />
	if (isError || !data) {
		return <Error message={error?.message || 'Error loading article'} />
	}

	const { article, relatedArticles } = data

	return (
		<div className='w-full space-y-6'>
			{/*  Back Link */}
			<Card className='rounded-2xl shadow-sm border border-[#1C293D14]'>
				<CardContent className='p-4 sm:p-6'>
					<Link
						href='/talent/discover'
						className='flex items-center gap-3 text-lg sm:text-xl md:text-2xl font-bold text-[#282F3D] hover:text-blue-600 transition-colors'
					>
						<HiArrowLongLeft className='text-xl sm:text-2xl' />
						Back to Discover
					</Link>
				</CardContent>
			</Card>

			{/*  Main Article */}
			<Card className='rounded-2xl shadow-sm border border-[#1C293D14] overflow-hidden'>
				<div
					className='relative w-full h-64 sm:h-80 md:h-96 lg:h-[400px] group bg-center bg-cover'
					style={{ backgroundImage: `url(${article.imageUrl || ''})` }}
				>
					<div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300' />
					<div className='absolute inset-0 flex items-start p-4 sm:p-6 md:p-8'>
						<h1 className='text-white font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-snug max-w-full sm:max-w-[90%] md:max-w-[85%] line-clamp-3'>
							{article.title}
						</h1>
					</div>
				</div>

				<CardContent className='p-4 sm:p-6 md:p-8 space-y-6'>
					{/*  Company Info */}
					{article.company && (
						<div className='flex flex-col sm:flex-row items-start sm:items-center gap-4'>
							{article.company.logoUrl && (
								<Image
									src={article.company.logoUrl}
									alt={article.company.name}
									className='w-12 h-12 object-contain'
									width={48}
									height={48}
								/>
							)}
							<div className='flex-1'>
								<h2 className='flex items-center gap-2 font-semibold text-lg sm:text-xl md:text-2xl text-[#282F3D]'>
									{article.company.name}
								</h2>
								<p className='text-gray-500 text-sm flex items-center gap-2'>
									{article.company.location || 'Location unknown'}
									{article.company.isVerified && (
										<Image src={checkMark} alt='Verified' className='w-4 h-4' />
									)}
								</p>
							</div>
						</div>
					)}

					{/*  Article Body */}
					{article.content && (
						<div className='space-y-4'>
							<p
								className='text-gray-700 text-sm sm:text-base md:text-lg leading-6 md:leading-7 font-medium'
								dangerouslySetInnerHTML={{ __html: article.content }}
							/>
						</div>
					)}
				</CardContent>

				{/*  Related Articles */}
				{relatedArticles.length > 0 && (
					<div className='p-4 sm:p-6 md:p-8'>
						<h2 className='text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-4'>
							Related Articles
						</h2>
						<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
							{relatedArticles.map(rel => (
								<DiscoverArticleCard
									key={rel.id}
									id={rel.id}
									title={rel.title}
									image={rel.imageUrl}
									createdAt={rel.createdAt}
									viewCount={rel.viewCount}
								/>
							))}
						</div>
					</div>
				)}
			</Card>
		</div>
	)
}

export default DiscoverDetailsPage
