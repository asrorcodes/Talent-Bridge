'use client'

import React, { useState } from 'react'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

const StepExperience = ({
	onNext,
	onBack,
}: {
	onNext: () => void
	onBack: () => void
}) => {
	const [role, setRole] = useState('')
	const [years, setYears] = useState('')
	const [skill, setSkill] = useState('')
	const [english, setEnglish] = useState('')

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!role || !years || !skill || !english) return

		console.log({ role, years, skill, english })
		onNext()
	}

	const selectTriggerStyle =
		'w-full h-[52px] px-4 bg-white rounded-[12px] border border-[#E2E6F5] text-[#282F3D] focus:outline-none focus:ring-2 focus:ring-[#99A7C4]'

	return (
		<form onSubmit={handleSubmit} className='space-y-4 mt-6'>
			{/* Role */}
			<Select onValueChange={setRole}>
				<SelectTrigger className={selectTriggerStyle}>
					<SelectValue placeholder='Select your role' />
				</SelectTrigger>
				<SelectContent className='rounded-xl shadow-lg border border-[#E2E6F5]'>
					<SelectItem value='frontend'>Frontend Developer</SelectItem>
					<SelectItem value='backend'>Backend Developer</SelectItem>
					<SelectItem value='fullstack'>Fullstack Developer</SelectItem>
					<SelectItem value='designer'>UI/UX Designer</SelectItem>
					<SelectItem value='pm'>Project Manager</SelectItem>
				</SelectContent>
			</Select>

			{/* Years of experience */}
			<Select onValueChange={setYears}>
				<SelectTrigger className={selectTriggerStyle}>
					<SelectValue placeholder='Select years of experience' />
				</SelectTrigger>
				<SelectContent className='rounded-xl shadow-lg border border-[#E2E6F5]'>
					<SelectItem value='0-1'>0-1 years</SelectItem>
					<SelectItem value='1-3'>1-3 years</SelectItem>
					<SelectItem value='3-5'>3-5 years</SelectItem>
					<SelectItem value='5+'>5+ years</SelectItem>
				</SelectContent>
			</Select>

			{/* Primary skill */}
			<Select onValueChange={setSkill}>
				<SelectTrigger className={selectTriggerStyle}>
					<SelectValue placeholder='Select your primary skill' />
				</SelectTrigger>
				<SelectContent className='rounded-xl shadow-lg border border-[#E2E6F5]'>
					<SelectItem value='javascript'>JavaScript</SelectItem>
					<SelectItem value='typescript'>TypeScript</SelectItem>
					<SelectItem value='react'>React</SelectItem>
					<SelectItem value='node'>Node.js</SelectItem>
					<SelectItem value='python'>Python</SelectItem>
					<SelectItem value='design'>UI/UX Design</SelectItem>
				</SelectContent>
			</Select>

			{/* English level */}
			<Select onValueChange={setEnglish}>
				<SelectTrigger className={selectTriggerStyle}>
					<SelectValue placeholder='Select your English level' />
				</SelectTrigger>
				<SelectContent className='rounded-xl shadow-lg border border-[#E2E6F5]'>
					<SelectItem value='beginner'>Beginner</SelectItem>
					<SelectItem value='intermediate'>Intermediate</SelectItem>
					<SelectItem value='advanced'>Advanced</SelectItem>
					<SelectItem value='fluent'>Fluent / Native</SelectItem>
				</SelectContent>
			</Select>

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
					className={`w-1/2 py-3 rounded-[12px] font-medium text-white ${
						role && years && skill && english
							? 'bg-[#07B012]'
							: 'bg-[#07B01280] cursor-not-allowed'
					}`}
					disabled={!role || !years || !skill || !english}
				>
					Continue
				</button>
			</div>
		</form>
	)
}

export default StepExperience
