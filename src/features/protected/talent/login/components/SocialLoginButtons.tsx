import React from 'react'
import Image from 'next/image'
import google from '@/assets/icons/registerGoogle.svg'
import linkedinIcon from '@/assets/icons/registerLinkedin.svg'
import apple from '@/assets/icons/registerApple.svg'

const SocialLoginButtons = () => {
	const buttons = [
		{ icon: google, label: 'Google' },
		{ icon: linkedinIcon, label: 'Linkedin' },
		{ icon: apple, label: 'Apple' },
	]

	return (
		<>
			<div className='flex items-center justify-center w-full pt-[16px]'>
				<div className='border-t-[1px] border-dashed border-[#E2E6F5] w-full'></div>
				<span className='min-w-[100px] text-center text-[#697696] text-[12px] font-[500]'>
					Or sign in with
				</span>
				<div className='border-t-[1px] border-dashed border-[#E2E6F5] w-full'></div>
			</div>
			<div className='flex items-center gap-[8px] pt-[16px]'>
				{buttons.map(({ icon, label }, idx) => (
					<div
						key={idx}
						className='max-w-[178px] w-full py-[16px] border-[1px] border-[#E2E6F5] flex items-center justify-center gap-2 rounded-[12px] cursor-pointer'
					>
						<Image src={icon} alt={label} />
						<p className='text-[#364057] text-[16px] font-[500]'>{label}</p>
					</div>
				))}
			</div>
		</>
	)
}

export default SocialLoginButtons
