'use client'

import React from 'react'
import { FaCheckCircle, FaClock, FaExclamationTriangle } from 'react-icons/fa'

interface Stage {
	id: string
	title: string
	difficulty?: string
	status?: 'completed' | 'current' | 'upcoming'
	timeLimitMinutes?: number
}

interface AssessmentModalProps {
	isOpen: boolean
	onClose: () => void
	title: string
	stages: Stage[]
	onStart: () => void
	nextStage?: Stage | null
}

const AssessmentsModal: React.FC<AssessmentModalProps> = ({
	isOpen,
	onClose,
	title,
	stages,
	onStart,
	nextStage,
}) => {
	if (!isOpen) return null

	const completedStages = stages.filter(stage => stage.status === 'completed')
	const currentStage = stages.find(stage => stage.status === 'current')
	const stageToStart = currentStage || nextStage

	return (
		<div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6'>
			<div
				className='
          bg-white rounded-2xl sm:rounded-3xl 
          px-5 py-6 sm:px-8 sm:py-10 
          w-full max-w-md sm:max-w-lg md:max-w-2xl 
          text-center shadow-xl space-y-6 sm:space-y-8
        '
			>
				<h2 className='text-xl sm:text-2xl font-semibold text-[#282F3D]'>
					{title}
				</h2>

				{stageToStart && (
					<div className='bg-blue-50 border border-blue-200 rounded-xl p-4'>
						<div className='flex items-center gap-3'>
							<FaClock className='text-blue-600 text-lg' />
							<div className='text-left'>
								<p className='text-blue-800 font-medium'>
									{currentStage ? 'Continue with:' : 'Start with:'}
								</p>
								<p className='text-blue-900'>
									{stageToStart.title}
									{stageToStart.timeLimitMinutes && (
										<span className='text-blue-600 ml-2'>
											({stageToStart.timeLimitMinutes} minutes)
										</span>
									)}
								</p>
							</div>
						</div>
					</div>
				)}

				<ul className='space-y-3 sm:space-y-4 text-left'>
					<li className='flex items-center gap-3 bg-[#F4F6FC] border border-[#E2E6F5] rounded-xl px-3 py-2 sm:px-4 sm:py-3'>
						<FaCheckCircle className='text-[#07B012] text-lg sm:text-xl' />
						<span className='text-[#282F3D] text-sm sm:text-base font-medium'>
							Completed: {completedStages.length} of {stages.length} stages
						</span>
					</li>
					<li className='flex items-center gap-3 bg-[#F4F6FC] border border-[#E2E6F5] rounded-xl px-3 py-2 sm:px-4 sm:py-3'>
						<FaCheckCircle className='text-[#07B012] text-lg sm:text-xl' />
						<span className='text-[#282F3D] text-sm sm:text-base font-medium'>
							You must complete each stage to unlock the next one
						</span>
					</li>
					{stageToStart?.timeLimitMinutes && (
						<li className='flex items-center gap-3 bg-[#F4F6FC] border border-[#E2E6F5] rounded-xl px-3 py-2 sm:px-4 sm:py-3'>
							<FaExclamationTriangle className='text-orange-500 text-lg sm:text-xl' />
							<span className='text-[#282F3D] text-sm sm:text-base font-medium'>
								Time limit: {stageToStart.timeLimitMinutes} minutes per stage
							</span>
						</li>
					)}
				</ul>

				<div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
					<button
						className='w-full sm:w-1/2 py-2.5 sm:py-3 rounded-xl bg-[#EBEFFA] text-[#282F3D] text-sm sm:text-base font-medium'
						onClick={onClose}
					>
						Back
					</button>
					<button
						className='w-full sm:w-1/2 py-2.5 sm:py-3 rounded-xl bg-[#07B012] text-white text-sm sm:text-base font-medium'
						onClick={onStart}
					>
						{currentStage ? 'Continue Assessment' : 'Start Assessment'}
					</button>
				</div>
			</div>
		</div>
	)
}

export default AssessmentsModal
