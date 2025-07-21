'use client'

import React, { useState } from 'react'
import {
	AssessmentCompleted,
	AssessmentInProgress,
	AssessmentPractice,
	AssessmentsNew,
} from '..'
const assessmentsNav = [
	{ title: 'New', value: 'new' },
	{ title: 'In Progress', value: 'in-progress' },
	{ title: 'Completed', value: 'completed' },
	{ title: 'Practice', value: 'practice' },
]

const AssessmentsPage = () => {
	const [activeTab, setActiveTab] = useState('new')

	const renderContent = () => {
		switch (activeTab) {
			case 'new':
				return (
					<>
						<AssessmentsNew />
					</>
				)
			case 'in-progress':
				return (
					<>
						<AssessmentInProgress />
					</>
				)
			case 'completed':
				return (
					<>
						<AssessmentCompleted />
					</>
				)
			case 'practice':
				return (
					<>
						<AssessmentPractice />
					</>
				)
			default:
				return null
		}
	}

	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-profile-shadow'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Assessments Dashboard
				</h2>
			</div>

			{/* Navigation */}
			<div className='bg-white mt-6 p-4 rounded-xl shadow-sm'>
				<div className='bg-[#F4F6FC] rounded-lg p-2 flex gap-2 flex-wrap'>
					{assessmentsNav.map(item => (
						<button
							key={item.value}
							onClick={() => setActiveTab(item.value)}
							className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
								activeTab === item.value
									? 'bg-white shadow-md text-gray-800 font-semibold'
									: 'text-[#697696] hover:text-gray-800'
							}`}
						>
							{item.title}
						</button>
					))}
				</div>
				{/* Tab content */}
				{renderContent()}
			</div>
		</div>
	)
}

export default AssessmentsPage
