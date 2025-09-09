'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import SocialLoginButtons from './SocialLoginButtons'
import Link from 'next/link'

const LoginActions = ({ isFormValid }: { isFormValid: boolean }) => {
	const router = useRouter()

	const handleContinue = () => {
		if (isFormValid) {
			// Hozircha to'g'ridan-to'g'ri dashboardga yo'naltiradi
			router.push('/talent/dashboard')
		}
	}

	return (
		<div className='w-full'>
			<button
				onClick={handleContinue}
				className={`w-full py-[16px] flex items-center justify-center rounded-[12px] text-white text-[16px] font-[500] transition-all duration-300 ${
					isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
				}`}
				disabled={!isFormValid}
			>
				Continue
			</button>

			<SocialLoginButtons />

			<div className='flex items-center justify-center pt-[16px] gap-[2px]'>
				<p className='text-[#697696] text-[16px] font-[500]'>
					Don't have an account yet?
				</p>
				<Link
					href='/talent/sign-up'
					className='text-[#07B012] text-[16px] font-[600] hover:underline'
				>
					Sign up
				</Link>
			</div>
		</div>
	)
}

export default LoginActions
