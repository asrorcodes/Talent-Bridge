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
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'
import { useCompanies } from '../hooks/useCompanies'
import { Company } from '../api/companiesApi'
import { cn } from '@/lib/utils'

interface WorkExperienceFormProps {
	initialData?: {
		id?: number
		jobTitle: string
		companyId?: number
		companyName: string
		startDate: string
		endDate?: string
		isCurrent: boolean
		description?: string
		positionAs?: string
	}
	onSave: (data: any) => void
	onCancel: () => void
	isSaving?: boolean
}

const WorkExperienceForm = ({
	initialData,
	onSave,
	onCancel,
	isSaving,
}: WorkExperienceFormProps) => {
	const [formData, setFormData] = useState(
		initialData || {
			jobTitle: '',
			companyId: 0,
			companyName: '',
			startDate: '',
			endDate: '',
			isCurrent: false,
			description: '',
			positionAs: '',
		}
	)

	const [showDropdown, setShowDropdown] = useState(false)

	// API hook
	const { data: companies = [] } = useCompanies(formData.companyName)

	const handleChange = (field: string, value: any) => {
		setFormData(prev => ({
			...prev,
			[field]: value,
		}))
	}

	const handleSubmit = () => {
		onSave(formData)
	}

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	return (
		<div className='w-full flex flex-col gap-6 bg-[#F4F6FC] p-6 rounded-[20px]'>
			{/* Company Search */}
			<div className='relative w-full'>
				<Search className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] w-5 h-5' />
				<Input
					type='text'
					placeholder='Search company'
					value={formData.companyName ?? ''}
					onChange={e => {
						handleChange('companyName', e.target.value)
						handleChange('companyId', 0)
						setShowDropdown(true)
					}}
					onFocus={() => setShowDropdown(true)}
					className={'pl-10 pr-4 py-4 ' + inputClass}
				/>

				{/* Autocomplete dropdown */}
				{showDropdown && formData.companyName && companies.length > 0 && (
					<ul className='absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto'>
						{companies.map((c: Company) => (
							<li
								key={c.id}
								onClick={() => {
									handleChange('companyName', c.name)
									handleChange('companyId', c.id)
									setShowDropdown(false)
								}}
								className={cn(
									'px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm',
									formData.companyId === c.id && 'bg-gray-100 font-medium'
								)}
							>
								{c.name}
							</li>
						))}
					</ul>
				)}
			</div>

			{/* Job Title */}
			<Input
				type='text'
				placeholder='Job Title'
				value={formData.jobTitle ?? ''}
				onChange={e => handleChange('jobTitle', e.target.value)}
				className={inputClass}
			/>

			{/* Dates */}
			<div className='flex gap-4'>
				<Input
					type='date'
					placeholder='Start date'
					value={formData.startDate ?? ''}
					onChange={e => handleChange('startDate', e.target.value)}
					className={inputClass}
				/>
				<Input
					type='date'
					placeholder='End date'
					value={formData.endDate ?? ''}
					disabled={formData.isCurrent}
					onChange={e => handleChange('endDate', e.target.value)}
					className={inputClass}
				/>
			</div>

			{/* Checkbox */}
			<div className='flex items-center gap-2 text-[#697696] cursor-pointer'>
				<Checkbox
					id='currentWork'
					checked={formData.isCurrent}
					onCheckedChange={checked =>
						handleChange('isCurrent', checked === true)
					}
					className='border-[#E2E6F5] data-[state=checked]:bg-[#07B012]'
				/>
				<label htmlFor='currentWork' className='cursor-pointer'>
					I currently work here
				</label>
			</div>

			{/* Description */}
			<Textarea
				placeholder='Enter description'
				value={formData.description}
				onChange={e => handleChange('description', e.target.value)}
				className='w-full min-h-[120px] rounded-xl bg-white border border-[#E2E6F5] p-4 outline-none font-medium text-[16px] leading-[20px] text-[#697696] resize-none'
			/>

			{/* Select Dropdown */}
			<Select
				value={formData.positionAs}
				onValueChange={value => handleChange('positionAs', value)}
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

export default WorkExperienceForm
