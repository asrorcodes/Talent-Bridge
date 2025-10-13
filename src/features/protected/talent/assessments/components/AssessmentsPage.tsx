'use client'

import React, { useState } from 'react'
import { useAssessments } from '../hooks/useAssessments'
import { AssessmentTabs } from './AssessmentTabs'
import { AssessmentTab } from '../types/assessment'

const AssessmentsPage: React.FC = () => {
	const [activeTab, setActiveTab] = useState<AssessmentTab>('new')
	const { categorizedAssessments, isLoading, error } = useAssessments()

	if (isLoading) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-gray-50'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto'></div>
					<p className='mt-4 text-gray-600'>Loading assessments...</p>
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-gray-50'>
				<div className='text-center'>
					<div className='text-red-500 mb-4'>
						<svg
							className='mx-auto h-12 w-12'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
							/>
						</svg>
					</div>
					<h3 className='text-lg font-semibold text-gray-900 mb-1'>
						Error loading assessments
					</h3>
					<p className='text-gray-500 max-w-sm mx-auto mb-4'>
						{(error as Error).message}
					</p>
					<button
						onClick={() => window.location.reload()}
						className='bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-5 rounded-lg shadow transition-all'
					>
						Try Again
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className='w-full space-y-6'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
				<h1 className='text-2xl  font-bold text-gray-900'>My Assessments</h1>
			</div>

			{/* Tabs Section */}
			<div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
				<AssessmentTabs
					categorizedAssessments={categorizedAssessments}
					activeTab={activeTab}
					onTabChange={setActiveTab}
				/>
			</div>
		</div>
	)
}

export default AssessmentsPage
