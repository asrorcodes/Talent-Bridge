'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'

interface QuestionCardProps {
	question: any
	index: number
	stageType: string
	answer: any
	onSelect: (questionId: number, value: any) => void
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
	question,
	index,
	stageType,
	answer,
	onSelect,
}) => {
	return (
		<Card
			key={question.id}
			className='border-l-4 border-l-green-500 w-full mb-4'
		>
			<CardContent className='p-4 sm:p-6'>
				{/* Question header */}
				<div className='flex items-start gap-3 mb-4 flex-wrap'>
					<span className='bg-green-100 text-green-800 rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-medium flex-shrink-0'>
						{index + 1}
					</span>
					<p className='font-medium text-gray-800 text-base sm:text-lg leading-relaxed break-words flex-1'>
						{question.questionText}
					</p>
				</div>

				{/* Multiple choice questions */}
				{stageType === 'MULTIPLE_CHOICE' ? (
					<div className='space-y-2 sm:space-y-3 ml-8 sm:ml-11'>
						{question.options.map((opt: any) => (
							<label
								key={opt.id}
								className='flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors flex-wrap'
							>
								<input
									type='radio'
									name={`q-${question.id}`}
									value={opt.id}
									checked={answer === opt.id}
									onChange={() => onSelect(question.id, opt.id)}
									className='w-4 h-4 text-green-600 focus:ring-green-500 flex-shrink-0'
								/>
								<span className='text-gray-700 text-sm sm:text-base break-words'>
									{opt.optionText}
								</span>
							</label>
						))}
					</div>
				) : (
					/* Theory (written answer) questions */
					<div className='ml-8 sm:ml-11'>
						<textarea
							className='w-full border border-gray-300 rounded-lg p-3 sm:p-4 text-sm sm:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent resize-y min-h-28 sm:min-h-32'
							rows={4}
							placeholder='Write your detailed answer here...'
							value={answer || ''}
							onChange={e => onSelect(question.id, e.target.value)}
						/>
						<p className='text-xs sm:text-sm text-gray-500 mt-2'>
							Provide a comprehensive answer to the question above.
						</p>
					</div>
				)}
			</CardContent>
		</Card>
	)
}
