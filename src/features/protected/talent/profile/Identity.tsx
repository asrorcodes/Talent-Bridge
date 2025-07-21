'use client'
import React, { useState } from 'react'
import ProfileMainHeading from './ProfileMainHeading'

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
		if (selectedRace.includes(race)) {
			setSelectedRace(selectedRace.filter(r => r !== race))
		} else {
			setSelectedRace([...selectedRace, race])
		}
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
			<form className='space-y-6'>
				{/* Pronouns */}
				<div>
					<label className='block text-sm font-medium text-[#282F3D] mb-1'>
						Pronouns
					</label>
					<select
						value={pronouns}
						onChange={e => setPronouns(e.target.value)}
						className={inputStyle}
					>
						<option value=''>Select pronouns</option>
						<option value='he/him'>He/Him</option>
						<option value='she/her'>She/Her</option>
						<option value='they/them'>They/Them</option>
						<option value='other'>Other</option>
					</select>
					<div className='mt-2 flex items-center gap-2'>
						<input
							type='checkbox'
							id='displayPronouns'
							checked={showPronouns}
							onChange={() => setShowPronouns(!showPronouns)}
							className='accent-[#07B012] w-4 h-4'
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
					<select
						value={genderIdentity}
						onChange={e => setGenderIdentity(e.target.value)}
						className={inputStyle}
					>
						<option value=''>Select gender identity</option>
						<option value='male'>Male</option>
						<option value='female'>Female</option>
						<option value='non-binary'>Non-binary</option>
						<option value='other'>Other</option>
						<option value='prefer-not-to-say'>Prefer not to say</option>
					</select>
				</div>

				{/* Race / Ethnicity */}
				<div>
					<label className='block text-sm font-medium text-[#282F3D] mb-2'>
						Race/Ethnicity (select all that apply)
					</label>
					<div className='space-y-2'>
						{raceOptions.map(race => (
							<div key={race} className='flex items-center'>
								<input
									type='checkbox'
									id={race}
									checked={selectedRace.includes(race)}
									onChange={() => toggleRace(race)}
									className='accent-[#07B012] w-4 h-4'
								/>
								<label htmlFor={race} className='ml-2 text-sm text-[#697696]'>
									{race}
								</label>
							</div>
						))}
					</div>
				</div>

				{/* Submit Button */}
				<div className='flex justify-end pt-4'>
					<button
						type='submit'
						className='bg-[#07B012] text-white px-6 py-2 rounded-xl font-medium hover:bg-[#06960F] transition'
					>
						Next
					</button>
				</div>
			</form>
		</div>
	)
}

export default Identity
