'use client'

import React, { useState } from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import EducationForm from './EducationForm'
import { Pencil, Trash2 } from 'lucide-react'
import {
	useAddEducation,
	useDeleteEducation,
	useUpdateEducation,
} from '../hooks/useEducation'

interface University {
	id: number
	name: string
	logoUrl?: string
	location?: string
}

interface EducationItem {
	id: number
	university: University
	graduationLevel: string
	fieldOfStudy: string
	gpa?: number
	gpaMax?: number
	startDate: string
	endDate?: string
	isCurrent?: boolean
	description?: string
}

interface EducationProps {
	profile: {
		educations?: EducationItem[]
	}
}

const Education = ({ profile }: EducationProps) => {
	const [isAdding, setIsAdding] = useState(false)
	const [editingEdu, setEditingEdu] = useState<EducationItem | null>(null)

	const { mutate: addEducation, isPending: isAddingLoading } = useAddEducation()
	const { mutate: updateEducation, isPending: isUpdating } =
		useUpdateEducation()
	const { mutate: deleteEducation, isPending: isDeleting } =
		useDeleteEducation()

	const educations = profile?.educations || []

	return (
		<div className='flex flex-col xl:flex-row items-start xl:justify-between gap-8 md:gap-20'>
			<ProfileMainHeading
				title='Your education'
				description='Where did you study and what did you study?'
			/>

			<div className='w-full flex flex-col gap-4 md:gap-6'>
				{educations.length > 0 ? (
					educations.map(edu => (
						<Card
							key={edu.id}
							className='rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition p-4 sm:p-5'
						>
							{/* Header */}
							<div className='flex flex-col sm:flex-row items-start gap-4'>
								{/* Logo */}
								{edu.university?.logoUrl ? (
									<img
										src={edu.university.logoUrl}
										alt={edu.university.name}
										className='w-12 h-12 rounded-md object-cover border border-gray-200'
									/>
								) : (
									<div className='w-12 h-12 flex items-center justify-center rounded-md bg-gray-100 text-gray-600 font-bold text-lg'>
										{edu.university?.name?.charAt(0) || '?'}
									</div>
								)}

								{/* Education info */}
								<div className='flex-1'>
									<h3 className='text-base font-semibold text-gray-900'>
										{edu.fieldOfStudy}
									</h3>
									<p className='text-sm text-gray-600'>
										{edu.university?.name}
									</p>
									<p className='text-xs text-gray-500 mt-1'>
										{edu.startDate} –{' '}
										{edu.isCurrent ? 'Present' : edu.endDate || 'N/A'}
										{edu.graduationLevel && ` · ${edu.graduationLevel}`}
										{edu.university?.location &&
											` · ${edu.university.location}`}
									</p>
								</div>
							</div>

							{/* Description */}
							{edu.description && (
								<p className='mt-3 text-sm text-gray-700 leading-relaxed'>
									{edu.description}
								</p>
							)}

							{/* Action buttons – pastda */}
							<div className='flex gap-2 mt-4 justify-end'>
								<Button
									variant='ghost'
									size='icon'
									className='text-gray-500 hover:text-gray-700'
									onClick={() => setEditingEdu(edu)}
								>
									<Pencil className='w-4 h-4' />
								</Button>
								<Button
									variant='ghost'
									size='icon'
									className='text-red-500 hover:text-red-600'
									onClick={() => deleteEducation(edu.id)}
									disabled={isDeleting}
								>
									<Trash2 className='w-4 h-4' />
								</Button>
							</div>
						</Card>
					))
				) : (
					<p className='text-[#697696] italic'>No education found.</p>
				)}

				{/* Edit form */}
				{editingEdu ? (
					<EducationForm
						initialData={{
							id: editingEdu.id,
							universityId: editingEdu.university.id,
							universityName: editingEdu.university.name,
							graduationLevel: editingEdu.graduationLevel,
							fieldOfStudy: editingEdu.fieldOfStudy,
							gpa: editingEdu.gpa,
							gpaMax: editingEdu.gpaMax,
							startDate: editingEdu.startDate,
							endDate: editingEdu.endDate,
							isCurrent: editingEdu.isCurrent || false,
							description: editingEdu.description || '',
						}}
						onSave={data => {
							updateEducation(
								{
									id: editingEdu.id,
									payload: {
										universityId: data.universityId,
										universityName: data.universityName,
										graduationLevel: data.graduationLevel,
										fieldOfStudy: data.fieldOfStudy,
										gpa: data.gpa,
										gpaMax: data.gpaMax,
										startDate: data.startDate,
										endDate: data.endDate,
										isCurrent: data.isCurrent,
										description: data.description,
									},
								},
								{
									onSuccess: () => setEditingEdu(null),
								}
							)
						}}
						onCancel={() => setEditingEdu(null)}
						isSaving={isUpdating}
					/>
				) : isAdding ? (
					<EducationForm
						onSave={data => {
							addEducation(data, { onSuccess: () => setIsAdding(false) })
						}}
						onCancel={() => setIsAdding(false)}
						isSaving={isAddingLoading}
					/>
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

export default Education
