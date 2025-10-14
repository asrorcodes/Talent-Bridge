'use client'

import React from 'react'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface ResultModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	stageScore: number | null
	resultMessage: string
	isStageCompleted: boolean
	assessmentCompleted: boolean
	onNextStage: () => void
	onBackToAssessments: () => void
}

export const ResultModal: React.FC<ResultModalProps> = ({
	open,
	stageScore,
	resultMessage,
	isStageCompleted,
	assessmentCompleted,
	onNextStage,
	onBackToAssessments,
}) => {
	return (
		<Dialog open={open} modal>
			<DialogContent
				className='w-[90%] sm:max-w-md rounded-2xl p-4 sm:p-6'
				onEscapeKeyDown={e => e.preventDefault()}
				onInteractOutside={e => e.preventDefault()}
			>
				<DialogHeader>
					<DialogTitle className='text-center text-lg sm:text-xl font-semibold'>
						{assessmentCompleted ? 'Assessment Completed!' : 'Stage Completed'}
					</DialogTitle>
				</DialogHeader>

				{/* Main content */}
				<div className='text-center py-3 sm:py-4'>
					<div
						className={`text-3xl sm:text-4xl mb-3 sm:mb-4 ${
							(stageScore ?? 0) >= 80
								? 'text-green-600'
								: (stageScore ?? 0) >= 50
								? 'text-yellow-600'
								: 'text-red-600'
						}`}
					>
						{(stageScore ?? 0) >= 80
							? '🎉'
							: (stageScore ?? 0) >= 50
							? '👍'
							: '💪'}
					</div>

					<p className='text-base sm:text-lg font-semibold mb-2 break-words'>
						{resultMessage}
					</p>
					<p className='text-sm sm:text-base text-gray-600 leading-relaxed px-2'>
						{assessmentCompleted
							? 'You have successfully completed all stages of this assessment!'
							: isStageCompleted
							? 'You have successfully completed this stage!'
							: 'Processing your results...'}
					</p>

					{assessmentCompleted && stageScore !== null && (
						<div className='mt-3 sm:mt-4 p-3 sm:p-4 bg-green-50 rounded-lg'>
							<p className='text-green-800 font-semibold text-sm sm:text-base'>
								Final Score:{' '}
								{Math.min(100, Math.max(0, Number(stageScore))).toFixed(1)}%
							</p>
						</div>
					)}
				</div>

				{/* Footer buttons */}
				<DialogFooter className='flex flex-col sm:flex-row gap-2 sm:gap-3'>
					{assessmentCompleted ? (
						<Button
							onClick={onBackToAssessments}
							className='bg-green-600 hover:bg-green-700 w-full sm:flex-1 text-sm sm:text-base py-2'
						>
							Back to Assessments
						</Button>
					) : (
						<Button
							onClick={onNextStage}
							className='bg-green-600 hover:bg-green-700 w-full sm:flex-1 text-sm sm:text-base py-2'
						>
							Next Stage
						</Button>
					)}
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
