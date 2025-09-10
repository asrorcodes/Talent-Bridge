'use client'

import Link from 'next/link'
import Image from 'next/image'
import checkMark from '@/assets/icons/checkmark.svg'
import view from '@/assets/icons/view.svg'
import componyLogo from '@/assets/icons/apple-logo.png'
import { useState } from 'react'

const CompanyCard: React.FC = () => {
	const [currentPage, setCurrentPage] = useState(2) // active page
	const itemsPerPage = 10
	const totalItems = 138
	const totalPages = Math.ceil(totalItems / itemsPerPage)

	const companies = [
		{
			name: 'Apple Inc.',
			type: "LLC 'Apple'",
			location: 'Cupertino, California',
			description:
				'Apple Inc. is a world-renowned technology company headquartered in Cupertino, California. Founded in 1976, Apple has revolutionized the way people interact with technology through its innovative hardware products like the iPhone, iPad, MacBook.',
			followers: '1.5K',
		},
		{
			name: 'Google LLC',
			type: 'Alphabet Subsidiary',
			location: 'Mountain View, California',
			description:
				'Google LLC is an American multinational technology company focusing on search engine technology, online advertising, cloud computing, computer software, quantum computing, e-commerce, and artificial intelligence.',
			followers: '2.3K',
		},
		{
			name: 'Microsoft',
			type: 'Public Company',
			location: 'Redmond, Washington',
			description:
				'Microsoft Corporation is an American multinational technology corporation producing computer software, consumer electronics, personal computers, and related services.',
			followers: '1.8K',
		},
	]

	// pagination helper
	const handlePageChange = (page: number) => {
		if (page >= 1 && page <= totalPages) {
			setCurrentPage(page)
		}
	}

	return (
		<div className='bg-white p-6 rounded-xl shadow-sm border border-gray-100'>
			<h2 className='text-[#282F3D] font-bold text-2xl mb-6'>Top Companies</h2>

			<div className='space-y-5'>
				{companies.map((company, index) => (
					<div key={index} className='p-5 rounded-lg border border-gray-200'>
						<div className='flex items-start gap-4'>
							<Image
								src={componyLogo}
								alt='company logo'
								className='w-12 h-12 object-contain'
							/>

							<div className='flex-1'>
								<div>
									<h3 className='text-[#282F3D] font-semibold text-lg flex items-center gap-2'>
										{company.name}
									</h3>
									<p className='text-gray-500 text-sm flex items-center gap-2'>
										{company.type} • {company.location}{' '}
										<Image src={checkMark} alt='verified' className='w-4 h-4' />
									</p>
								</div>

								<div className='relative mt-3'>
									<p className='text-sm text-gray-700 line-clamp-3'>
										{company.description}
									</p>
									<div className='absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none' />
								</div>

								<div className='mt-4 flex items-center justify-between'>
									<Link
										href={`/talent/dashboard/company/${company.name
											.toLowerCase()
											.replace(/\s+/g, '-')}`}
									>
										<button className='px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg'>
											View Company
										</button>
									</Link>
									<div className='flex items-center gap-2 text-sm text-gray-500'>
										<Image src={view} alt='views' className='w-4 h-4' />
										<span>{company.followers}</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Pagination */}
			<div className='mt-8 flex items-center justify-between text-sm text-gray-600'>
				<span>
					{(currentPage - 1) * itemsPerPage + 1}-
					{Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}{' '}
					items
				</span>

				<div className='flex items-center gap-2'>
					<button
						onClick={() => handlePageChange(currentPage - 1)}
						disabled={currentPage === 1}
						className='px-3 py-1 border rounded-md disabled:opacity-50'
					>
						&lt;
					</button>

					{[1, currentPage, totalPages].map((page, idx) => (
						<button
							key={idx}
							onClick={() => handlePageChange(page)}
							className={`px-3 py-1 rounded-md ${
								currentPage === page
									? 'bg-green-600 text-white'
									: 'border border-gray-300'
							}`}
						>
							{page}
						</button>
					))}

					<span className='px-2'>...</span>

					<button
						onClick={() => handlePageChange(currentPage + 1)}
						disabled={currentPage === totalPages}
						className='px-3 py-1 border rounded-md disabled:opacity-50'
					>
						&gt;
					</button>
				</div>
			</div>
		</div>
	)
}

export default CompanyCard
