'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { useUniversities } from '../hooks/useUniversities'
import { University } from '../api/universitiesApi'
import { cn } from '@/lib/utils'

interface EducationFormProps {
	initialData?: {
		id?: number
		universityId?: number
		universityName: string
		graduationLevel: string
		fieldOfStudy: string
		gpa?: number
		gpaMax?: number
		startDate: string
		endDate?: string
		isCurrent: boolean
		description?: string
	}
	onSave: (data: any) => void
	onCancel: () => void
	isSaving?: boolean
}

const EducationForm = ({
	initialData,
	onSave,
	onCancel,
	isSaving,
}: EducationFormProps) => {
	const [formData, setFormData] = useState(
		initialData || {
			universityId: 0,
			universityName: '',
			graduationLevel: '',
			fieldOfStudy: '',
			gpa: undefined,
			gpaMax: undefined,
			startDate: '',
			endDate: '',
			isCurrent: false,
			description: '',
		}
	)
	const [showDropdown, setShowDropdown] = useState(false)

	// Universities hook
	const { data: universities = [] } = useUniversities(formData.universityName)

	const handleChange = (field: string, value: any) => {
		setFormData(prev => ({ ...prev, [field]: value }))
		if (field === 'universityName') {
			setFormData(prev => ({ ...prev, universityId: 0 }))
			setShowDropdown(true)
		}
	}

	const handleSubmit = () => {
		onSave(formData)
	}

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='w-full flex flex-col gap-6 bg-[#F4F6FC] p-6 rounded-[20px]'>
			{/* University Name */}
			<div className='relative w-full'>
				<Input
					type='text'
					placeholder='Search University Name'
					value={formData.universityName}
					onChange={e => handleChange('universityName', e.target.value)}
					onFocus={() => setShowDropdown(true)}
					className={inputClass}
				/>

				{/* Autocomplete dropdown */}
				{showDropdown && formData.universityName && universities.length > 0 && (
					<ul className='absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto'>
						{universities.map((u: University) => (
							<li
								key={u.id}
								onClick={() => {
									setFormData(prev => ({
										...prev,
										universityId: u.id,
										universityName: u.name,
									}))
									setShowDropdown(false)
								}}
								className={cn(
									'px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm',
									formData.universityId === u.id && 'bg-gray-100 font-medium'
								)}
							>
								{u.name}
							</li>
						))}
					</ul>
				)}
			</div>

			{/* Field of Study */}
			<Input
				type='text'
				placeholder='Field of Study'
				value={formData.fieldOfStudy}
				onChange={e => handleChange('fieldOfStudy', e.target.value)}
				className={inputClass}
			/>

			{/* Graduation Level */}
			<Select
				value={formData.graduationLevel}
				onValueChange={value => handleChange('graduationLevel', value)}
			>
				<SelectTrigger className={inputClass}>
					<SelectValue placeholder='Select Graduation Level' />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value='HIGH_SCHOOL'>High School</SelectItem>
					<SelectItem value='ASSOCIATE'>Associate</SelectItem>
					<SelectItem value='BACHELOR'>Bachelor</SelectItem>
					<SelectItem value='MASTER'>Master</SelectItem>
					<SelectItem value='DOCTORATE'>Doctorate</SelectItem>
				</SelectContent>
			</Select>

			{/* GPA */}
			<div className='flex gap-4'>
				<Input
					type='number'
					placeholder='GPA'
					value={formData.gpa ?? ''}
					onChange={e => handleChange('gpa', parseFloat(e.target.value))}
					className={inputClass}
				/>
				<Input
					type='number'
					placeholder='GPA Max'
					value={formData.gpaMax ?? ''}
					onChange={e => handleChange('gpaMax', parseFloat(e.target.value))}
					className={inputClass}
				/>
			</div>

			{/* Dates */}
			<div className='flex gap-4'>
				<Input
					type='date'
					placeholder='Start Date'
					value={formData.startDate}
					onChange={e => handleChange('startDate', e.target.value)}
					className={inputClass}
				/>
				<Input
					type='date'
					placeholder='End Date'
					value={formData.endDate}
					disabled={formData.isCurrent}
					onChange={e => handleChange('endDate', e.target.value)}
					className={inputClass}
				/>
			</div>

			{/* Checkbox */}
			<div className='flex items-center gap-2 text-[#697696] cursor-pointer'>
				<input
					id='currentEducation'
					type='checkbox'
					checked={formData.isCurrent}
					onChange={e => handleChange('isCurrent', e.target.checked)}
					className='border-[#E2E6F5] rounded'
				/>
				<label htmlFor='currentEducation' className='cursor-pointer'>
					I currently study here
				</label>
			</div>

			{/* Description */}
			<Textarea
				placeholder='Enter description'
				value={formData.description}
				onChange={e => handleChange('description', e.target.value)}
				className='w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none'
			/>

			{/* Buttons */}
			<div className='flex justify-end gap-4'>
				<Button
					variant='outline'
					onClick={onCancel}
					className='px-4 py-2 rounded-lg border border-[#E2E6F5] text-[#697696] hover:text-gray-800'
				>
					Cancel
				</Button>
				<Button
					onClick={handleSubmit}
					disabled={isSaving}
					className='px-4 py-2 rounded-lg bg-[#07B012] text-white font-semibold hover:bg-[#06960F]'
				>
					{isSaving ? 'Saving...' : initialData ? 'Update' : 'Save'}
				</Button>
			</div>
		</div>
	)
}

export default EducationForm
