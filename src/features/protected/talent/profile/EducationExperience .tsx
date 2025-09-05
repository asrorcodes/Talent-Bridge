'use client'

import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { FiSearch } from 'react-icons/fi'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const EducationExperience = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='Your education experience'
				description='What other qualifications have you earned?'
			/>
			<div className='w-full flex flex-col gap-6 bg-[#F4F6FC] p-6 rounded-[20px]'>
				<div className='relative w-full'>
					<FiSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] text-2xl' />
					<Input
						type='text'
						placeholder='College / University'
						className={'pl-12 pr-4 py-4 ' + inputClass}
					/>
				</div>

				<Input
					type='text'
					placeholder='Graduation (e.g. 2024)'
					className={inputClass}
				/>
				<Input
					type='text'
					placeholder='Degree type (e.g. Bachelor)'
					className={inputClass}
				/>
				<Input
					type='text'
					placeholder='Major / Field of study'
					className={inputClass}
				/>

				<p className='text-[#07B012] text-sm font-medium cursor-pointer'>
					+ Add major
				</p>

				<div className='flex gap-4'>
					<Input
						type='text'
						placeholder='GPA (e.g. 3.8)'
						className={`w-1/2 ${inputClass}`}
					/>
					<Input
						type='text'
						placeholder='Max (e.g. 4.0)'
						className={`w-1/2 ${inputClass}`}
					/>
				</div>

				<div className='flex justify-end gap-4'>
					<Button
						variant='outline'
						className='px-4 py-2 rounded-lg border border-[#E2E6F5] text-[#697696] hover:text-gray-800'
					>
						Cancel
					</Button>
					<Button className='px-4 py-2 rounded-lg bg-[#07B012] text-white font-semibold hover:bg-[#06960F]'>
						Save
					</Button>
				</div>

				<p className='text-[#07B012] text-sm font-medium cursor-pointer'>
					+ Add education
				</p>
			</div>
		</div>
	)
}

export default EducationExperience
