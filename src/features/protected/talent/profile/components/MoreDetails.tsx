'use client'

import React from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

interface MoreDetailsProps {
	formData: any
	setFormData: React.Dispatch<React.SetStateAction<any>>
}

const MoreDetails: React.FC<MoreDetailsProps> = ({ formData, setFormData }) => {
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	const handleLanguageChange = (
		index: number,
		field: 'languageName' | 'level',
		value: string
	) => {
		const updatedLanguages = [...(formData.languages || [])]
		if (!updatedLanguages[index]) {
			updatedLanguages[index] = { id: 0, languageName: '', level: '' }
		}
		updatedLanguages[index][field] = value
		setFormData({ ...formData, languages: updatedLanguages })
	}

	const handleAddLanguage = () => {
		const updatedLanguages = formData.languages || []
		const newLanguage = { id: 0, languageName: '', level: '' }
		setFormData({ ...formData, languages: [...updatedLanguages, newLanguage] })
	}

	const handleRemoveLanguage = (index: number) => {
		const updatedLanguages = [...(formData.languages || [])]
		updatedLanguages.splice(index, 1)
		setFormData({ ...formData, languages: updatedLanguages })
	}

	const isLanguageDisabled = (langName: string) => {
		return formData.languages?.some((l: any) => l.languageName === langName)
	}

	const popularLanguages = [
		'English',
		'Spanish',
		'Chinese',
		'Hindi',
		'Arabic',
		'French',
		'Russian',
		'Portuguese',
		'Bengali',
		'Japanese',
		'German',
		'Korean',
		'Uzbek',
	]

	const levels = [
		{ value: 'BEGINNER', label: 'Beginner' },
		{ value: 'ELEMENTARY', label: 'Elementary' },
		// { value: 'PRE_INTERMEDIATE', label: 'Pre-Intermediate' },
		{ value: 'INTERMEDIATE', label: 'Intermediate' },
		{ value: 'UPPER_INTERMEDIATE', label: 'Upper-Intermediate' },
		{ value: 'ADVANCED', label: 'Advanced' },
		// { value: 'PROFICIENT', label: 'Proficient' },
		{ value: 'NATIVE', label: 'Native' },
	]

	return (
		<div className='flex flex-col xl:flex-row items-start xl:justify-between gap-8 xl:gap-20'>
			<ProfileMainHeading
				title='More Details'
				description='Explore additional information about Akbarali.'
			/>

			<div className='w-full flex flex-col gap-4'>
				{(formData?.languages || []).map((lang: any, index: number) => (
					<div
						key={index}
						className='flex flex-col sm:flex-row gap-4 items-start sm:items-center'
					>
						{/* Language */}
						<Select
							value={lang.languageName || ''}
							onValueChange={val =>
								handleLanguageChange(index, 'languageName', val)
							}
						>
							<SelectTrigger className={`w-full sm:w-1/2 ${inputClass}`}>
								<SelectValue placeholder='Select Language' />
							</SelectTrigger>
							<SelectContent>
								{popularLanguages.map(l => (
									<SelectItem
										key={l}
										value={l}
										disabled={isLanguageDisabled(l) && l !== lang.languageName}
									>
										{l}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						{/* Level */}
						<Select
							value={lang.level || ''}
							onValueChange={val => handleLanguageChange(index, 'level', val)}
						>
							<SelectTrigger className={`w-full sm:w-1/2 ${inputClass}`}>
								<SelectValue placeholder='Select Level' />
							</SelectTrigger>
							<SelectContent>
								{levels.map(lv => (
									<SelectItem key={lv.value} value={lv.value}>
										{lv.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						{/* Delete button */}
						<button
							onClick={() => handleRemoveLanguage(index)}
							className='text-red-500 font-medium text-sm hover:underline'
						>
							Delete
						</button>
					</div>
				))}

				<p
					onClick={handleAddLanguage}
					className='text-[#07B012] text-sm font-medium cursor-pointer'
				>
					+ Add language
				</p>
			</div>
		</div>
	)
}

export default MoreDetails
