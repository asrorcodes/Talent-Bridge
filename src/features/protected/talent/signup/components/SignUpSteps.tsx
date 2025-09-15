'use client'
import React from 'react'

interface Step {
	key: string
	label: string
}

interface SignUpStepsProps {
	currentStep: string
}

const steps: Step[] = [
	{ key: 'ACCOUNT_INFO', label: 'Account' },
	{ key: 'PROFESSIONAL_INFO', label: 'Experience' },
	{ key: 'RESUME_UPLOAD', label: 'Resume' },
]

const getStageCircleStyle = (stepKey: string, currentStepKey: string) => {
	const stepIndex = steps.findIndex(s => s.key === stepKey)
	const currentIndex = steps.findIndex(s => s.key === currentStepKey)

	if (stepIndex < currentIndex) return 'bg-[#07B012] text-white'
	if (stepIndex === currentIndex) return 'bg-[#D6F3DD] text-[#07B012]'
	return 'bg-[#E2E6F5] text-[#697696]'
}

const SignUpSteps: React.FC<SignUpStepsProps> = ({ currentStep }) => {
	return (
		<div className='flex items-center py-6'>
			{steps.map((step, idx) => (
				<React.Fragment key={step.key}>
					<div className='flex items-center gap-3'>
						<div
							className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
								step.key,
								currentStep
							)}`}
						>
							{idx + 1}
						</div>
						<div>
							<p className='text-sm text-[#697696]'>Step {idx + 1}</p>
							<p className='pt-1 text-base font-medium text-[#282F3D]'>
								{step.label}
							</p>
						</div>
					</div>
					{idx !== steps.length - 1 && (
						<div className='flex-1 mx-2 h-0 border-t-2 border-dashed border-[#E2E6F5]' />
					)}
				</React.Fragment>
			))}
		</div>
	)
}

export default SignUpSteps
