'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import profileCircle from '@/assets/icons/profile-circle.png'
import { useUploadImage } from '@/hooks/publicHooks/useUploadImage'
import { usePublicCountries } from '@/hooks/publicHooks/usePublicCountries'
import { usePublicRoles } from '@/hooks/publicHooks/usePublicRoles'

interface Role {
	id: number
	name: string
	description?: string
}

interface Country {
	id: number
	name: string
	code: string
}

interface ProfileData {
	firstName?: string
	lastName?: string
	profileImageUrl?: string
	email?: string
	countryName?: string
	countryId?: number | null
	roles?: Role[]
	roleIds?: number[]
	yearsOfExperience?: number
	expectedSalary?: number
	bio?: string
}

interface ProfileAboutProps {
	formData: ProfileData
	setFormData: React.Dispatch<React.SetStateAction<ProfileData>>
}

const ProfileAbout: React.FC<ProfileAboutProps> = ({
	formData,
	setFormData,
}) => {
	const [preview, setPreview] = useState<string>(
		formData?.profileImageUrl || ''
	)

	const [countrySearch, setCountrySearch] = useState('')
	const [roleSearch, setRoleSearch] = useState('')
	const [showCountryList, setShowCountryList] = useState(false)
	const [showRoleList, setShowRoleList] = useState(false)

	const { data: countries = [] } = usePublicCountries(countrySearch)
	const { data: roles = [] } = usePublicRoles(roleSearch)

	const [highlightedIndex, setHighlightedIndex] = useState(0)

	const { mutate: uploadImage, isPending } = useUploadImage()

	useEffect(() => {
		setPreview(formData?.profileImageUrl || '')
	}, [formData])

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-3 sm:p-4 text-[15px] sm:text-[16px] font-medium leading-[20px] text-[#697696]'
	const textareaClass =
		'w-full min-h-[140px] sm:min-h-[165px] rounded-xl bg-white border border-[#E2E6F5] p-3 sm:p-4 text-[15px] sm:text-[16px] font-medium leading-[20px] text-[#697696] resize-none'

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return

		const reader = new FileReader()
		reader.onloadend = () => {
			setPreview(reader.result as string)
		}
		reader.readAsDataURL(file)

		uploadImage(file, {
			onSuccess: res => {
				setFormData(prev => ({ ...prev, profileImageUrl: res.data.imageUrl }))
				setPreview(res.data.imageUrl)
			},
		})
	}

	// roles va roleIds uchun default qiymat
	const rolesList = formData?.roles || []
	const roleIdsList = formData?.roleIds || []

	return (
		<div className='mt-6 flex flex-col xl:flex-row gap-8 xl:gap-20'>
			{/* Heading chap tomonda */}
			<div className='w-full lg:w-1/3'>
				<ProfileMainHeading
					title='About'
					description='Tell us about yourself so startups know who you are.'
				/>
			</div>

			{/* Form inputlari o‘ng tomonda */}
			<div className='flex-1 flex flex-col gap-5 sm:gap-6'>
				{/* First / Last name */}
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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
				</div>

				{/* Profile image */}
				<div className='flex items-center gap-4 flex-wrap'>
					<Image
						src={preview || profileCircle}
						alt='profile'
						width={64}
						height={64}
						className='w-16 h-16 object-cover rounded-full'
					/>
					<label className='cursor-pointer'>
						<span className='px-3 sm:px-4 py-2 bg-white border border-[#E2E6F5] text-[#697696] text-sm font-medium rounded-md'>
							{isPending ? 'Uploading...' : 'Upload a new photo'}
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
					className={`${inputClass} bg-gray-100 text-gray-400 cursor-not-allowed`}
					value={formData?.email || ''}
					readOnly
				/>

				{/* Country search input */}
				<div className='relative'>
					<Input
						type='text'
						placeholder='Search your residence'
						className={inputClass}
						value={formData?.countryName || countrySearch}
						onChange={e => {
							if (formData?.countryName) {
								setFormData(prev => ({
									...prev,
									countryId: null,
									countryName: '',
								}))
							}
							setCountrySearch(e.target.value)
							setShowCountryList(true)
						}}
						onFocus={() => setShowCountryList(true)}
					/>

					{/* Clear (x) button */}
					{formData?.countryName && (
						<button
							type='button'
							className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600'
							onClick={() => {
								setFormData(prev => ({
									...prev,
									countryId: null,
									countryName: '',
								}))
								setCountrySearch('')
								setShowCountryList(false)
							}}
						>
							✕
						</button>
					)}

					{/* Dropdown */}
					{showCountryList && countrySearch && (
						<div className='absolute z-10 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border bg-white shadow'>
							{countries.length > 0 ? (
								countries.map(c => (
									<div
										key={c.id}
										className='px-4 py-2 cursor-pointer hover:bg-gray-100'
										onClick={() => {
											setFormData(prev => ({
												...prev,
												countryId: c.id,
												countryName: c.name,
											}))
											setCountrySearch('')
											setShowCountryList(false)
										}}
									>
										{c.name}
									</div>
								))
							) : (
								<div className='px-4 py-2 text-gray-500'>No results found</div>
							)}
						</div>
					)}
				</div>

				{/* Role search */}
				<div className='relative'>
					<Input
						type='text'
						placeholder='Search your primary roles'
						className={inputClass}
						value={roleSearch}
						onChange={e => {
							setRoleSearch(e.target.value)
							setShowRoleList(true)
							setHighlightedIndex(0) // yangi: har safar search o'zgarsa, highlight birinchi element
						}}
						onFocus={() => setShowRoleList(true)}
						onKeyDown={e => {
							if (!showRoleList || roles.length === 0) return

							if (e.key === 'ArrowDown') {
								e.preventDefault()
								setHighlightedIndex(prev =>
									prev < roles.length - 1 ? prev + 1 : prev
								)
							} else if (e.key === 'ArrowUp') {
								e.preventDefault()
								setHighlightedIndex(prev => (prev > 0 ? prev - 1 : 0))
							} else if (e.key === 'Enter') {
								e.preventDefault()
								const selectedRole = roles[highlightedIndex]

								if (!selectedRole) return
								if (roleIdsList.includes(selectedRole.id)) {
									setRoleSearch('')
									setShowRoleList(false)
									return
								}

								setFormData(prev => ({
									...prev,
									roles: [...(prev.roles || []), selectedRole],
									roleIds: [...(prev.roleIds || []), selectedRole.id],
								}))

								setRoleSearch('')
								setShowRoleList(false)
							}
						}}
					/>

					{/* Tanlangan rollar */}
					{rolesList.length > 0 && (
						<div className='flex flex-wrap gap-2 mt-2'>
							{rolesList.map(role => (
								<span
									key={role.id}
									className='px-3 py-1 text-sm bg-[#F4F6FC] text-[#697696] rounded-full cursor-pointer'
									onClick={() =>
										setFormData(prev => ({
											...prev,
											roles: (prev.roles || []).filter(r => r.id !== role.id),
											roleIds: (prev.roleIds || []).filter(
												id => id !== role.id
											),
										}))
									}
								>
									{role.name} ✕
								</span>
							))}
						</div>
					)}

					{/* Qidiruv ro‘yxati */}
					{showRoleList && roleSearch && (
						<div className='absolute z-10 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border bg-white shadow'>
							{roles.length > 0 ? (
								roles.map((r, index) => {
									const isSelected = roleIdsList.includes(r.id)
									const isHighlighted = index === highlightedIndex
									return (
										<div
											key={r.id}
											className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
												isSelected ? 'bg-blue-50 font-medium' : ''
											} ${isHighlighted ? 'bg-gray-200' : ''}`}
											onMouseEnter={() => setHighlightedIndex(index)}
											onClick={() => {
												if (isSelected) {
													setRoleSearch('')
													setShowRoleList(false)
													return
												}

												setFormData(prev => ({
													...prev,
													roles: [...(prev.roles || []), r],
													roleIds: [...(prev.roleIds || []), r.id],
												}))

												setRoleSearch('')
												setShowRoleList(false)
											}}
										>
											{r.name} {isSelected && '✓'}
										</div>
									)
								})
							) : (
								<div className='px-4 py-2 text-gray-500'>No results found</div>
							)}
						</div>
					)}
				</div>

				{/* Experience */}
				<div className='relative'>
					<Input
						type='number'
						min={0}
						max={50}
						placeholder='Experience'
						className={`${inputClass} pr-16`}
						value={formData?.yearsOfExperience || ''}
						onChange={e =>
							setFormData(prev => ({
								...prev,
								yearsOfExperience: Number(e.target.value),
							}))
						}
					/>
					<span className='absolute inset-y-0 right-4 flex items-center text-[#697696] text-sm font-medium'>
						years
					</span>
				</div>

				{/* Salary */}
				<div className='relative'>
					<Input
						type='number'
						placeholder='Expected salary'
						className={`${inputClass} pr-16`}
						value={formData?.expectedSalary || ''}
						onChange={e =>
							setFormData(prev => ({
								...prev,
								expectedSalary: Number(e.target.value),
							}))
						}
					/>
					<span className='absolute inset-y-0 right-4 flex items-center text-[#697696] text-sm font-medium'>
						USD
					</span>
				</div>

				{/* Bio */}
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
