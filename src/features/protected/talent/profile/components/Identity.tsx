'use client'

import React, { useState } from 'react'
import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'

const raceOptions: string[] = [
	'Black / African-American',
	'East Asian (including Chinese, Japanese, Korean, and Mongolian)',
	'Hispanic or Latino/a/x',
	'Middle Eastern',
	'Native American or Alaskan Native',
	'Pacific Islander',
	'South Asian (including Bangladeshi, Bhutanese, Indian, Pakistani, and Sri Lankan)',
	'Southeast Asian (including Burmese, Cambodian, Filipino, Hmong, Indonesian, Laotian, Malaysian, Mien, Singaporean, Thai, and Vietnamese)',
	'White',
	'Prefer not to say',
	'Self-describe',
]

const Identity: React.FC = () => {
	const [selectedRace, setSelectedRace] = useState<string[]>([])
	const [genderIdentity, setGenderIdentity] = useState<string>('')
	const [pronouns, setPronouns] = useState<string>('')
	const [showPronouns, setShowPronouns] = useState<boolean>(false)

	const toggleRace = (race: string) => {
		setSelectedRace(prev =>
			prev.includes(race) ? prev.filter(r => r !== race) : [...prev, race]
		)
	}

	const inputStyle =
		'w-full border border-[#E2E6F5] rounded-xl px-4 py-3 text-[16px] text-[#697696] outline-none'

	return (
		<div className='flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='Identity'
				description={`At Wellfound, we're committed to helping companies hire in a more inclusive way. Part of that includes asking candidates to share demographic information so we can help recruiters understand and build their pipeline. 
          
Self identifying is completely optional, and we'll handle your information with care. Your responses to gender and ethnicity will not be displayed on your profile, and displaying your pronouns is optional.`}
			/>
			<form className='space-y-6 w-full'>
				{/* Pronouns */}
				<div>
					<label className='block text-sm font-medium text-[#282F3D] mb-1'>
						Pronouns
					</label>
					<Select value={pronouns} onValueChange={setPronouns}>
						<SelectTrigger className={inputStyle}>
							<SelectValue placeholder='Select pronouns' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='he/him'>He/Him</SelectItem>
							<SelectItem value='she/her'>She/Her</SelectItem>
							<SelectItem value='they/them'>They/Them</SelectItem>
							<SelectItem value='other'>Other</SelectItem>
						</SelectContent>
					</Select>
					<div className='mt-2 flex items-center gap-2'>
						<Checkbox
							id='displayPronouns'
							checked={showPronouns}
							onCheckedChange={() => setShowPronouns(!showPronouns)}
							className='border-[#E2E6F5] data-[state=checked]:bg-[#07B012]'
						/>
						<label htmlFor='displayPronouns' className='text-sm text-[#697696]'>
							Display pronouns on my profile
						</label>
					</div>
				</div>

				{/* Gender Identity */}
				<div>
					<label className='block text-sm font-medium text-[#282F3D] mb-1'>
						Gender identity
					</label>
					<Select value={genderIdentity} onValueChange={setGenderIdentity}>
						<SelectTrigger className={inputStyle}>
							<SelectValue placeholder='Select gender identity' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='male'>Male</SelectItem>
							<SelectItem value='female'>Female</SelectItem>
							<SelectItem value='non-binary'>Non-binary</SelectItem>
							<SelectItem value='other'>Other</SelectItem>
							<SelectItem value='prefer-not-to-say'>
								Prefer not to say
							</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{/* Race / Ethnicity */}
				<div>
					<label className='block text-sm font-medium text-[#282F3D] mb-2'>
						Race/Ethnicity (select all that apply)
					</label>
					<div className='space-y-2'>
						{raceOptions.map(race => (
							<div key={race} className='flex items-center gap-2'>
								<Checkbox
									id={race}
									checked={selectedRace.includes(race)}
									onCheckedChange={() => toggleRace(race)}
									className='border-[#E2E6F5] data-[state=checked]:bg-[#07B012]'
								/>
								<label htmlFor={race} className='text-sm text-[#697696]'>
									{race}
								</label>
							</div>
						))}
					</div>
				</div>

				{/* Submit Button */}
				<div className='flex justify-end pt-4'>
					<Button
						type='submit'
						className='bg-[#07B012] text-white px-6 py-2 rounded-xl font-medium hover:bg-[#06960F] transition'
					>
						Next
					</Button>
				</div>
			</form>
		</div>
	)
}

export default Identity
