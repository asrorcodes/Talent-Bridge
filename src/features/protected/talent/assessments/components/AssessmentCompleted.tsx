import React from 'react'
import appleLogo from '@/assets/icons/apple-logo.png'
import AssessmentCard from './AssessmentCard'

const assessmentData = {
	logo: appleLogo.src,
	position: 'Assessment for Frontend Developer',
	company: 'LLC "Apple"',
	location: 'Cupertino, California',
	statusBadge: '70%',
	statusBadgeRole: 'completed',
	stages: [
		{
			title: 'Stage 1',
			description: 'Medium • Theory Test',
			status: 'completed',
		},
		{
			title: 'Stage 2',
			description: 'Hard • Practical Challenge',
			status: 'completed',
		},
		{ title: 'Stage 3', description: 'Live Interview', status: 'completed' },
	],
	type: 'Custom multi-stage',
	deadline: 'July 20, 2025',
	assignedBy: 'Apple',
	difficulty: 'Medium • Theory Test',
	buttonText: 'Download Report',
}

const completedAssessments = Array(4).fill(assessmentData)

const AssessmentCompleted = () => {
	return (
		<div className='w-full mt-5 space-y-5'>
			{completedAssessments.map((item, index) => (
				<AssessmentCard
					key={index}
					{...item}
					onAction={() =>
						alert(`Downloading report for assessment ${index + 1}`)
					}
					practiceMode={true}
				/>
			))}
		</div>
	)
}

export default AssessmentCompleted
