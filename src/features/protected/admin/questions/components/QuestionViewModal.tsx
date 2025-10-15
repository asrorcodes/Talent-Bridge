import React from 'react'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { TestQuestion } from '../api/questionsApi'

interface QuestionViewModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	question: TestQuestion | null
}

export const QuestionViewModal: React.FC<QuestionViewModalProps> = ({
	open,
	onOpenChange,
	question,
}) => {
	if (!question) return null

	const getDifficultyText = (difficulty: string) => {
		switch (difficulty) {
			case 'EASY':
				return 'Easy'
			case 'MEDIUM':
				return 'Medium'
			case 'HARD':
				return 'Hard'
			default:
				return difficulty
		}
	}

	const correctAnswer = question.options.find(opt => opt.isCorrect)?.optionText

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='w-[95vw] max-w-[1124px] h-[90vh] max-h-[725px] p-10 bg-white rounded-2xl border border-slate-200 flex flex-col items-center gap-4 sm:gap-6 overflow-auto'>
				{/* Dialog overlay va background ni to'liq override qilish */}
				<div className='w-full h-full flex flex-col items-center'>
					<div className='w-full max-w-[1064px] p-4 sm:p-5 bg-white rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 flex flex-col justify-start items-start gap-4'>
						<div className='self-stretch flex flex-col justify-start items-start gap-3'>
							{/* Header */}
							<div className='self-stretch inline-flex justify-end items-start gap-3'>
								<div className='flex-1 self-stretch inline-flex flex-col justify-start items-start gap-0.5'>
									<div className='self-stretch flex flex-col justify-start items-start'>
										<DialogTitle className='self-stretch text-slate-800 text-lg sm:text-xl font-semibold leading-6 sm:leading-7'>
											Question and answers
										</DialogTitle>
									</div>
								</div>
							</div>

							{/* Divider */}
							<div className='self-stretch h-px bg-slate-200'></div>

							{/* Question and Options */}
							<div className='flex flex-col justify-start items-start gap-4 sm:gap-5 w-full'>
								<div className='w-full bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start gap-3 sm:gap-3.5 p-3 sm:p-4'>
									<div className='self-stretch flex flex-col justify-start items-start gap-0.5'>
										<div className='self-stretch flex flex-col justify-start items-start'>
											<div className='self-stretch text-slate-800 text-sm sm:text-base font-semibold leading-normal'>
												{question.questionText}
											</div>
										</div>
									</div>

									{/* Options */}
									<div className='self-stretch flex flex-col justify-start items-start gap-3 sm:gap-4'>
										{question.options.map((option, index) => (
											<div
												key={option.id}
												className={`self-stretch inline-flex justify-start items-center gap-1 p-2 sm:p-3 rounded-lg sm:rounded-xl border ${
													option.isCorrect
														? 'bg-green-50 border-green-200'
														: 'bg-white border-slate-200'
												}`}
											>
												<div className='flex-1 text-slate-800 text-xs sm:text-sm font-medium leading-none break-words'>
													{option.optionText}
												</div>
											</div>
										))}
									</div>
								</div>

								{/* Correct Answer */}
								<div className='flex justify-start items-center flex-wrap'>
									<span className='text-slate-800 text-xs sm:text-sm font-medium leading-tight'>
										Correct answer:{' '}
									</span>
									<span className='text-green-600 text-xs sm:text-sm font-medium leading-tight ml-1 break-words'>
										{correctAnswer}
									</span>
								</div>
							</div>
						</div>

						{/* Metadata Cards */}
						<div className='self-stretch pt-3 rounded-xl flex flex-col justify-start items-start gap-2 sm:gap-2.5 overflow-hidden'>
							<div className='self-stretch flex flex-col justify-start items-start gap-2 sm:gap-2.5'>
								{/* Roles Card */}
								<div className='self-stretch px-4 sm:px-5 py-3 sm:py-4 relative bg-green-600/5 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 flex flex-col justify-start items-start gap-3 sm:gap-4 overflow-hidden'>
									<div className='self-stretch inline-flex justify-start items-start gap-3 sm:gap-4'>
										<div className='inline-flex flex-col justify-start items-start gap-3 sm:gap-4'>
											<div className='flex flex-col justify-start items-start gap-1 sm:gap-2'>
												<div className='text-slate-500 text-xs sm:text-sm font-normal'>
													Role
												</div>
												<div className='text-slate-800 text-sm sm:text-base font-medium break-words'>
													{question.roles.map(role => role.name).join(' , ')}
												</div>
											</div>
										</div>
									</div>
									<div className='w-1.5 sm:w-2 h-24 sm:h-32 left-[-3px] sm:left-[-4px] top-[-20px] sm:top-[-30px] absolute bg-gradient-to-b from-green-500 to-green-600 rounded-[8px] sm:rounded-[10px]' />
								</div>

								{/* Difficulty and Source Cards */}
								<div className='self-stretch inline-flex flex-col sm:flex-row justify-start items-stretch sm:items-center gap-2 sm:gap-2.5'>
									{/* Difficulty Card */}
									<div className='flex-1 px-4 sm:px-5 py-3 sm:py-4 relative bg-green-600/5 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 flex flex-col justify-start items-start gap-3 sm:gap-4 overflow-hidden'>
										<div className='self-stretch inline-flex justify-start items-start gap-3 sm:gap-4'>
											<div className='inline-flex flex-col justify-start items-start gap-3 sm:gap-4'>
												<div className='flex flex-col justify-start items-start gap-1 sm:gap-2'>
													<div className='text-slate-500 text-xs sm:text-sm font-normal'>
														Difficulty
													</div>
													<div className='text-slate-800 text-sm sm:text-base font-medium'>
														{getDifficultyText(question.difficultyLevel)}
													</div>
												</div>
											</div>
										</div>
										<div className='w-1.5 sm:w-2 h-24 sm:h-32 left-[-3px] sm:left-[-4px] top-[-20px] sm:top-[-30px] absolute bg-gradient-to-b from-green-500 to-green-600 rounded-[8px] sm:rounded-[10px]' />
									</div>

									{/* Source Card */}
									<div className='flex-1 px-4 sm:px-5 py-3 sm:py-4 relative bg-green-600/5 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 flex flex-col justify-start items-start gap-3 sm:gap-4 overflow-hidden'>
										<div className='self-stretch inline-flex justify-start items-start gap-3 sm:gap-4'>
											<div className='inline-flex flex-col justify-start items-start gap-3 sm:gap-4'>
												<div className='flex flex-col justify-start items-start gap-1 sm:gap-2'>
													<div className='text-slate-500 text-xs sm:text-sm font-normal'>
														Source
													</div>
													<div className='text-slate-800 text-sm sm:text-base font-medium'>
														{question.generatedByAI ? 'AI' : 'Admin'}
													</div>
												</div>
											</div>
										</div>
										<div className='w-1.5 sm:w-2 h-24 sm:h-32 left-[-3px] sm:left-[-4px] top-[-20px] sm:top-[-30px] absolute bg-gradient-to-b from-green-500 to-green-600 rounded-[8px] sm:rounded-[10px]' />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}
