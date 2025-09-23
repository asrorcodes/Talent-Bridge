'use client'

import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import ProfileMainHeading from './ProfileMainHeading'
import { Trash2, Pencil } from 'lucide-react'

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
	const educations = formData?.educations || []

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

				{/* Add new */}
				<p className='text-[#07B012] text-sm font-medium cursor-pointer'>
					+ Add education
				</p>
			</div>
		</div>
	)
}

export default EducationExperience
