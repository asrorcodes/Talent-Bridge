'use client'

import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { Pencil, Trash2 } from 'lucide-react'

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
	const experiences = formData?.workExperiences || []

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

				{/* Add new */}
				<p className='text-[#07B012] text-sm font-medium cursor-pointer'>
					+ Add work experience
				</p>
			</div>
		</div>
	)
}

export default WorkExperience
