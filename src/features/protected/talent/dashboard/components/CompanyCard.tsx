'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import checkMark from '@/assets/icons/checkmark.svg'
import view from '@/assets/icons/view.svg'
import defaultCompanyLogo from '@/assets/icons/apple-logo.png'
import { useCompanies } from '../hooks/useCompanies'
import { Company } from '../api/companiesApi'
import { Skeleton } from '@/components/ui/skeleton'

const CompanyCard: React.FC = () => {
	const [currentPage, setCurrentPage] = useState(0)
	const { data, isLoading, isError } = useCompanies(currentPage, 10)

	const totalPages = data?.totalPages ?? 0
	const totalItems = data?.totalElements ?? 0

	const handlePageChange = (page: number) => {
		if (page >= 0 && page < totalPages) {
			setCurrentPage(page)
		}
	}

	return (
		<div className='w-full bg-white sm:p-6 p-3 rounded-xl shadow-sm border border-gray-100'>
			<h2 className='text-[#282F3D] font-bold text-2xl mb-6'>Top Companies</h2>

			{isLoading && (
				<div className='p-5 rounded-lg border border-gray-200'>
					<div className='flex items-start gap-4'>
						<Skeleton className='w-20 h-20 rounded-md' />
						<div className='flex-1 space-y-2'>
							<Skeleton className='w-1/2 h-6' />
							<Skeleton className='w-1/3 h-4' />
							<Skeleton className='w-full h-12 mt-2' />
							<div className='flex justify-between mt-4'>
								<Skeleton className='w-24 h-8 rounded-lg' />
								<Skeleton className='w-12 h-6' />
							</div>
						</div>
					</div>
				</div>
			)}
			{isError && (
				<div className='p-5 rounded-lg border border-red-300 bg-red-50 text-red-700 text-center'>
					Failed to load company data
				</div>
			)}

			<div className='space-y-5'>
				{data?.content.map((company: Company) => {
					const logoSrc =
						typeof company.logoUrl === 'string' && company.logoUrl.trim() !== ''
							? company.logoUrl
							: defaultCompanyLogo

					return (
						<div
							key={company.id}
							className='p-5 rounded-lg border border-gray-200'
						>
							<div className='flex sm:flex-row flex-col items-start gap-4'>
								<Image
									src={logoSrc}
									alt='logo'
									width={80}
									height={80}
									className='object-cover rounded-md w-10 h-10'
								/>

								<div className='flex-1'>
									<div>
										<h3 className='text-[#282F3D] font-semibold text-lg flex items-center gap-2'>
											{company.name}
											{company.isVerified && (
												<Image
													src={checkMark}
													alt='verified'
													width={16}
													height={16}
												/>
											)}
										</h3>
										<p className='text-gray-500 text-sm'>
											{company.industry || 'N/A'} • {company.location || 'N/A'}
										</p>
									</div>

									<div className='relative mt-3'>
										<p className='text-sm text-gray-700 line-clamp-3'>
											{company.description || 'No description available'}
										</p>
										<div className='absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none' />
									</div>

									<div className='mt-4 flex items-center justify-between'>
										<Link href={`/talent/dashboard/company/${company.id}`}>
											<button className='px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition'>
												View Company
											</button>
										</Link>

										<div className='flex items-center gap-2 text-sm text-gray-500'>
											<Image src={view} alt='views' width={16} height={16} />
											<span>{company.viewCount ?? 0}</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					)
				})}
			</div>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className='mt-8 flex items-center justify-between text-sm text-gray-600'>
					<span>
						{totalItems === 0
							? 'No items'
							: `${currentPage * 10 + 1}-${Math.min(
									(currentPage + 1) * 10,
									totalItems
							  )} of ${totalItems} items`}
					</span>

					<div className='flex items-center gap-2'>
						<button
							onClick={() => handlePageChange(currentPage - 1)}
							disabled={currentPage === 0}
							className='px-3 py-1 border rounded-md disabled:opacity-50'
						>
							&lt;
						</button>

						{Array.from({ length: totalPages }, (_, i) => (
							<button
								key={i}
								onClick={() => handlePageChange(i)}
								className={`px-3 py-1 rounded-md ${
									currentPage === i
										? 'bg-green-600 text-white'
										: 'border border-gray-300'
								}`}
							>
								{i + 1}
							</button>
						))}

						<button
							onClick={() => handlePageChange(currentPage + 1)}
							disabled={currentPage + 1 === totalPages}
							className='px-3 py-1 border rounded-md disabled:opacity-50'
						>
							&gt;
						</button>
					</div>
				</div>
			)}
		</div>
	)
}

export default CompanyCard
