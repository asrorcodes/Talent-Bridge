'use client'

import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface Props {
	activeTab: string
	setActiveTab: (tab: string) => void
}

const AssessmentTabs: React.FC<Props> = ({ activeTab, setActiveTab }) => {
	return (
		<Tabs
			value={activeTab}
			onValueChange={setActiveTab}
			className='mb-4 bg-[#F4F6FC] rounded-[8px] space-x-2'
		>
			<TabsList>
				<TabsTrigger value='Active' className='h-9'>
					Active
				</TabsTrigger>
				<TabsTrigger value='Completed' className='h-9'>
					Completed
				</TabsTrigger>
				<TabsTrigger value='Draft' className='h-9'>
					Draft
				</TabsTrigger>
			</TabsList>
		</Tabs>
	)
}

export default AssessmentTabs
