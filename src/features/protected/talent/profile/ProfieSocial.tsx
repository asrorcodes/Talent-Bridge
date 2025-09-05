'use client'

import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'

const ProfieSocial = () => {
	const socials = [
		'Enter your website',
		'Enter your LinkedIn account',
		'Enter your GitHub account',
		'Enter your Twitter account',
	]

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='Social Profiles'
				description='Where can people find you online?'
			/>
			<div className='w-full flex flex-col gap-6'>
				{socials.map((placeholder, index) => (
					<Input
						key={index}
						type='text'
						placeholder={placeholder}
						className={inputClass}
					/>
				))}
			</div>
		</div>
	)
}

export default ProfieSocial
