'use client'

import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

const MoreDetails = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='More Details'
				description='Explore additional information about Akbarali.'
			/>
			<div className='w-full flex flex-col gap-4'>
				<div className='flex gap-4'>
					{/* Language */}
					<Select defaultValue=''>
						<SelectTrigger className={`w-1/2 ${inputClass}`}>
							<SelectValue placeholder='Select Language' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='english'>English</SelectItem>
							<SelectItem value='russian'>Russian</SelectItem>
							<SelectItem value='uzbek'>Uzbek</SelectItem>
						</SelectContent>
					</Select>

					{/* Level */}
					<Select defaultValue=''>
						<SelectTrigger className={`w-1/2 ${inputClass}`}>
							<SelectValue placeholder='Select Level' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='beginner'>Beginner</SelectItem>
							<SelectItem value='intermediate'>Intermediate</SelectItem>
							<SelectItem value='advanced'>Advanced</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<p className='text-[#07B012] text-sm font-medium cursor-pointer'>
					+ Add language
				</p>
			</div>
		</div>
	)
}

export default MoreDetails
