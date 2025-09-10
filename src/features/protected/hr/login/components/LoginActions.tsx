'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const LoginActions = ({ isFormValid }: { isFormValid: boolean }) => {
	const router = useRouter()

	const handleContinue = () => {
		if (isFormValid) {
			// Hozircha to'g'ridan-to'g'ri dashboardga yo'naltiradi
			router.push('/hr/dashboard')
		}
	}

	return (
		<div className='w-full mt-12'>
			<p className='text-[#697696] text-sm text-center w-full px-6'>
				By registering or continuing to use the service, you agree to the{' '}
				<a href='#' className='text-[#07B012] underline'>
					privacy policy
				</a>{' '}
				and consent to the processing of your personal data.
			</p>

			<button
				onClick={handleContinue}
				className={`w-full py-[16px] mt-3 flex items-center justify-center rounded-[12px] text-white text-[16px] font-[500] transition-all duration-300 ${
					isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
				}`}
				disabled={!isFormValid}
			>
				Continue
			</button>

			<div className='flex items-center justify-center pt-[16px] gap-[2px]'>
				<p className='text-[#697696] text-[16px] font-[500]'>
					Already have an account? 
				</p>
				<Link
					href='/hr/sign-up'
					className='text-[#07B012] text-[16px] font-[600] hover:underline'
				>
					Sign up
				</Link>
			</div>
		</div>
	)
}

export default LoginActions
