'use client'

import React, { useState } from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { Pencil, Trash2 } from 'lucide-react'
import { FiSearch } from 'react-icons/fi'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

interface Company {
	id: number
	name: string
	logoUrl?: string
}

interface WorkExperienceItem {
	id: number
	company: Company
	jobTitle: string
	startDate: string
	endDate?: string
	isCurrent?: boolean
	description?: string
}

interface WorkExperienceProps {
	formData: {
		workExperiences?: WorkExperienceItem[]
	}
}

const WorkExperience = ({ formData }: WorkExperienceProps) => {
	const [isAdding, setIsAdding] = useState(false)
	const experiences = formData?.workExperiences || []

	// Yangi experience uchun boshlang'ich qiymatlar
	const [newExperience, setNewExperience] = useState({
		jobTitle: '',
		companyName: '',
		startDate: '',
		endDate: '',
		isCurrent: false,
		description: '',
		employmentType: '',
	})

	const handleSave = () => {
		// Bu yerda API chaqiruvi yoki state yangilash bo'ladi
		console.log('Saving new experience:', newExperience)
		setIsAdding(false)
		setNewExperience({
			jobTitle: '',
			companyName: '',
			startDate: '',
			endDate: '',
			isCurrent: false,
			description: '',
			employmentType: '',
		})
	}

	const handleCancel = () => {
		setIsAdding(false)
		setNewExperience({
			jobTitle: '',
			companyName: '',
			startDate: '',
			endDate: '',
			isCurrent: false,
			description: '',
			employmentType: '',
		})
	}

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex flex-col md:flex-row items-start md:justify-between gap-8 md:gap-20'>
			<ProfileMainHeading
				title='Your work experience'
				description='What other positions have you held?'
			/>

			<div className='w-full flex flex-col gap-4 md:gap-6'>
				{experiences.length > 0 ? (
					experiences.map(exp => (
						<Card key={exp.id} className='rounded-2xl border border-[#E2E6F5]'>
							<CardHeader className='flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-2'>
								{exp.company?.logoUrl ? (
									<Image
										src={exp.company.logoUrl}
										alt={exp.company.name}
										width={50}
										height={50}
										className='rounded-full object-cover border border-gray-200 shadow-sm'
									/>
								) : (
									<div className='w-[50px] h-[50px] flex items-center justify-center rounded-full bg-gray-100 text-gray-500 font-bold text-lg shadow-sm'>
										{exp.company?.name?.charAt(0) || '?'}
									</div>
								)}

								<div className='flex-1'>
									<CardTitle className='text-lg font-semibold text-gray-900'>
										{exp.jobTitle}{' '}
										<span className='text-[#697696] font-normal'>
											@ {exp.company?.name}
										</span>
									</CardTitle>
									<p className='text-xs mt-1'>
										<span className='px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 font-medium'>
											{exp.startDate} -{' '}
											{exp.isCurrent ? 'Present' : exp.endDate || 'N/A'}
										</span>
									</p>
								</div>
							</CardHeader>

							<CardContent className='space-y-4 pt-2'>
								{exp.description && (
									<p className='text-[#697696] text-sm leading-relaxed'>
										{exp.description}
									</p>
								)}

								<Separator className='bg-[#E2E6F5]' />

								<div className='flex gap-3 justify-end'>
									<Button
										variant='outline'
										size='icon'
										className='border border-[#E2E6F5] text-[#4B5563] hover:bg-gray-50'
									>
										<Pencil className='w-4 h-4' />
									</Button>
									<Button
										variant='destructive'
										size='icon'
										className='bg-red-500 text-white hover:bg-red-600'
									>
										<Trash2 className='w-4 h-4' />
									</Button>
								</div>
							</CardContent>
						</Card>
					))
				) : (
					<p className='text-[#697696] italic'>No work experience found.</p>
				)}

				{/* Add new form yoki tugma */}
				{isAdding ? (
					<div className='w-full flex flex-col gap-6 bg-[#F4F6FC] p-6 rounded-[20px]'>
						{/* Search Field */}
						<div className='relative w-full'>
							<FiSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] text-2xl' />
							<Input
								type='text'
								placeholder='Type to search company'
								value={newExperience.companyName}
								onChange={e =>
									setNewExperience(prev => ({
										...prev,
										companyName: e.target.value,
									}))
								}
								className={'pl-12 pr-4 py-4 ' + inputClass}
							/>
						</div>

						<Input
							type='text'
							placeholder='Job Title'
							value={newExperience.jobTitle}
							onChange={e =>
								setNewExperience(prev => ({
									...prev,
									jobTitle: e.target.value,
								}))
							}
							className={inputClass}
						/>

						<div className='flex gap-4'>
							<Input
								type='date'
								placeholder='Start date'
								value={newExperience.startDate}
								onChange={e =>
									setNewExperience(prev => ({
										...prev,
										startDate: e.target.value,
									}))
								}
								className={inputClass}
							/>
							<Input
								type='date'
								placeholder='End date'
								value={newExperience.endDate}
								disabled={newExperience.isCurrent}
								onChange={e =>
									setNewExperience(prev => ({
										...prev,
										endDate: e.target.value,
									}))
								}
								className={inputClass}
							/>
						</div>

						<div className='flex items-center gap-2 text-[#697696] cursor-pointer'>
							<Checkbox
								id='currentWork'
								checked={newExperience.isCurrent}
								onCheckedChange={checked =>
									setNewExperience(prev => ({
										...prev,
										isCurrent: checked === true,
									}))
								}
								className='border-[#E2E6F5] data-[state=checked]:bg-[#07B012]'
							/>
							<label htmlFor='currentWork' className='cursor-pointer'>
								I currently work here
							</label>
						</div>

						<Textarea
							placeholder='Enter description'
							value={newExperience.description}
							onChange={e =>
								setNewExperience(prev => ({
									...prev,
									description: e.target.value,
								}))
							}
							className='w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none'
						/>

						{/* Select Dropdown */}
						<Select
							value={newExperience.employmentType}
							onValueChange={value =>
								setNewExperience(prev => ({
									...prev,
									employmentType: value,
								}))
							}
						>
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
								onClick={handleCancel}
								className='px-4 py-2 rounded-lg border border-[#E2E6F5] text-[#697696] hover:text-gray-800'
							>
								Cancel
							</Button>
							<Button
								onClick={handleSave}
								className='px-4 py-2 rounded-lg bg-[#07B012] text-white font-semibold hover:bg-[#06960F]'
							>
								Save
							</Button>
						</div>
					</div>
				) : (
					<p
						className='text-[#07B012] text-sm font-medium cursor-pointer'
						onClick={() => setIsAdding(true)}
					>
						+ Add work experience
					</p>
				)}
			</div>
		</div>
	)
}

export default WorkExperience
