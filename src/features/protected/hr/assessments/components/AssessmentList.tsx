'use client'

import React from 'react'
import AssessmentCard from './AssessmentCard'

interface Props {
	activeTab: string
}

const AssessmentList: React.FC<Props> = ({ activeTab }) => {
	const assessments = [
		...Array(6).fill({
			title: 'Assessment for Frontend Developer',
			status: 'Active',
			company: 'LLC "Apple"',
			location: 'Cupertino, California',
			description:
				'Comprehensive evaluation of React and JavaScript skills, including detailed measurement of theoretical knowledge, practical coding ability, problem-solving capacity, and overall proficiency level, supported with percentage scores, progress charts, and skill-based breakdowns.',
			created: '15.01.2024',
			due: '15.01.2024',
			participants: 24,
		}),
		...Array(6).fill({
			title: 'Assessment for Frontend Developer',
			status: 'Completed',
			company: 'LLC "Apple"',
			location: 'Cupertino, California',
			description:
				'Comprehensive evaluation of React and JavaScript skills, including detailed measurement of theoretical knowledge, practical coding ability, problem-solving capacity, and overall proficiency level, supported with percentage scores, progress charts, and skill-based breakdowns.',
			created: '15.01.2024',
			due: '15.01.2024',
			participants: 24,
		}),
		...Array(6).fill({
			title: 'Assessment for Frontend Developer',
			status: 'Draft',
			company: 'LLC "Apple"',
			location: 'Cupertino, California',
			description:
				'Comprehensive evaluation of React and JavaScript skills, including detailed measurement of theoretical knowledge, practical coding ability, problem-solving capacity, and overall proficiency level, supported with percentage scores, progress charts, and skill-based breakdowns.',
			created: '15.01.2024',
			due: '15.01.2024',
			participants: 24,
		}),
	]

	const filtered = assessments.filter(a => a.status === activeTab)

	return (
		<div>
			{filtered.map((item, idx) => (
				<AssessmentCard key={idx} {...item} />
			))}
		</div>
	)
}

export default AssessmentList
