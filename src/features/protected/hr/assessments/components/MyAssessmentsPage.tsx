'use client'

import React, { useState } from 'react'
import AssessmentTabs from './AssessmentTabs'
import AssessmentList from './AssessmentList'

const MyAssessmentsPage = () => {
	const [activeTab, setActiveTab] = useState('Active')

	return (
		<div className='bg-[#FFFFFF] p-5 shadow-[0px_0px_1px_0px_#1C293D14] rounded-2xl'>
			<h1 className='<p class="font-inter font-bold text-[24px] leading-[32px] tracking-[0] text-[#282F3D] mb-4'>
				My Assessments
			</h1>
			<AssessmentTabs activeTab={activeTab} setActiveTab={setActiveTab} />
			<AssessmentList activeTab={activeTab} />
		</div>
	)
}

export default MyAssessmentsPage
