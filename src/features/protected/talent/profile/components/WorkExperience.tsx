'use client'

import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { FiSearch } from 'react-icons/fi'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

const WorkExperience = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='Your work experience'
				description='What other positions have you held?'
			/>

			<div className='w-full flex flex-col gap-6 bg-[#F4F6FC] p-6 rounded-[20px]'>
				{/* Search Field */}
				<div className='relative w-full'>
					<FiSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] text-2xl' />
					<Input
						type='text'
						placeholder='Type to search'
						className={'pl-12 pr-4 py-4 ' + inputClass}
					/>
				</div>

				<Input type='text' placeholder='Title' className={inputClass} />
				<Input type='text' placeholder='Start date' className={inputClass} />

				<div className='flex flex-col items-start gap-3'>
					<Input type='text' placeholder='End date' className={inputClass} />
					<label
						htmlFor='currentWork'
						className='flex items-center gap-2 text-[#697696] cursor-pointer'
					>
						<Checkbox
							id='currentWork'
							className='border-[#E2E6F5] data-[state=checked]:bg-[#07B012]'
						/>
						I currently work here
					</label>
				</div>

				<Textarea
					placeholder='Enter description'
					className='w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none'
				/>

				{/* Select Dropdown */}
				<Select>
					<SelectTrigger className={inputClass}>
						<SelectValue placeholder='This position is a...' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='full-time'>Full-time</SelectItem>
						<SelectItem value='part-time'>Part-time</SelectItem>
						<SelectItem value='freelance'>Freelance</SelectItem>
						<SelectItem value='internship'>Internship</SelectItem>
					</SelectContent>
				</Select>

				{/* Buttons */}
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

				{/* Add More */}
				<p className='text-[#07B012] text-sm font-medium cursor-pointer'>
					+ Add work experience
				</p>
			</div>
		</div>
	)
}

export default WorkExperience
