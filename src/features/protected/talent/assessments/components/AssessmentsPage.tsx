'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import AssessmentCard from './AssessmentCard'
import { fakeAssessments } from '../lib/fakeData'
import { getAssessmentStatus } from '../utils/getAssessmentStatus'

const AssessmentsPage = () => {
	const assessmentsNav = [
		{ title: 'New', value: 'new' },
		{ title: 'In Progress', value: 'in-progress' },
		{ title: 'Completed', value: 'completed' },
	]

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

					{assessmentsNav.map(tab => (
						<TabsContent
							key={tab.value}
							value={tab.value}
							className='space-y-4 mt-4'
						>
							{fakeAssessments
								.filter(a => getAssessmentStatus(a) === tab.value)
								.map(a => (
									<AssessmentCard
										key={a.id}
										id={a.id}
										logo={'/company-logo.png'}
										position={a.jobTitle}
										company={a.roleName}
										location={'Tashkent'}
										statusBadge={tab.title}
										statusBadgeRole={tab.value as any}
										stages={a.stages.map((s, i) => ({
											id: s.id,
											title: s.typeDisplayName,
											description: s.difficultyDisplayName,
											status: s.completed
												? 'completed'
												: i === a.stages.findIndex(st => !st.completed)
												? 'current'
												: 'upcoming',
										}))}
										type={a.typeDisplayName}
										deadline={a.deadline}
										assignedBy={a.assignedUsers?.[0]?.firstName || 'Admin'}
										difficulty={a.stages?.[0]?.difficultyDisplayName || 'N/A'}
									/>
								))}
						</TabsContent>
					))}
				</Tabs>
			</div>
		</div>
	)
}

export default AssessmentsPage
