import React from 'react'
import { FiSearch } from 'react-icons/fi'
import ProfileMainHeading from './ProfileMainHeading'

const Achievements = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'
	const textareaClass =
		'w-full min-h-[165px] rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none focus:ring-2 focus:ring-[#A3B3F3]'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='Achievements'
				description='Sharing more dateils about yourself will help you stand out more.'
			/>
			<textarea placeholder='Achievements' className={textareaClass}></textarea>
		</div>
	)
}

export default Achievements
