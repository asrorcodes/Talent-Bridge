'use client'

import React, { useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'
import { useSkills } from '@/hooks/publicHooks/useSkills'

interface Skill {
	id?: number
	name: string
}

interface YourSkillsProps {
	formData: {
		skills: Skill[]
		[key: string]: any
	}
	setFormData: React.Dispatch<React.SetStateAction<any>>
}

const YourSkills: React.FC<YourSkillsProps> = ({ formData, setFormData }) => {
	const { data: allSkills, isLoading } = useSkills()
	const [search, setSearch] = useState('')
	const [showSuggestions, setShowSuggestions] = useState(false)
	const [highlightedIndex, setHighlightedIndex] = useState(0)

	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	const removeSkill = (name: string) => {
		setFormData({
			...formData,
			skills: formData.skills.filter(skill => skill.name !== name),
		})
	}

	const addSkill = (skillName?: string, id?: number) => {
		const name = skillName || search.trim()
		if (!name) return

		const alreadyExists = formData.skills.some(
			skill => skill.name.toLowerCase() === name.toLowerCase()
		)
		if (alreadyExists) {
			setSearch('')
			setShowSuggestions(false)
			return
		}

		const newSkill: Skill = id ? { id, name } : { name }

		setFormData({
			...formData,
			skills: [...formData.skills, newSkill],
		})

		setSearch('')
		setShowSuggestions(false)
		setHighlightedIndex(0)
	}

	const filteredSkills: Skill[] =
		search.trim().length > 0
			? allSkills?.filter(
					(s: Skill) =>
						s.name.toLowerCase().includes(search.toLowerCase()) &&
						!formData.skills.some(
							fs => fs.name.toLowerCase() === s.name.toLowerCase()
						)
			  ) || []
			: []

	return (
		<div className='flex flex-col xl:flex-row items-start xl:justify-between gap-8 xl:gap-20 relative'>
			<ProfileMainHeading
				title='Your skills'
				description='This will help startups hone in on your strengths.'
			/>

			<div className='w-full space-y-3'>
				{/* Qidiruv input */}
				<div className='relative'>
					<FiSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4] text-2xl' />
					<Input
						type='text'
						value={search}
						onChange={e => {
							setSearch(e.target.value)
							setShowSuggestions(true)
							setHighlightedIndex(0)
						}}
						onFocus={() => setShowSuggestions(true)}
						onKeyDown={e => {
							if (!showSuggestions) return

							if (e.key === 'ArrowDown') {
								e.preventDefault()
								setHighlightedIndex(prev =>
									prev < filteredSkills.length ? prev + 1 : prev
								)
							} else if (e.key === 'ArrowUp') {
								e.preventDefault()
								setHighlightedIndex(prev => (prev > 0 ? prev - 1 : 0))
							} else if (e.key === 'Enter') {
								e.preventDefault()
								if (
									filteredSkills.length > 0 &&
									highlightedIndex < filteredSkills.length
								) {
									// mavjud skill tanlash
									const selectedSkill = filteredSkills[highlightedIndex]
									addSkill(selectedSkill.name, selectedSkill.id)
								} else {
									// yangi skill qo'shish
									addSkill()
								}
							}
						}}
						placeholder='e.g. Python, React'
						className={'pl-12 pr-4 py-4 ' + inputClass}
					/>

					{/* Takliflar */}
					{showSuggestions && search.trim().length > 0 && (
						<div className='absolute z-10 bg-white border border-[#E2E6F5] rounded-xl shadow-md mt-2 w-full max-h-60 overflow-y-auto'>
							{isLoading ? (
								<div className='p-3 text-sm text-gray-500'>Loading...</div>
							) : filteredSkills.length > 0 ? (
								filteredSkills.map((skill, index) => (
									<div
										key={skill.id || skill.name}
										className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm ${
											index === highlightedIndex ? 'bg-gray-200' : ''
										}`}
										onMouseEnter={() => setHighlightedIndex(index)}
										onClick={() => addSkill(skill.name, skill.id)}
									>
										{skill.name}
									</div>
								))
							) : (
								<div
									className={`px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm text-green-600 ${
										highlightedIndex === 0 ? 'bg-gray-200' : ''
									}`}
									onMouseEnter={() => setHighlightedIndex(0)}
									onClick={() => addSkill()}
								>
									Add "{search}"
								</div>
							)}
						</div>
					)}
				</div>

				{/* Tanlangan skill list */}
				<div className='flex flex-wrap gap-2'>
					{formData?.skills.map((skill, idx) => (
						<span
							key={idx}
							className='flex items-center gap-2 bg-[#F4F6FC] text-[#697696] px-3 py-1 rounded-full text-sm'
						>
							{skill.name}
							<button
								onClick={() => removeSkill(skill.name)}
								className='text-red-500 hover:text-red-700'
							>
								×
							</button>
						</span>
					))}
				</div>
			</div>
		</div>
	)
}

export default YourSkills
