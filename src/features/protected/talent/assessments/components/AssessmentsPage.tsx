'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import AssessmentCard from './AssessmentCard'
import { useAssessments } from '../hooks/useAssessments'
import { getAssessmentStatus } from '../utils/getAssessmentStatus'
import { Assessment } from '../api/assessmentsApi'

const TABS = [
	{ title: 'New', value: 'new', emptyMsg: 'No new assessments available' },
	{
		title: 'In Progress',
		value: 'in-progress',
		emptyMsg: 'No assessments in progress',
	},
	{
		title: 'Completed',
		value: 'completed',
		emptyMsg: 'No completed assessments yet',
	},
] as const

const AssessmentsPage: React.FC = () => {
	const { data: assessments = [], isLoading, isError } = useAssessments()

	if (isLoading) return <p>Loading...</p>
	if (isError) return <p>Error loading assessments</p>

	// ✅ Stage status'ini aniqlash funksiyasi
	const getStageStatus = (
		assessment: Assessment,
		stageIndex: number,
		stageCompleted: boolean
	) => {
		if (stageCompleted) return 'completed'

		const currentStageIndex = assessment.stages.findIndex(st => !st.completed)
		if (stageIndex === currentStageIndex) return 'current'

		return 'upcoming'
	}

	return (
		<div className='w-full'>
			<div className='bg-white p-6 rounded-2xl shadow-sm'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Assessments Dashboard
				</h2>
			</div>

			<div className='bg-white mt-6 p-4 rounded-xl shadow-sm'>
				<Tabs defaultValue='new' className='w-full'>
					<TabsList className='bg-[#F4F6FC] rounded-lg flex justify-start p-1 gap-2 flex-wrap'>
						{TABS.map(tab => (
							<TabsTrigger
								key={tab.value}
								value={tab.value}
								className='px-4 rounded-md text-sm font-medium text-[#697696]
                  hover:text-gray-800 transition-all
                  data-[state=active]:bg-white data-[state=active]:shadow-md
                  data-[state=active]:text-gray-800 data-[state=active]:font-semibold'
							>
								{tab.title}
							</TabsTrigger>
						))}
					</TabsList>

					{TABS.map(tab => {
						const filtered = assessments.filter(
							a => getAssessmentStatus(a) === tab.value
						)

						return (
							<TabsContent
								key={tab.value}
								value={tab.value}
								className='space-y-4 mt-4'
							>
								{filtered.length === 0 ? (
									<p className='text-center text-gray-500 py-6'>
										{tab.emptyMsg}
									</p>
								) : (
									filtered.map(assessment => (
										<AssessmentCard
											key={assessment.id}
											id={assessment.id}
											logo='/company-logo.png'
											name={assessment.name}
											position={assessment.jobTitle}
											company='LLC "Apple"'
											location='Tashkent'
											statusBadge={tab.title}
											statusBadgeRole={tab.value}
											stages={assessment.stages.map((stage, index) => ({
												id: stage.id,
												title: stage.typeDisplayName || stage.type,
												difficulty: stage.difficulty,
												score: stage.score,
												status: getStageStatus(
													assessment,
													index,
													stage.completed
												),
											}))}
											type={assessment.typeDisplayName || assessment.type}
											deadline={assessment.deadline}
											assignedBy={
												assessment.assignedUsers?.[0]?.firstName || 'N/A'
											}
											difficulty={assessment.stages?.[0]?.difficulty || ''}
										/>
									))
								)}
							</TabsContent>
						)
					})}
				</Tabs>
			</div>
		</div>
	)
}

export default AssessmentsPage
