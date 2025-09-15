'use client'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import SignUpBanner from './SignUpBanner'
import SignUpSteps from './SignUpSteps'
import StepExperience from './steps/StepExperience'
import StepResume from './steps/StepResume'
import SocialSignUpButtons from './SocialSignUpButtons'
import StepAccount from './steps/StepAccount'

const SignUpPage = () => {
	const [currentStep, setCurrentStep] = useState<string>('ACCOUNT_INFO')

	// LocalStoragedan currentStepni faqat tekshirish
	useEffect(() => {
		const storedStep = localStorage.getItem('registrationStep')
		if (storedStep) setCurrentStep(storedStep)
	}, [])

	const handleNext = (nextStep: string) => setCurrentStep(nextStep)
	const handleBack = (prevStep: string) => setCurrentStep(prevStep)

	return (
		<div className='flex h-screen bg-white'>
			<SignUpBanner />

			<div className='flex-1 h-screen overflow-y-auto'>
				<div className='max-w-[600px] mx-auto py-[64px] px-5'>
					<h1 className='text-[#282F3D] text-[28px] font-bold'>
						Apply to join Talent bridge
					</h1>
					<p className='text-[#697696] mt-2 text-[16px]'>
						Discover exciting remote roles at the world's best companies, join a
						vibrant community, and access exclusive learning opportunities and
						benefits.
					</p>

					{/* Stepper */}
					<SignUpSteps currentStep={currentStep} />

					{/* Dynamic steps */}
					{currentStep === 'ACCOUNT_INFO' && (
						<StepAccount onNext={() => handleNext('PROFESSIONAL_INFO')} />
					)}
					{currentStep === 'PROFESSIONAL_INFO' && (
						<StepExperience
							onNext={() => handleNext('RESUME_UPLOAD')}
							onBack={() => handleBack('ACCOUNT_INFO')}
						/>
					)}
					{currentStep === 'RESUME_UPLOAD' && (
						<StepResume onBack={() => handleBack('PROFESSIONAL_INFO')} />
					)}

					{/* Social sign up faqat ACCOUNT_INFO stepda */}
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
