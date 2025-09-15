'use client'

import React, { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import toast from 'react-hot-toast'

import { useRoles } from '../../hooks/useRoles'
import { useSkills } from '../../hooks/useSkills'
import { useStep2 } from '../../hooks/useStep2'
import { Step2Payload } from '../../api/step2Api'

// Types
type Skill = {
	id: number
	name: string
	description: string
	adminApproved: boolean
}

const StepExperience = ({
	onNext,
	onBack,
}: {
	onNext: () => void
	onBack: () => void
}) => {
	const [roleId, setRoleId] = useState<number | null>(null)
	const [roleQuery, setRoleQuery] = useState('')

	const [yearsOfExperience, setYearsOfExperience] = useState<number | null>(
		null
	)
	const [englishLevel, setEnglishLevel] = useState('')

	const [selectedSkills, setSelectedSkills] = useState<Skill[]>([])
	const [skillQuery, setSkillQuery] = useState('')

	// Hooks
	const { data: roles = [] } = useRoles(roleQuery)
	const { data: skills = [] } = useSkills(skillQuery)
	const step2Mutation = useStep2()

	const inputStyle =
		'w-full h-[52px] px-4 bg-white rounded-[12px] border border-[#E2E6F5] text-[#282F3D] focus:outline-none focus:ring-2 focus:ring-[#99A7C4]'

	const toggleSkill = (skill: Skill) => {
		setSelectedSkills(prev =>
			prev.find(s => s.id === skill.id)
				? prev.filter(s => s.id !== skill.id)
				: [...prev, skill]
		)
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		// Frontend validation
		if (!roleId) return toast.error('Please select a role')
		if (yearsOfExperience === null)
			return toast.error('Enter years of experience')
		if (!englishLevel) return toast.error('Select your English level')
		if (selectedSkills.length === 0)
			return toast.error('Select at least one skill')

		const payload: Step2Payload = {
			roleId,
			yearsOfExperience,
			englishLevel,
			skillIds: selectedSkills.map(s => s.id),
			customSkills: ['react', 'js'],
		}

		step2Mutation.mutate(payload, {
			onSuccess: () => {
				toast.success('Step 2 completed successfully')
				onNext()
			},
			onError: (err: any) => {
				toast.error(err.response?.data?.message || 'Something went wrong')
			},
		})
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-4 mt-6 relative'>
			{/* Role input with auto-suggest */}
			<div className='relative'>
				<input
					type='text'
					placeholder='Search and select role'
					className={inputStyle}
					value={
						roleId
							? roles.find(r => r.id === roleId)?.name || roleQuery
							: roleQuery
					}
					onFocus={() => {
						if (!roleQuery && roles.length === 0) {
						}
					}}
					onChange={e => {
						setRoleQuery(e.target.value)
						setRoleId(null)
					}}
					onKeyDown={e => {
						if (e.key === 'Enter' && roles.length > 0) {
							const firstRole = roles[0]
							setRoleId(firstRole.id)
							setRoleQuery(firstRole.name)
							e.preventDefault()
						}
					}}
				/>
				{(roleQuery.length > 0 || !roleQuery) &&
					!roleId &&
					roles.length > 0 && (
						<div className='absolute z-10 mt-1 w-full bg-white border rounded-md shadow max-h-60 overflow-auto'>
							{roles.slice(0, 6).map(r => (
								<div
									key={r.id}
									className='px-3 py-2 hover:bg-gray-100 cursor-pointer'
									onClick={() => {
										setRoleId(r.id)
										setRoleQuery(r.name)
									}}
								>
									{r.name}
								</div>
							))}
						</div>
					)}
			</div>
			{/* Years of Experience */}
			<input
				type='number'
				min={0}
				step={1}
				className={inputStyle}
				placeholder='Enter years of experience'
				value={yearsOfExperience ?? ''}
				onChange={e =>
					setYearsOfExperience(e.target.value ? Number(e.target.value) : null)
				}
			/>
			{/* Skills (multi select) */}
			<div className='relative'>
				<input
					type='text'
					placeholder='Search skills...'
					className={inputStyle}
					value={skillQuery}
					onFocus={() => {
						if (!skillQuery && skills.length === 0) {
							// fetch initial suggestions
						}
					}}
					onChange={e => setSkillQuery(e.target.value)}
					onKeyDown={e => {
						if (e.key === 'Enter' && skills.length > 0) {
							const firstSkill = skills[0]
							if (!selectedSkills.find(s => s.id === firstSkill.id))
								toggleSkill(firstSkill)
							setSkillQuery('')
							e.preventDefault()
						}
					}}
				/>
				<div className='flex flex-wrap gap-2 mt-2'>
					{selectedSkills.map(skill => (
						<Badge
							key={skill.id}
							variant='secondary'
							className='flex items-center gap-1'
						>
							{skill.name}
							<X
								size={14}
								className='cursor-pointer'
								onClick={() => toggleSkill(skill)}
							/>
						</Badge>
					))}
				</div>
				{(skillQuery.length > 0 || !skillQuery) && skills.length > 0 && (
					<div className='absolute z-10 mt-1 w-full bg-white border rounded-md shadow max-h-60 overflow-auto'>
						{skills.slice(0, 6).map(s => (
							<div
								key={s.id}
								className='px-3 py-2 hover:bg-gray-100 cursor-pointer'
								onClick={() => {
									toggleSkill(s)
									setSkillQuery('')
								}}
							>
								{selectedSkills.find(sel => sel.id === s.id) ? '✅ ' : ''}
								{s.name}
							</div>
						))}
					</div>
				)}
			</div>

			{/* English Level */}
			<Select value={englishLevel} onValueChange={setEnglishLevel}>
				<SelectTrigger
					className='w-full h-[52px] rounded-[12px] border border-[#E2E6F5] px-4 
        text-[#282F3D] shadow-sm focus:ring-2 focus:ring-[#99A7C4] flex items-center justify-between'
				>
					<SelectValue placeholder='Select your English level' />
				</SelectTrigger>
				<SelectContent className='rounded-xl'>
					<SelectItem value='A1'>A1</SelectItem>
					<SelectItem value='A2'>A2</SelectItem>
					<SelectItem value='B1'>B1</SelectItem>
					<SelectItem value='B2'>B2</SelectItem>
					<SelectItem value='C1'>C1</SelectItem>
					<SelectItem value='C2'>C2</SelectItem>
					<SelectItem value='NATIVE'>Native</SelectItem>
				</SelectContent>
			</Select>
			{/* Buttons */}
			<div className='flex gap-3 pt-4'>
				<button
					type='button'
					onClick={onBack}
					className='w-1/2 py-3 bg-gray-200 rounded-[12px] font-medium text-[#282F3D]'
				>
					Back
				</button>
				<button
					type='submit'
					disabled={step2Mutation.isPending}
					className={`w-1/2 py-3 rounded-[12px] font-medium text-white ${
						step2Mutation.isPending
							? 'bg-[#07B01280] cursor-not-allowed'
							: 'bg-[#07B012]'
					}`}
				>
					{step2Mutation.isPending ? 'Submitting...' : 'Continue'}
				</button>
			</div>
		</form>
	)
}

export default StepExperience
