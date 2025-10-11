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

// === Types ===
type Skill = {
	id?: number
	name: string
}

type Role = {
	id: number
	name: string
}

const StepExperience = ({
	onNext,
	onBack,
}: {
	onNext: () => void
	onBack: () => void
}) => {
	// === Role states ===
	const [roleSearch, setRoleSearch] = useState('')
	const [rolesList, setRolesList] = useState<Role[]>([])
	const [highlightedIndex, setHighlightedIndex] = useState(0)
	const [showRoleList, setShowRoleList] = useState(false)

	// === Skill states ===
	const [skillQuery, setSkillQuery] = useState('')
	const [selectedSkills, setSelectedSkills] = useState<Skill[]>([])
	const [highlightedSkillIndex, setHighlightedSkillIndex] = useState(0)

	// === Other form fields ===
	const [yearsOfExperience, setYearsOfExperience] = useState<number | null>(
		null
	)
	const [englishLevel, setEnglishLevel] = useState('')

	// === Hooks ===
	const { data: roles = [] } = useRoles(roleSearch)
	const { data: skills = [] } = useSkills(skillQuery)
	const step2Mutation = useStep2()

	const inputStyle =
		'w-full h-[52px] px-4 bg-white rounded-[12px] border border-[#E2E6F5] text-[#282F3D] focus:outline-none focus:ring-2 focus:ring-[#99A7C4]'

	// === Role handlers ===
	const handleSelectRole = (role: Role) => {
		if (rolesList.some(r => r.id === role.id)) return
		setRolesList(prev => [...prev, role])
		setRoleSearch('')
		setShowRoleList(false)
	}

	const removeRole = (id: number) => {
		setRolesList(prev => prev.filter(r => r.id !== id))
	}

	// === Skill handlers ===
	const addSkill = (name: string, id?: number) => {
		if (!name.trim()) return
		const already = selectedSkills.some(
			s => s.name.toLowerCase() === name.toLowerCase()
		)
		if (already) {
			setSkillQuery('')
			return
		}
		const newSkill: Skill = id ? { id, name } : { name }
		setSelectedSkills(prev => [...prev, newSkill])
		setSkillQuery('')
		setHighlightedSkillIndex(0)
	}

	const removeSkill = (name: string) => {
		setSelectedSkills(prev => prev.filter(s => s.name !== name))
	}

	// === Submit handler ===
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		if (rolesList.length === 0)
			return toast.error('Please select at least one role')
		if (yearsOfExperience === null)
			return toast.error('Enter years of experience')
		if (!englishLevel) return toast.error('Select your English level')
		if (selectedSkills.length === 0)
			return toast.error('Select or add at least one skill')

		const payload: Step2Payload = {
			roleIds: rolesList.map(r => r.id),
			yearsOfExperience,
			englishLevel,
			skillIds: selectedSkills.filter(s => s.id).map(s => s.id!),
			customSkills: selectedSkills.filter(s => !s.id).map(s => s.name),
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
			{/* === Role Search (Multiple Select) === */}
			<div className='relative'>
				<input
					type='text'
					placeholder='Search and select your primary roles'
					className={inputStyle}
					value={roleSearch}
					onChange={e => {
						setRoleSearch(e.target.value)
						setShowRoleList(true)
						setHighlightedIndex(0)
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
							const selected = roles[highlightedIndex]
							if (selected) handleSelectRole(selected)
						}
					}}
				/>

				{/* Selected Roles */}
				{rolesList.length > 0 && (
					<div className='flex flex-wrap gap-2 mt-2'>
						{rolesList.map(role => (
							<Badge
								key={role.id}
								variant='secondary'
								className='flex items-center gap-1 cursor-pointer'
								onClick={() => removeRole(role.id)}
							>
								{role.name} <X size={14} />
							</Badge>
						))}
					</div>
				)}

				{/* Role Dropdown */}
				{showRoleList && roleSearch && (
					<div className='absolute z-10 mt-1 w-full bg-white border rounded-md shadow max-h-60 overflow-auto'>
						{roles.length > 0 ? (
							roles.map((r, index) => {
								const selected = rolesList.some(item => item.id === r.id)
								const highlighted = index === highlightedIndex
								return (
									<div
										key={r.id}
										className={`px-3 py-2 cursor-pointer ${
											selected ? 'bg-green-50 font-medium' : ''
										} ${highlighted ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
										onMouseEnter={() => setHighlightedIndex(index)}
										onClick={() => handleSelectRole(r)}
									>
										{r.name} {selected && '✓'}
									</div>
								)
							})
						) : (
							<div className='px-3 py-2 text-gray-500'>No results found</div>
						)}
					</div>
				)}
			</div>

			{/* === Years of Experience === */}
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

			{/* === Skills (Multiple Select + Custom Add) === */}
			<div className='relative'>
				<input
					type='text'
					placeholder='Search or add skills...'
					className={inputStyle}
					value={skillQuery}
					onChange={e => setSkillQuery(e.target.value)}
					onKeyDown={e => {
						if (e.key === 'ArrowDown') {
							e.preventDefault()
							setHighlightedSkillIndex(prev =>
								prev < skills.length ? prev + 1 : prev
							)
						} else if (e.key === 'ArrowUp') {
							e.preventDefault()
							setHighlightedSkillIndex(prev => (prev > 0 ? prev - 1 : 0))
						} else if (e.key === 'Enter') {
							e.preventDefault()
							if (skills.length > 0 && highlightedSkillIndex < skills.length) {
								const selected = skills[highlightedSkillIndex]
								addSkill(selected.name, selected.id)
							} else {
								addSkill(skillQuery)
							}
						}
					}}
				/>

				{/* Suggestions */}
				{skillQuery.trim() && (
					<div className='absolute z-10 mt-1 w-full bg-white border rounded-md shadow max-h-60 overflow-auto'>
						{skills.length > 0 ? (
							skills.map((s, index) => (
								<div
									key={s.id}
									className={`px-3 py-2 cursor-pointer ${
										index === highlightedSkillIndex
											? 'bg-gray-100'
											: 'hover:bg-gray-50'
									}`}
									onMouseEnter={() => setHighlightedSkillIndex(index)}
									onClick={() => addSkill(s.name, s.id)}
								>
									{s.name}
								</div>
							))
						) : (
							<div
								className='px-3 py-2 text-green-600 cursor-pointer hover:bg-gray-50'
								onClick={() => addSkill(skillQuery)}
							>
								Add “{skillQuery}”
							</div>
						)}
					</div>
				)}

				{/* Selected Skills */}
				{selectedSkills.length > 0 && (
					<div className='flex flex-wrap gap-2 mt-2'>
						{selectedSkills.map(skill => (
							<Badge
								key={skill.name}
								variant='secondary'
								className='flex items-center gap-1 cursor-pointer'
								onClick={() => removeSkill(skill.name)}
							>
								{skill.name}
								<X size={14} />
							</Badge>
						))}
					</div>
				)}
			</div>

			{/* === English Level === */}
			<Select value={englishLevel} onValueChange={setEnglishLevel}>
				<SelectTrigger className='w-full h-[52px] rounded-[12px] border border-[#E2E6F5] px-4 text-[#282F3D] shadow-sm focus:ring-2 focus:ring-[#99A7C4] flex items-center justify-between'>
					<SelectValue placeholder='Select your English level' />
				</SelectTrigger>
				<SelectContent className='rounded-xl'>
					{['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'NATIVE'].map(lvl => (
						<SelectItem key={lvl} value={lvl}>
							{lvl}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			{/* === Buttons === */}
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
