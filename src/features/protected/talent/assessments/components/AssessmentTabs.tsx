'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { AssessmentCard } from './AssessmentCard'
import { Assessment, AssessmentTab } from '../types/assessment'

interface AssessmentTabsProps {
	categorizedAssessments: Record<AssessmentTab, Assessment[]>
	activeTab: AssessmentTab
	onTabChange: (tab: AssessmentTab) => void
}

export const AssessmentTabs: React.FC<AssessmentTabsProps> = ({
	categorizedAssessments,
	activeTab,
	onTabChange,
}) => {
	const tabs: {
		key: AssessmentTab
		label: string
		count: number
		emptyMsg: string
	}[] = [
		{
			key: 'new',
			label: 'New',
			count: categorizedAssessments.new.length,
			emptyMsg: 'No new assessments available',
		},
		{
			key: 'inprogress',
			label: 'In Progress',
			count: categorizedAssessments.inprogress.length,
			emptyMsg: 'No assessments in progress',
		},
		{
			key: 'completed',
			label: 'Completed',
			count: categorizedAssessments.completed.length,
			emptyMsg: 'No completed assessments yet',
		},
	]

	return (
		<div className='w-full'>
			<Tabs
				value={activeTab}
				onValueChange={val => onTabChange(val as AssessmentTab)}
				className='w-full'
			>
				{/* Tabs Header */}
				<TabsList className='bg-[#F4F6FC] rounded-lg flex justify-start p-1 gap-2 flex-wrap'>
					{tabs.map(tab => (
						<TabsTrigger
							key={tab.key}
							value={tab.key}
							className={`px-4 rounded-md text-sm font-medium text-[#697696]
                hover:text-gray-800 transition-all
                data-[state=active]:bg-white data-[state=active]:shadow-sm
                data-[state=active]:text-gray-800 data-[state=active]:font-semibold`}
						>
							{tab.label}
							{tab.count > 0 && (
								<span className='ml-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-semibold rounded-full bg-gray-200 text-gray-700'>
									{tab.count}
								</span>
							)}
						</TabsTrigger>
					))}
				</TabsList>

				{/* Tabs Content */}
				{tabs.map(tab => (
					<TabsContent
						key={tab.key}
						value={tab.key}
						className='mt-6 transition-all duration-300 ease-in-out'
					>
						{categorizedAssessments[tab.key].length === 0 ? (
							<div className='text-center text-gray-500 py-12'>
								<p className='text-lg'>{tab.emptyMsg}</p>
							</div>
						) : (
							<div className='grid grid-cols-1  gap-6'>
								{categorizedAssessments[tab.key].map(assessment => (
									<AssessmentCard
										key={assessment.id}
										assessment={assessment}
										tab={tab.key}
									/>
								))}
							</div>
						)}
					</TabsContent>
				))}
			</Tabs>
		</div>
	)
}
