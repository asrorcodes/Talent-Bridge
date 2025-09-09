import React from 'react'
import appleLogo from '@/assets/icons/apple-logo.png'
import AssessmentCard from './AssessmentCard'

const practiceAssessment = {
	logo: appleLogo.src,
	position: 'Assessment for Frontend Developer',
	company: 'LLC "Apple"',
	location: 'Cupertino, California',
	statusBadge: '70%',
	statusBadgeRole: 'practice',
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
	],
	type: 'Custom multi-stage',
	deadline: 'July 20, 2025',
	assignedBy: 'Apple',
	difficulty: 'Medium • Theory Test',
	buttonActions: [
		{
			text: 'Try Again',
			onClick: () => alert('Retrying...'),
			className:
				'bg-[#F5F6FA] text-[#282F3D] hover:bg-[#e3e4e9] px-5 py-2 rounded-md font-semibold text-sm transition',
		},
		{
			text: 'Start Practice',
			onClick: () => alert('Starting practice...'),
			className:
				'bg-[#07B012] hover:bg-green-700 text-white px-5 py-2 rounded-md font-semibold text-sm transition',
		},
	],
}

const AssessmentPractice = () => {
	const practiceCards = Array(4).fill(practiceAssessment)

	return (
		<div className='w-full mt-5 space-y-5'>
			{practiceCards.map((card, index) => (
				<AssessmentCard key={index} {...card} />
			))}
		</div>
	)
}

export default AssessmentPractice
