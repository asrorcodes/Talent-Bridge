import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { FiSearch } from 'react-icons/fi'

const WorkExperience = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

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
					<input
						type='text'
						placeholder='Type to search'
						className={'pl-12 pr-4 py-4 ' + inputClass}
					/>
				</div>

				<input type='text' placeholder='Title' className={inputClass} />
				<input type='text' placeholder='Start date' className={inputClass} />

				<div className='flex flex-col items-start gap-3'>
					<input type='text' placeholder='End date' className={inputClass} />
					<label className='flex items-center gap-2 text-[#697696] cursor-pointer'>
						<input type='checkbox' className='accent-[#07B012] w-4 h-4' />I
						currently work here
					</label>
				</div>

				<textarea
					placeholder='Enter description'
					className='w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none'
				></textarea>

				{/* Select Dropdown */}
				<select className={inputClass}>
					<option value=''>This position is a...</option>
					<option value='full-time'>Full-time</option>
					<option value='part-time'>Part-time</option>
					<option value='freelance'>Freelance</option>
					<option value='internship'>Internship</option>
				</select>

				{/* Buttons */}
				<div className='flex justify-end gap-4'>
					<button className='px-4 py-2 rounded-lg border border-[#E2E6F5] text-[#697696] hover:text-gray-800'>
						Cancel
					</button>
					<button className='px-4 py-2 rounded-lg bg-[#07B012] text-white font-semibold hover:bg-[#06960F]'>
						Save
					</button>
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
