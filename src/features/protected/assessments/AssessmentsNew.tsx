import React from 'react'
import appleLogo from '@/assets/icons/apple-logo.png'
import { AssessmentCard } from '..'

const baseAssessment = {
	logo: appleLogo.src,
	position: 'Assessment for Frontend Developer',
	company: 'LLC "Apple"',
	location: 'Cupertino, California',
	statusBadge: 'New',
	statusBadgeRole: 'new',
	stages: [
		{
			title: 'Stage 1',
			description: 'Medium • Theory Test',
			status: 'current',
		},
		{
			title: 'Stage 2',
			description: 'Hard • Practical Challenge',
			status: 'upcoming',
		},
		{ title: 'Stage 3', description: 'Live Interview', status: 'upcoming' },
	],
	type: 'Custom multi-stage',
	deadline: 'July 20, 2025',
	assignedBy: 'Apple',
	difficulty: 'Medium • Theory Test',
	buttonText: 'Start Assessment',
}

const assessments = Array(4).fill(baseAssessment)

const AssessmentsNew = () => {
	return (
		<div className='w-full mt-5 space-y-5'>
			{assessments.map((item, index) => (
				<AssessmentCard
					key={index}
					{...item}
					onAction={() => alert(`Starting assessment ${index + 1}...`)}
				/>
			))}
		</div>
	)
}

export default AssessmentsNew
