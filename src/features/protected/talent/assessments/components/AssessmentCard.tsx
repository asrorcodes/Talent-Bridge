'use client'

import React, { useState } from 'react'
import { formatDate } from '../utils/assessmentUtils'
import { Assessment } from '../types/assessment'
import { Button } from '@/components/ui/button'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { Card, CardContent } from '@/components/ui/card'
import { StageProgress } from './StageProgress'
import { AssessmentModal } from './AssessmentModal'

export const AssessmentCard: React.FC<{
	assessment: Assessment
	tab: 'new' | 'inprogress' | 'completed'
}> = ({ assessment, tab }) => {
	const [open, setOpen] = useState(false)

	const completedStages = assessment.stages.filter(stage => stage.completed)
	const totalStages = assessment.stages.length
	const progressPercentage =
		totalStages > 0 ? (completedStages.length / totalStages) * 100 : 0

	const items = [
		{ label: 'Type', value: assessment.type },
		{ label: 'Deadline', value: formatDate(assessment.deadline) },
		{ label: 'Assigned by', value: assessment.assignedUsers || 'HR' },
		{ label: 'Stages', value: totalStages },
	]

	const handleAction = () => {
		if (tab === 'new' || tab === 'inprogress') {
			setOpen(true) // modalni ochish
		}
	}

	return (
		<>
			{/* CARD */}
			<div className='bg-white border rounded-2xl transition-all duration-200 overflow-hidden'>
				<div className='p-6 space-y-5'>
					{/* Header */}
					<div className='flex justify-between items-start'>
						<div>
							<h3 className='text-lg sm:text-xl font-semibold text-[#282F3D]'>
								{assessment.name}
							</h3>
							<p className='text-sm text-gray-500'>{assessment.jobTitle}</p>
						</div>
						<span
							className={`px-3 py-1 text-xs font-medium rounded-full ${
								tab === 'new'
									? 'bg-blue-100 text-blue-800'
									: tab === 'inprogress'
									? 'bg-yellow-100 text-yellow-800'
									: 'bg-green-100 text-green-800'
							}`}
						>
							{tab === 'new'
								? 'New'
								: tab === 'inprogress'
								? 'In Progress'
								: 'Completed'}
						</span>
					</div>

					<StageProgress stages={assessment.stages} />

					{/* Info grid */}
					<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3'>
						{items.map((item, i) => (
							<Card
								key={i}
								className='relative bg-green-600/5 shadow-sm rounded-xl overflow-hidden'
							>
								<CardContent className='px-4 py-2 flex flex-col gap-1'>
									<p className='text-slate-500 text-sm'>{item.label}</p>
									<p className='text-slate-800 text-base font-medium'>
										{item.value}
									</p>
								</CardContent>
								<div className='absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-green-500 to-green-600 rounded-r-lg' />
							</Card>
						))}
					</div>

					{/* Score if completed */}
					<div className='flex flex-col justify-end items-end'>
						{tab === 'completed' && assessment.totalScore !== null && (
							<div className='flex justify-center pt-4'>
								<div className='w-20 h-20'>
									<CircularProgressbar
										value={Math.min(
											100,
											Math.max(0, Number(assessment.totalScore))
										)}
										text={`${Math.min(
											100,
											Math.max(0, Number(assessment.totalScore))
										).toFixed(1)}%`}
										strokeWidth={10}
										styles={buildStyles({
											pathColor: '#07B012',
											textColor: '#07B012',
											trailColor: '#E5E7EB',
											textSize: '20px',
										})}
									/>
								</div>
							</div>
						)}
						{(tab === 'new' || tab === 'inprogress') && (
							<Button
								className='bg-[#07B012] hover:bg-green-700 text-white text-sm font-medium'
								onClick={handleAction}
							>
								{tab === 'new' ? 'Start Assessment' : 'Continue Assessment'}
							</Button>
						)}
					</div>
				</div>
			</div>

			{/* MODAL */}
			<AssessmentModal
				open={open}
				setOpen={setOpen}
				assessment={assessment}
				tab={tab}
			/>
		</>
	)
}
