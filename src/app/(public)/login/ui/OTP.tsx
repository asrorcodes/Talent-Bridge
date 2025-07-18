'use client'
import React from 'react'

interface Props {
	onBack: () => void
}

const OTP: React.FC<Props> = ({ onBack }) => {
	return (
		<div>
			<svg
				onClick={onBack}
				className='cursor-pointer'
				width='36'
				height='36'
				viewBox='0 0 36 36'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<rect width='36' height='36' rx='12' fill='#EBEFFA' />
				<path
					d='M21 24L15 18L21 12'
					stroke='#99A7C4'
					stroke-width='1.5'
					stroke-linecap='round'
					stroke-linejoin='round'
				/>
			</svg>
			<h2 className='text-[#282F3D] text-[28px] font-[700] mt-[28px]'>
				Please check your email
			</h2>
			<p className='text-[#697696] text-[16px] font-[400] leading-[24px] pt-[8px] '>
				Please check your email example@gmail.com for a validation code and
				enter it below to complete your account creation
			</p>

			<p className='text-[#697696] text-[16px] font-[400] text-center'>
				Your can generate a new code in
			</p>
		</div>
	)
}

export default OTP
