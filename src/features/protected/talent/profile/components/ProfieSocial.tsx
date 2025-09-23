'use client'

import ProfileMainHeading from './ProfileMainHeading'
import { Input } from '@/components/ui/input'

interface ProfieSocialProps {
	formData: any
	setFormData: React.Dispatch<React.SetStateAction<any>>
}

const ProfieSocial = ({ formData, setFormData }: ProfieSocialProps) => {
	// Input style
	const inputClass =
		'w-full rounded-xl bg-white border border-[#E2E6F5] p-4 opacity-100 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'

	const handleChange = (field: string, value: string) => {
		setFormData((prev: any) => ({
			...prev,
			[field]: value,
		}))
	}

	return (
		<div className='flex flex-col lg:flex-row items-start md:justify-between gap-8 md:gap-20'>
			<ProfileMainHeading
				title='Social Profiles'
				description='Where can people find you online?'
			/>

			<div className='w-full flex flex-col gap-4 md:gap-6'>
				<Input
					type='text'
					placeholder='Enter your website'
					className={inputClass}
					value={formData?.websiteUrl || ''}
					onChange={e => handleChange('websiteUrl', e.target.value)}
				/>
				<Input
					type='text'
					placeholder='Enter your LinkedIn account'
					className={inputClass}
					value={formData?.linkedinUrl || ''}
					onChange={e => handleChange('linkedinUrl', e.target.value)}
				/>
				<Input
					type='text'
					placeholder='Enter your GitHub account'
					className={inputClass}
					value={formData?.githubUrl || ''}
					onChange={e => handleChange('githubUrl', e.target.value)}
				/>
				<Input
					type='text'
					placeholder='Enter your Twitter account'
					className={inputClass}
					value={formData?.twitterUrl || ''}
					onChange={e => handleChange('twitterUrl', e.target.value)}
				/>
			</div>
		</div>
	)
}

export default ProfieSocial
