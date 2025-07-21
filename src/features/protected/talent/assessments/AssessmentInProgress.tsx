import React from 'react'
import AssessmentCard from './AssessmentCard'
import appleLogo from '@/assets/icons/apple-logo.png'

const assessments = Array(4).fill({
	logo: appleLogo.src,
	position: 'Assessment for Frontend Developer',
	company: 'LLC "Apple"',
	location: 'Cupertino, California',
	statusBadge: 'In Progress',
	statusBadgeRole: 'inprogress',
	stages: [
		{
			title: 'Stage 1',
			description: 'Medium • Theory Test',
			status: 'completed',
		},
		{
			title: 'Stage 2',
			description: 'Hard • Practical Challenge',
			status: 'current',
		},
		{ title: 'Stage 3', description: 'Live Interview', status: 'upcoming' },
	],
	type: 'Custom multi-stage',
	deadline: 'July 20, 2025',
	assignedBy: 'Apple',
	difficulty: 'Medium • Theory Test',
	buttonText: 'Continue',
})

const AssessmentInProgress = () => {
	return (
		<div className='w-full mt-5 space-y-5'>
			{assessments.map((item, index) => (
				<AssessmentCard
					key={index}
					{...item}
					onAction={() => alert(`Continuing assessment ${index + 1}...`)}
				/>
			))}
		</div>
	)
}

export default AssessmentInProgress
