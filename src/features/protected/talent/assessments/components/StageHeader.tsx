'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { useAssessmentTimer } from '../hooks/useAssessments'

interface StageHeaderProps {
	stage: any
	answeredCount: number
	totalQuestions: number
}

// Matnni chiroyli formatga keltiruvchi funksiya
function formatText(text: string) {
	if (!text) return ''
	return text
		.toLowerCase()
		.split(/[_\s]+/)
		.map(word => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ')
}

export const StageHeader: React.FC<StageHeaderProps> = ({
	stage,
	answeredCount,
	totalQuestions,
}) => {
	const { timeLeft, isTimeUp } = useAssessmentTimer(
		stage.timeLimitMinutes,
		stage.startTime
	)

	const progressPercentage =
		totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0

	return (
		<Card className='mb-6'>
			<CardContent className='p-4 sm:p-6'>
				{/* Title and Info */}
				<div className='flex flex-col sm:flex-row justify-between sm:items-start mb-4 gap-2 sm:gap-0'>
					<div>
						<h1 className='text-lg sm:text-2xl font-semibold text-gray-800 break-words'>
							{formatText(stage.typeDisplayName || stage.type)} Stage
						</h1>
						<p className='text-sm sm:text-base text-gray-600 mt-1'>
							Difficulty:{' '}
							<span className='font-medium'>
								{formatText(stage.difficulty)}
							</span>{' '}
							• Time Limit:{' '}
							<span className='font-medium'>
								{stage.timeLimitMinutes} minutes
							</span>
						</p>
					</div>

					<div className='text-left sm:text-right'>
						{stage.startTime && (
							<p className='text-xs sm:text-sm text-gray-400'>
								Started:{' '}
								{new Date(stage.startTime).toLocaleTimeString([], {
									hour: '2-digit',
									minute: '2-digit',
								})}
							</p>
						)}
					</div>
				</div>

				{/* Time and Progress */}
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4'>
					{/* Time Left */}
					<div
						className={`p-3 sm:p-4 rounded-lg text-center sm:text-left ${
							isTimeUp ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
						}`}
					>
						<p className='text-sm font-medium'>Time Left</p>
						<p
							className={`text-lg sm:text-xl font-bold ${
								isTimeUp ? 'text-red-600' : 'text-blue-600'
							}`}
						>
							{timeLeft}
						</p>
						{isTimeUp && (
							<p className='text-xs sm:text-sm mt-1'>Time has expired!</p>
						)}
					</div>

					{/* Progress */}
					<div className='bg-green-100 text-green-800 p-3 sm:p-4 rounded-lg text-center sm:text-left'>
						<p className='text-sm font-medium'>Progress</p>
						<p className='text-lg sm:text-xl font-bold text-green-600'>
							{answeredCount}/{totalQuestions}
						</p>
						<p className='text-xs sm:text-sm mt-1'>questions answered</p>
					</div>
				</div>

				{/* Progress Bar */}
				<div className='w-full bg-gray-200 rounded-full h-2 sm:h-3'>
					<div
						className='bg-green-600 h-2 sm:h-3 rounded-full transition-all duration-300'
						style={{ width: `${progressPercentage}%` }}
					/>
				</div>
			</CardContent>
		</Card>
	)
}
