import React from 'react'

const getStageCircleStyle = (step: number, currentStep: number) => {
	if (step < currentStep) return 'bg-[#07B012] text-white'
	if (step === currentStep) return 'bg-[#D6F3DD] text-[#07B012]'
	return 'bg-[#E2E6F5] text-[#697696]'
}

const SignUpSteps = ({ currentStep }: { currentStep: number }) => {
	const steps = ['Account', 'Experience', 'Resume']

	return (
		<div className='flex items-center py-6'>
			{steps.map((label, idx) => {
				const step = idx + 1
				return (
					<React.Fragment key={step}>
						<div className='flex items-center gap-3'>
							<div
								className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
									step,
									currentStep
								)}`}
							>
								{step}
							</div>
							<div>
								<p className='text-sm text-[#697696]'>Step {step}</p>
								<p className='pt-1 text-base font-medium text-[#282F3D]'>
									{label}
								</p>
							</div>
						</div>
						{step !== steps.length && (
							<div className='flex-1 mx-2 h-0 border-t-2 border-dashed border-[#E2E6F5]' />
						)}
					</React.Fragment>
				)
			})}
		</div>
	)
}

export default SignUpSteps
