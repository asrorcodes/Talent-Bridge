'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import profileCircle from '@/assets/icons/profile-circle.png'

const ProfileAbout = () => {
	const [preview, setPreview] = useState<string | null>(null)

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 text-[16px] font-medium leading-[20px] text-[#697696]'

	const textareaClass =
		'w-full min-h-[165px] rounded-xl bg-white border border-[#E2E6F5] p-4 text-[16px] font-medium leading-[20px] text-[#697696] resize-none'

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			const reader = new FileReader()
			reader.onloadend = () => {
				setPreview(reader.result as string)
			}
			reader.readAsDataURL(file)
		}
	}

	return (
		<div className='mt-8 flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='About'
				description='Tell us about yourself so startups know who you are.'
			/>
			<div className='w-full flex flex-col gap-6'>
				{/* First / Last name */}
				<Input
					type='text'
					placeholder='Enter your first name'
					className={inputClass}
				/>
				<Input
					type='text'
					placeholder='Enter your last name'
					className={inputClass}
				/>

				{/* Upload photo */}
				<div className='flex items-center gap-4'>
					<Image
						src={preview ? preview : profileCircle}
						alt='profile-circle'
						width={64}
						height={64}
						className='w-16 h-16 object-cover rounded-full'
					/>
					<label className='cursor-pointer'>
						<span className='px-4 py-2 bg-white border border-[#E2E6F5] text-[#697696] text-sm font-medium rounded-md'>
							Upload a new photo
						</span>
						<input
							type='file'
							accept='image/*'
							onChange={handleFileChange}
							className='hidden'
						/>
					</label>
				</div>

				{/* Email */}
				<Input
					type='email'
					placeholder='Enter your email'
					className={inputClass}
				/>

				{/* Residence select */}
				<Select>
					<SelectTrigger className={inputClass}>
						<SelectValue placeholder='Enter your residence' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='uzbekistan'>Uzbekistan</SelectItem>
						<SelectItem value='russia'>Russia</SelectItem>
						<SelectItem value='usa'>United States</SelectItem>
						<SelectItem value='germany'>Germany</SelectItem>
						<SelectItem value='other'>Other</SelectItem>
					</SelectContent>
				</Select>

				{/* Role + Experience */}
				<div className='w-full flex gap-3'>
					<Select>
						<SelectTrigger className='w-2/3 rounded-xl border border-[#E2E6F5] p-4 text-[16px] font-medium text-[#697696]'>
							<SelectValue placeholder='Select your primary role' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='frontend'>Frontend Developer</SelectItem>
							<SelectItem value='backend'>Backend Developer</SelectItem>
							<SelectItem value='fullstack'>Fullstack Developer</SelectItem>
							<SelectItem value='designer'>Designer</SelectItem>
							<SelectItem value='pm'>Project Manager</SelectItem>
						</SelectContent>
					</Select>

					<Select>
						<SelectTrigger className='w-1/3 rounded-xl border border-[#E2E6F5] p-4 text-[16px] font-medium text-[#697696]'>
							<SelectValue placeholder='Select your experience level' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='junior'>Junior</SelectItem>
							<SelectItem value='mid'>Mid-level</SelectItem>
							<SelectItem value='senior'>Senior</SelectItem>
							<SelectItem value='lead'>Lead</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{/* Bio */}
				<Textarea
					placeholder='Enter your biography'
					className={textareaClass}
				/>
			</div>
		</div>
	)
}

export default ProfileAbout
