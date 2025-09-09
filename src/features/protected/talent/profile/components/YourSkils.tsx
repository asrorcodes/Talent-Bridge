'use client'

import React from 'react'
import { FiSearch } from 'react-icons/fi'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'

const YourSkils = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='Your skills'
				description='This will help startups hone in on your strengths.'
			/>
			<div className='w-full space-y-3'>
				{/* Search Input */}
				<div className='relative'>
					<FiSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] text-2xl' />
					<Input
						type='text'
						placeholder='e.g. Python , React'
						className={'pl-12 pr-4 py-4 ' + inputClass}
					/>
				</div>

				{/* Experience Input */}
				<Input
					type='text'
					placeholder='1-2-years'
					className={'pr-4 py-4 ' + inputClass}
				/>
			</div>
		</div>
	)
}

export default YourSkils
