'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import ProfileMainHeading from './ProfileMainHeading'
import { Trash2, Pencil } from 'lucide-react'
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

interface University {
	id: number
	name: string
	website?: string
	logoUrl?: string
	location: string
	countryName: string
	isVerified: boolean
}

interface EducationItem {
	id: number
	university: University
	graduationLevel: string
	fieldOfStudy: string
	gpa: number
	gpaMax: number
	startDate: string
	endDate: string
	isCurrent: boolean
	description?: string
	displayOrder: number
}

interface EducationExperienceProps {
	formData: {
		educations?: EducationItem[]
	}
}

const isValidHttpUrl = (url?: string) => {
	if (!url) return false
	try {
		new URL(url)
		return true
	} catch {
		return false
	}
}

const EducationExperience = ({ formData }: EducationExperienceProps) => {
	const [isAdding, setIsAdding] = useState(false)
	const educations = formData?.educations || []

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='flex flex-col md:flex-row items-start md:justify-between gap-8 md:gap-20'>
			<ProfileMainHeading
				title='Your education experience'
				description='What other qualifications have you earned?'
			/>

			<div className='w-full flex flex-col gap-4 md:gap-6'>
				{educations.length > 0 ? (
					educations.map(edu => (
						<Card key={edu.id} className='rounded-2xl border border-[#E2E6F5]'>
							<CardHeader className='flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-2'>
								{edu.university.logoUrl &&
								isValidHttpUrl(edu.university.logoUrl) ? (
									<Image
										src={edu.university.logoUrl}
										alt={edu.university.name}
										width={50}
										height={50}
										className='rounded-full object-cover border border-gray-200'
									/>
								) : (
									<div className='w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-semibold'>
										{edu.university.name.charAt(0)}
									</div>
								)}

								<div className='flex-1'>
									<CardTitle className='text-lg font-semibold text-gray-900'>
										{edu.university.name}{' '}
										<span className='text-[#697696] font-normal'>
											({edu.university.countryName})
										</span>
									</CardTitle>
									<p className='text-xs text-gray-500'>
										{edu.university.location}
										{edu.university.website &&
											isValidHttpUrl(edu.university.website) && (
												<a
													href={edu.university.website}
													target='_blank'
													rel='noopener noreferrer'
													className='ml-2 underline text-blue-600 hover:text-blue-700'
												>
													Website
												</a>
											)}
									</p>
									<p className='text-xs mt-1'>
										<span className='px-2 py-0.5 rounded-md bg-gray-100 text-gray-600'>
											{edu.startDate} -{' '}
											{edu.isCurrent ? 'Present' : edu.endDate}
										</span>
									</p>
								</div>
							</CardHeader>

							<CardContent className='space-y-4 pt-2'>
								<p className='text-[#697696] text-sm'>
									{edu.graduationLevel} • {edu.fieldOfStudy}
								</p>
								<p className='text-sm'>
									<span className='px-2 py-0.5 rounded-lg bg-green-100 text-green-700'>
										GPA: {edu.gpa} / {edu.gpaMax}
									</span>
								</p>
								{edu.description && (
									<p className='text-[#697696] text-sm'>{edu.description}</p>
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
					<p className='text-[#697696] italic'>
						No education experience found.
					</p>
				)}

				{/* Add new form yoki tugma */}
				{isAdding ? (
					<div className='w-full flex flex-col gap-6 bg-[#F4F6FC] p-6 rounded-[20px]'>
						{/* Search Field */}
						<div className='relative w-full'>
							<FiSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] text-2xl' />
							<Input
								type='text'
								placeholder='Search university'
								className={'pl-12 pr-4 py-4 ' + inputClass}
							/>
						</div>

						<Input
							type='text'
							placeholder='Field of study'
							className={inputClass}
						/>

						{/* Graduation Level Select */}
						<Select>
							<SelectTrigger className={inputClass}>
								<SelectValue placeholder='Select graduation level' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='HIGH_SCHOOL'>High School</SelectItem>
								<SelectItem value='BACHELOR'>Bachelor's Degree</SelectItem>
								<SelectItem value='MASTER'>Master's Degree</SelectItem>
								<SelectItem value='PHD'>PhD</SelectItem>
								<SelectItem value='OTHER'>Other</SelectItem>
							</SelectContent>
						</Select>

						{/* GPA Fields */}
						<div className='flex gap-4'>
							<Input type='number' placeholder='GPA' className={inputClass} />
							<Input
								type='number'
								placeholder='Max GPA'
								className={inputClass}
							/>
						</div>

						{/* Date Fields */}
						<div className='flex gap-4'>
							<Input
								type='date'
								placeholder='Start date'
								className={inputClass}
							/>
							<Input
								type='date'
								placeholder='End date'
								className={inputClass}
							/>
						</div>

						<div className='flex items-center gap-2 text-[#697696] cursor-pointer'>
							<Checkbox
								id='currentEducation'
								className='border-[#E2E6F5] data-[state=checked]:bg-[#07B012]'
							/>
							<label htmlFor='currentEducation' className='cursor-pointer'>
								I currently study here
							</label>
						</div>

						<Textarea
							placeholder='Enter description'
							className='w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none'
						/>

						{/* Buttons */}
						<div className='flex justify-end gap-4'>
							<Button
								variant='outline'
								onClick={() => setIsAdding(false)}
								className='px-4 py-2 rounded-lg border border-[#E2E6F5] text-[#697696] hover:text-gray-800'
							>
								Cancel
							</Button>
							<Button
								onClick={() => setIsAdding(false)}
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
						+ Add education
					</p>
				)}
			</div>
		</div>
	)
}

export default EducationExperience
