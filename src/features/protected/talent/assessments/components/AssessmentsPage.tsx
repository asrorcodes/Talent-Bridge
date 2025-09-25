'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import AssessmentCard from './AssessmentCard'
import { getAssessmentStatus } from '../utils/getAssessmentStatus'
import { useAssessments } from '../hooks/useAssessments'
import { Assessment, Stage } from '../api/assessmentsApi'

type StatusRole = 'new' | 'in-progress' | 'completed'

const AssessmentsPage: React.FC = () => {
	const { data: assessments = [], isLoading, isError } = useAssessments()

	const assessmentsNav: {
		title: string
		value: StatusRole
		emptyMsg: string
	}[] = [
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
	]

	if (isLoading) return <p>Loading...</p>
	if (isError) return <p>Error loading assessments</p>

	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Assessments Dashboard
				</h2>
			</div>

			{/* Tabs */}
			<div className='bg-white mt-6 p-4 rounded-xl shadow-sm'>
				<Tabs defaultValue='new' className='w-full'>
					<TabsList className='bg-[#F4F6FC] rounded-lg flex p-1 justify-start gap-2 flex-wrap'>
						{assessmentsNav.map(item => (
							<TabsTrigger
								key={item.value}
								value={item.value}
								className='px-4 rounded-md text-sm font-medium 
                  text-[#697696] hover:text-gray-800 transition-all
                  data-[state=active]:bg-white data-[state=active]:shadow-md 
                  data-[state=active]:text-gray-800 data-[state=active]:font-semibold'
							>
								{item.title}
							</TabsTrigger>
						))}
					</TabsList>

					{assessmentsNav.map(tab => {
						const filtered = assessments.filter(
							(a: Assessment) => getAssessmentStatus(a) === tab.value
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
									filtered.map((a: Assessment) => (
										<AssessmentCard
											key={a.id}
											id={a.id}
											logo={'/company-logo.png'}
											position={a.jobTitle}
											company={a.roleName}
											location={'Tashkent'}
											statusBadge={tab.title}
											statusBadgeRole={tab.value}
											stages={a.stages.map((s: Stage, i: number) => ({
												id: s.id,
												title: s.typeDisplayName || s.type,
												description: s.difficultyDisplayName || s.difficulty,
												status: s.completed
													? 'completed'
													: i ===
													  a.stages.findIndex((st: Stage) => !st.completed)
													? 'current'
													: 'upcoming',
											}))}
											type={a.typeDisplayName || a.type}
											deadline={a.deadline}
											assignedBy={a.assignedUsers?.[0]?.firstName || 'Admin'}
											difficulty={a.stages?.[0]?.difficultyDisplayName || 'N/A'}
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
