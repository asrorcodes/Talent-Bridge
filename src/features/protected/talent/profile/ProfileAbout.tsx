import React from 'react'
import Image from 'next/image'
import profileCircle from '@/assets/icons/profile-circle.png'
import ProfileMainHeading from './ProfileMainHeading'

const ProfileAbout = () => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696] focus:ring-2 focus:ring-[#A3B3F3]'
	const textareaClass =
		'w-full min-h-[165px] rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none focus:ring-2 focus:ring-[#A3B3F3]'

	return (
		<div className='mt-8 flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='About'
				description='Tell us about yourself so startups know who you are.'
			/>
			<div className='w-full flex flex-col gap-6'>
				<input
					type='text'
					placeholder='Enter your first name'
					className={inputClass}
				/>
				<input
					type='text'
					placeholder='Enter your last name'
					className={inputClass}
				/>
				<div className='flex items-center gap-4'>
					<Image
						src={profileCircle}
						alt='profile-circle'
						width={64}
						height={64}
						className='w-16 h-16 cursor-pointer object-cover'
					/>
					<input
						type='text'
						placeholder='Upload a new photo'
						className='w-full rounded-xl bg-white border border-[#E2E6F5] px-4 py-[10px] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696] focus:ring-2 focus:ring-[#A3B3F3]'
					/>
				</div>
				<input
					type='text'
					placeholder='Enter your email'
					className={inputClass}
				/>
				<input
					type='text'
					placeholder='Enter your residence'
					className={inputClass}
				/>
				<div className='w-full flex gap-3'>
					<input
						type='text'
						placeholder='Select your primary role'
						className='w-2/3 rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696] focus:ring-2 focus:ring-[#A3B3F3]'
					/>
					<input
						type='text'
						placeholder='Select your experience level'
						className='w-1/3 rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696] focus:ring-2 focus:ring-[#A3B3F3]'
					/>
				</div>
				<textarea
					placeholder='Enter your biography'
					className={textareaClass}
				></textarea>
			</div>
		</div>
	)
}

export default ProfileAbout
