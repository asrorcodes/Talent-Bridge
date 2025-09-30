'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import AssessmentCard from './AssessmentCard'
import { useAssessments } from '../hooks/useAssessments'
import {
	getAssessmentStatus,
	getStageStatus,
} from '../utils/getAssessmentStatus'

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

	if (isLoading)
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto'></div>
					<p className='mt-4 text-gray-600'>Loading assessments...</p>
				</div>
			</div>
		)

	if (isError)
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='text-center'>
					<p className='text-red-600'>Error loading assessments</p>
					<p className='text-gray-600 mt-2'>Please try again later</p>
				</div>
			</div>
		)

	return (
		<div className='w-full min-h-screen bg-gray-50 p-4'>
			<div className='bg-white p-6 rounded-2xl shadow-sm'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Assessments Dashboard
				</h2>
				<p className='text-gray-600 mt-2'>
					Manage and complete your assessments
				</p>
			</div>

			<div className='bg-white mt-6 p-4 rounded-xl shadow-sm'>
				<Tabs defaultValue='new' className='w-full'>
					<TabsList className='bg-[#F4F6FC] rounded-lg flex justify-start p-1 gap-2 flex-wrap'>
						{TABS.map(tab => {
							const count = assessments.filter(
								a => getAssessmentStatus(a) === tab.value
							).length

							return (
								<TabsTrigger
									key={tab.value}
									value={tab.value}
									className='px-4 rounded-md text-sm font-medium text-[#697696]
                    hover:text-gray-800 transition-all
                    data-[state=active]:bg-white data-[state=active]:shadow-md
                    data-[state=active]:text-gray-800 data-[state=active]:font-semibold'
								>
									{tab.title} {count > 0 && `(${count})`}
								</TabsTrigger>
							)
						})}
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
									<div className='text-center text-gray-500 py-12'>
										<p className='text-lg'>{tab.emptyMsg}</p>
									</div>
								) : (
									filtered.map(assessment => (
										<AssessmentCard
											key={assessment.id}
											id={assessment.id.toString()}
											logo='/company-logo.png'
											name={assessment.name}
											position={assessment.jobTitle}
											company={assessment.roleName || 'Company'}
											location='Location'
											statusBadge={tab.title}
											statusBadgeRole={tab.value}
											stages={assessment.stages.map((stage, index) => ({
												id: stage.id.toString(),
												title: stage.typeDisplayName || stage.type,
												difficulty:
													stage.difficultyDisplayName || stage.difficulty,
												score: stage.score,
												timeLimitMinutes: stage.timeLimitMinutes,
												startTime: stage.startTime,
												endTime: stage.endTime,
												status: getStageStatus(
													assessment,
													index,
													stage.completed
												),
											}))}
											type={assessment.typeDisplayName || assessment.type}
											deadline={assessment.deadline}
											assignedBy={
												assessment.assignedUsers?.[0]?.firstName || 'System'
											}
											difficulty={
												assessment.stages?.[0]?.difficulty || 'Medium'
											}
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
