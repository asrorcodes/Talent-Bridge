'use client'

import React, { useState } from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { Pencil, Trash2 } from 'lucide-react'
import WorkExperienceForm from './WorkExperienceForm'
import {
	useAddWorkExperience,
	useDeleteWorkExperience,
	useUpdateWorkExperience,
} from '../hooks/useWorkExperience'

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
	positionAs?: string
}

interface WorkExperienceProps {
	profile: {
		workExperiences?: WorkExperienceItem[]
	}
}

const WorkExperience = ({ profile }: WorkExperienceProps) => {
	const [isAdding, setIsAdding] = useState(false)
	const [editingExp, setEditingExp] = useState<WorkExperienceItem | null>(null)

	const { mutate: addExperience, isPending: isAddingLoading } =
		useAddWorkExperience()

	const { mutate: updateExperience, isPending: isUpdating } =
		useUpdateWorkExperience()

	const { mutate: deleteExperience, isPending: isDeleting } =
		useDeleteWorkExperience()

	const experiences = profile?.workExperiences || []

	return (
		<div className='flex flex-col xl:flex-row items-start xl:justify-between gap-8 md:gap-20'>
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
										{exp.positionAs}
									</p>
								)}

								{/* Position type  */}
								{exp.positionAs && (
									<p className='text-xs inline-block px-2 py-1 rounded-md bg-[#E2E6F5] text-[#4B5563] font-medium'>
										{exp.positionAs.charAt(0).toUpperCase() +
											exp.positionAs.slice(1)}
									</p>
								)}

								<Separator className='bg-[#E2E6F5]' />

								<div className='flex gap-3 justify-end'>
									<Button
										variant='outline'
										size='icon'
										className='border border-[#E2E6F5] text-[#4B5563] hover:bg-gray-50'
										onClick={() => setEditingExp(exp)}
									>
										<Pencil className='w-4 h-4' />
									</Button>
									<Button
										variant='destructive'
										size='icon'
										className='bg-red-500 text-white hover:bg-red-600'
										onClick={() => deleteExperience(exp.id)}
										disabled={isDeleting}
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

				{/* Edit form */}
				{editingExp ? (
					<WorkExperienceForm
						initialData={{
							id: editingExp.id,
							jobTitle: editingExp.jobTitle,
							companyName: editingExp.company?.name || '',
							startDate: editingExp.startDate,
							endDate: editingExp.endDate,
							isCurrent: editingExp.isCurrent || false,
							description: editingExp.description || '',
							positionAs: editingExp.positionAs,
						}}
						onSave={data => {
							updateExperience(
								{
									id: editingExp.id,
									payload: {
										companyId: editingExp.company.id,
										jobTitle: data.jobTitle,
										startDate: data.startDate,
										endDate: data.endDate,
										isCurrent: data.isCurrent,
										description: data.description,
										positionAs: data.positionAs,
									},
								},
								{
									onSuccess: () => {
										setEditingExp(null)
									},
								}
							)
						}}
						onCancel={() => setEditingExp(null)}
						isSaving={false}
					/>
				) : isAdding ? (
					<WorkExperienceForm
						onSave={data => {
							addExperience(
								{
									companyId: data.companyId,
									jobTitle: data.jobTitle,
									startDate: data.startDate,
									endDate: data.endDate,
									isCurrent: data.isCurrent,
									description: data.description,
									positionAs: data.positionAs,
								},
								{
									onSuccess: () => {
										setIsAdding(false)
									},
								}
							)
						}}
						onCancel={() => setIsAdding(false)}
						isSaving={isAddingLoading}
					/>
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
