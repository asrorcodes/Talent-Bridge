'use client'

import React from 'react'
import { getStageStatus, getTypeDisplayName } from '../utils/assessmentUtils'
import { AssessmentStage } from '../types/assessment'

interface StageProgressProps {
	stages: AssessmentStage[]
}

export const StageProgress: React.FC<StageProgressProps> = ({ stages }) => {
	const sortedStages = [...stages].sort((a, b) => a.orderIndex - b.orderIndex)

	return (
		<div className='flex flex-wrap gap-3 items-center justify-between w-full'>
			{sortedStages.map((stage, index) => {
				const status = getStageStatus(stage)
				const isActive = status === 'in-progress'
				const isCompleted = status === 'completed'

				return (
					<React.Fragment key={stage.id}>
						{/* Stage item */}
						<div className='flex gap-3 items-center text-center relative'>
							{/* Number circle */}
							<div
								className={`w-6 h-6 flex items-center justify-center rounded-full border-2 transition-all duration-300
									${
										isCompleted
											? 'bg-green-600 text-white border-green-600'
											: isActive
											? 'border-green-500 text-green-600 bg-green-50'
											: 'border-slate-300 text-slate-400'
									}
								`}
							>
								<span className='text-sm font-medium'>{index + 1}</span>
							</div>

							{/* Stage info */}
							<div className=' text-sm text-start'>
								<p className='text-slate-500'>Stage {index + 1}</p>
								<p className='text-slate-800 font-medium'>
									{stage.difficulty} •{' '}
									{getTypeDisplayName(stage.type) || stage.type}
								</p>
							</div>
						</div>

						{/* Dashed divider line */}
						{index < sortedStages.length - 1 && (
							<div
								className={`flex-1 border-t-2 border-dashed mx-4 max-md:hidden ${
									isCompleted ? 'border-green-500' : 'border-slate-300'
								}`}
							/>
						)}
					</React.Fragment>
				)
			})}
		</div>
	)
}
