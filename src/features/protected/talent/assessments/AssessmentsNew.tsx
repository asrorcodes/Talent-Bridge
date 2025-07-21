'use client'
import React, { useState } from 'react'
import appleLogo from '@/assets/icons/apple-logo.png'
import { AssessmentCard } from '..'
import AssessmentModal from './AssessmentModal'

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
	const [modalOpen, setModalOpen] = useState(false)

	return (
		<div className='w-full mt-5 space-y-5'>
			{assessments.map((item, index) => (
				<AssessmentCard
					key={index}
					{...item}
					onAction={() => setModalOpen(true)}
				/>
			))}
			<AssessmentModal
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
				onStart={() => {
					setModalOpen(false)
					console.log('Assessment started!')
					// yoki navigate qiling yoki boshqa action
				}}
			/>
		</div>
	)
}

export default AssessmentsNew
