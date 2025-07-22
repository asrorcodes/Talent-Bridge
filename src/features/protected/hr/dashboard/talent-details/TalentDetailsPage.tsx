'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import { IoHome } from 'react-icons/io5'
import { MdKeyboardArrowRight } from 'react-icons/md'

const TalentDetailsPage = () => {
	const { id } = useParams()

	return (
		<div className='p-5 space-y-5'>
			{/* Breadcrumb */}
			<nav className='flex items-center gap-2 text-sm text-[#475467]'>
				<IoHome className='w-5 h-5 text-[#99A7C4]' />
				<BreadcrumbArrow />
				<span className='font-medium'>Frontend Developer</span>
				<BreadcrumbArrow />
				<span className='font-semibold text-[#07B012]'>Azuka Sean E.</span>
			</nav>

			{/* Talent Details Section */}
			<section className='w-full bg-white rounded-2xl p-5 shadow border border-[#E2E6F5]'>
				{/* You can replace this with actual content later */}
				<p className='text-gray-500'>Talent ID: {id}</p>
			</section>
		</div>
	)
}

const BreadcrumbArrow = () => (
	<MdKeyboardArrowRight className='w-4 h-4 text-[#D0D5DD]' />
)

export default TalentDetailsPage
