'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import AssessmentsNew from './AssessmentsNew'
import AssessmentInProgress from './AssessmentInProgress'
import AssessmentCompleted from './AssessmentCompleted'
import AssessmentPractice from './AssessmentPractice'

const assessmentsNav = [
	{ title: 'New', value: 'new' },
	{ title: 'In Progress', value: 'in-progress' },
	{ title: 'Completed', value: 'completed' },
	{ title: 'Practice', value: 'practice' },
]

const AssessmentsPage = () => {
	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Assessments Dashboard
				</h2>
			</div>

			{/* Tabs Navigation */}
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

					{/* Tab Content */}
					<TabsContent value='new'>
						<AssessmentsNew />
					</TabsContent>
					<TabsContent value='in-progress'>
						<AssessmentInProgress />
					</TabsContent>
					<TabsContent value='completed'>
						<AssessmentCompleted />
					</TabsContent>
					<TabsContent value='practice'>
						<AssessmentPractice />
					</TabsContent>
				</Tabs>
			</div>
		</div>
	)
}

export default AssessmentsPage
