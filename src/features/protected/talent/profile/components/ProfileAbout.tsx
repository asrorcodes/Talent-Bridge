'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import profileCircle from '@/assets/icons/profile-circle.png'
import SearchableSelect from '@/components/ui/select-search'

interface Role {
	id: number
	name: string
}

interface ProfileData {
	firstName?: string
	lastName?: string
	profileImageUrl?: string
	email?: string
	countryName?: string
	countryId?: number
	roles?: Role[]
	yearsOfExperience?: number
	expectedSalary?: number
	bio?: string
}

interface ProfileAboutProps {
	formData: ProfileData
	setFormData: React.Dispatch<React.SetStateAction<ProfileData>>
}

// Role options
const roleOptions = [
	{
		id: 1,
		value: 'frontend_developer',
		label: 'Frontend Developer',
		description: 'Frontend dev role',
	},
	{
		id: 2,
		value: 'backend_developer',
		label: 'Backend Developer',
		description: 'Backend dev role',
	},
	{
		id: 3,
		value: 'fullstack_developer',
		label: 'Fullstack Developer',
		description: 'Fullstack dev role',
	},
	{
		id: 4,
		value: 'mobile_developer',
		label: 'Mobile Developer',
		description: 'Mobile dev role',
	},
	{ id: 5, value: 'designer', label: 'Designer', description: 'Designer role' },
	{
		id: 6,
		value: 'devops_engineer',
		label: 'DevOps Engineer',
		description: 'DevOps role',
	},
	{ id: 7, value: 'qa_engineer', label: 'QA Engineer', description: 'QA role' },
	{
		id: 8,
		value: 'product_manager',
		label: 'Product Manager',
		description: 'Product manager role',
	},
]

// Residence options
const residenceOptions = [
	{ value: 'uzbekistan', label: 'Uzbekistan' },
	{ value: 'russia', label: 'Russia' },
	{ value: 'usa', label: 'United States' },
	{ value: 'germany', label: 'Germany' },
	{ value: 'other', label: 'Other' },
]

const ProfileAbout: React.FC<ProfileAboutProps> = ({
	formData,
	setFormData,
}) => {
	const [preview, setPreview] = useState<string>(
		formData?.profileImageUrl || ''
	)
	const [role, setRole] = useState(formData?.roles?.[0]?.name || '')
	const [residence, setResidence] = useState(formData?.countryName || '')

	useEffect(() => {
		setPreview(formData?.profileImageUrl || '')
		setRole(formData?.roles?.[0]?.name || '')
		setResidence(formData?.countryName || '')
	}, [formData])

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 text-[16px] font-medium leading-[20px] text-[#697696]'
	const textareaClass =
		'w-full min-h-[165px] rounded-xl bg-white border border-[#E2E6F5] p-4 text-[16px] font-medium leading-[20px] text-[#697696] resize-none'

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return

		const reader = new FileReader()
		reader.onloadend = () => {
			const result = reader.result as string
			setPreview(result)
			setFormData(prev => ({ ...prev, profileImageUrl: result }))
		}
		reader.readAsDataURL(file)
	}

	return (
		<div className='mt-8 flex flex-col md:flex-row gap-10'>
			<ProfileMainHeading
				title='About'
				description='Tell us about yourself so startups know who you are.'
			/>
			<div className='flex-1 flex flex-col gap-6'>
				<Input
					type='text'
					placeholder='Enter your first name'
					className={inputClass}
					value={formData?.firstName || ''}
					onChange={e =>
						setFormData(prev => ({ ...prev, firstName: e.target.value }))
					}
				/>
				<Input
					type='text'
					placeholder='Enter your last name'
					className={inputClass}
					value={formData?.lastName || ''}
					onChange={e =>
						setFormData(prev => ({ ...prev, lastName: e.target.value }))
					}
				/>

				<div className='flex items-center gap-4'>
					<Image
						src={preview || profileCircle}
						alt='profile'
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

				<Input
					type='email'
					placeholder='Enter your email'
					className={inputClass}
					value={formData?.email || ''}
					onChange={e =>
						setFormData(prev => ({ ...prev, email: e.target.value }))
					}
				/>

				<SearchableSelect
					options={residenceOptions}
					value={
						residenceOptions.find(opt => opt.label === formData?.countryName)
							?.value || ''
					}
					onChange={val => {
						const selected = residenceOptions.find(opt => opt.value === val)
						if (selected) {
							setResidence(selected.label)
							setFormData(prev => ({ ...prev, countryName: selected.label }))
						}
					}}
					placeholder='Enter your residence'
					className='w-2/3 rounded-xl border border-[#E2E6F5] p-4 text-[16px] font-medium text-[#697696]'
				/>

				<div className='flex gap-3'>
					<SearchableSelect
						options={roleOptions}
						value={
							roleOptions.find(opt => opt.label === formData?.roles?.[0]?.name)
								?.value || ''
						}
						onChange={val => {
							const selected = roleOptions.find(opt => opt.value === val)
							if (selected) {
								setRole(selected.label)
								setFormData(prev => ({
									...prev,
									roles: [
										{
											id: selected.id || 0,
											name: selected.label,
											description: selected.description || '',
										},
									],
								}))
							}
						}}
						placeholder='Select your primary role'
						className='w-2/3 rounded-xl border border-[#E2E6F5] p-4 text-[16px] font-medium text-[#697696]'
					/>
					<Input
						type='number'
						min={0}
						max={50}
						placeholder='Experience (years)'
						className='w-1/3 rounded-xl border border-[#E2E6F5] p-4 text-[16px] font-medium text-[#697696]'
						value={formData?.yearsOfExperience || ''}
						onChange={e =>
							setFormData(prev => ({
								...prev,
								yearsOfExperience: Number(e.target.value),
							}))
						}
					/>
				</div>

				<Input
					type='number'
					placeholder='Expected salary'
					className={inputClass}
					value={formData?.expectedSalary || ''}
					onChange={e =>
						setFormData(prev => ({
							...prev,
							expectedSalary: Number(e.target.value),
						}))
					}
				/>

				<Textarea
					placeholder='Enter your biography'
					className={textareaClass}
					value={formData?.bio || ''}
					onChange={e =>
						setFormData(prev => ({ ...prev, bio: e.target.value }))
					}
				/>
			</div>
		</div>
	)
}

export default ProfileAbout
