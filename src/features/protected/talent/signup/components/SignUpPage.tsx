'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import SignUpBanner from './SignUpBanner'
import SignUpSteps from './SignUpSteps'
import StepAccount from './steps/StepAccount'
import StepEmailVerification from './steps/StepEmailVerification'
import StepExperience from './steps/StepExperience'
import StepResume from './steps/StepResume'
import SocialSignUpButtons from './SocialSignUpButtons'
import { IoChevronBack } from 'react-icons/io5'

const SignUpPage = () => {
	const [currentStep, setCurrentStep] = useState<string>('ACCOUNT_INFO')
	const [registeredEmail, setRegisteredEmail] = useState<string>('')

	useEffect(() => {
		// oldingi stepni tekshiramiz
		const storedStep = localStorage.getItem('registrationStep')
		const emailVerified = localStorage.getItem('emailVerified')
		const storedEmail = localStorage.getItem('registeredEmail')

		if (storedEmail) setRegisteredEmail(storedEmail)

		// Agar email tasdiqlanmagan bo‘lsa, email verification stepga yo'naltiramiz
		if (emailVerified === 'false') {
			setCurrentStep('EMAIL_VERIFICATION')
		} else if (storedStep) {
			setCurrentStep(storedStep)
		}
	}, [])

	const handleNext = (nextStep: string) => {
		setCurrentStep(nextStep)
		localStorage.setItem('registrationStep', nextStep)
	}

	const handleBack = (prevStep: string) => {
		setCurrentStep(prevStep)
		localStorage.setItem('registrationStep', prevStep)
	}

	return (
		<div className='flex h-screen bg-white'>
			<SignUpBanner />

			<div className='flex-1 h-screen overflow-y-auto'>
				<div className='max-w-[600px] mx-auto py-10 px-5'>
					<Link
						href='/'
						className='w-9 h-9 bg-[#EBEFFA] rounded-[16px] flex items-center justify-center'
					>
						<IoChevronBack className='text-xl text-[#99A7C4]' />
					</Link>
					<h1 className='text-[#282F3D] text-[28px] font-bold mt-2'>
						Apply to join Talent bridge
					</h1>
					<p className='text-[#697696] mt-2 text-[16px]'>
						Discover exciting remote roles at the world's best companies...
					</p>

					<SignUpSteps currentStep={currentStep} />

					{/* Steps */}
					{currentStep === 'ACCOUNT_INFO' && (
						<StepAccount
							onNext={email => {
								setRegisteredEmail(email)
								localStorage.setItem('registeredEmail', email)
								localStorage.setItem('emailVerified', 'false')
								handleNext('EMAIL_VERIFICATION')
							}}
						/>
					)}

					{currentStep === 'EMAIL_VERIFICATION' && (
						<StepEmailVerification
							email={registeredEmail}
							onNext={() => {
								localStorage.setItem('emailVerified', 'true')
								handleNext('PROFESSIONAL_INFO')
							}}
							onBack={() => handleBack('ACCOUNT_INFO')}
						/>
					)}

					{currentStep === 'PROFESSIONAL_INFO' && (
						<StepExperience
							onNext={() => handleNext('RESUME_UPLOAD')}
							onBack={() => handleBack('EMAIL_VERIFICATION')}
						/>
					)}

					{currentStep === 'RESUME_UPLOAD' && (
						<StepResume onBack={() => handleBack('PROFESSIONAL_INFO')} />
					)}

					{/* Social sign up faqat ACCOUNT_INFO da */}
					{currentStep === 'ACCOUNT_INFO' && <SocialSignUpButtons />}

					{currentStep === 'ACCOUNT_INFO' && (
						<div className='text-center mt-4 text-[14px]'>
							<span className='text-[#697696]'>Already have an account?</span>{' '}
							<Link
								href='/talent/login'
								className='text-[#07B012] font-semibold hover:underline'
							>
								Sign in
							</Link>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default SignUpPage
