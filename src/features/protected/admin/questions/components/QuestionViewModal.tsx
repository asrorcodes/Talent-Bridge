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
			<DialogContent className='w-[1124px] h-[725px] p-6 bg-white rounded-2xl border-t border-slate-200 flex flex-col items-center gap-6 overflow-hidden'>
				<div className='w-[1064px] p-5 bg-white rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 flex flex-col justify-start items-start gap-4'>
					<div className='self-stretch flex flex-col justify-start items-start gap-3'>
						{/* Header */}
						<div className='self-stretch inline-flex justify-end items-start gap-3'>
							<div className='flex-1 self-stretch inline-flex flex-col justify-start items-start gap-0.5'>
								<div className='self-stretch flex flex-col justify-start items-start'>
									<DialogTitle className='self-stretch text-slate-800 text-xl font-semibold leading-7'>
										Question and answers
									</DialogTitle>
								</div>
							</div>
						</div>
						
						{/* Divider */}
						<div className='self-stretch h-px bg-slate-200'></div>
						
						{/* Question and Options */}
						<div className='flex flex-col justify-start items-start gap-5'>
							<div className='w-full bg-white rounded-xl border border-slate-200 flex flex-col justify-start items-start gap-3.5 p-4'>
								<div className='self-stretch flex flex-col justify-start items-start gap-0.5'>
									<div className='self-stretch flex flex-col justify-start items-start'>
										<div className='self-stretch text-slate-800 text-base font-semibold leading-normal'>
											{question.questionText}
										</div>
									</div>
								</div>
								
								{/* Options */}
								<div className='self-stretch flex flex-col justify-start items-start gap-4'>
									{question.options.map((option, index) => (
										<div 
											key={option.id}
											className={`self-stretch inline-flex justify-start items-center gap-1 p-3 rounded-xl border ${
												option.isCorrect 
													? 'bg-green-50 border-green-200' 
													: 'bg-white border-slate-200'
											}`}
										>
											<div className='flex-1 text-slate-800 text-sm font-medium leading-none'>
												{option.optionText}
											</div>
										</div>
									))}
								</div>
							</div>
							
							{/* Correct Answer */}
							<div className='flex justify-start items-center'>
								<span className='text-slate-800 text-sm font-medium leading-tight'>
									Correct answer:{' '}
								</span>
								<span className='text-green-600 text-sm font-medium leading-tight ml-1'>
									{correctAnswer}
								</span>
							</div>
						</div>
					</div>
					
					{/* Metadata Cards */}
					<div className='self-stretch pt-3 rounded-xl flex flex-col justify-start items-start gap-2.5 overflow-hidden'>
						<div className='self-stretch flex flex-col justify-start items-start gap-2.5'>
							{/* Roles Card */}
							<div className='self-stretch px-5 py-4 relative bg-green-600/5 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 flex flex-col justify-start items-start gap-4 overflow-hidden'>
								<div className='self-stretch inline-flex justify-start items-start gap-4'>
									<div className='inline-flex flex-col justify-start items-start gap-4'>
										<div className='flex flex-col justify-start items-start gap-2'>
											<div className='text-slate-500 text-sm font-normal'>
												Role
											</div>
											<div className='text-slate-800 text-base font-medium'>
												{question.roles.map(role => role.name).join(' , ')}
											</div>
										</div>
									</div>
								</div>
								<div className='w-2 h-32 left-[-4px] top-[-30px] absolute bg-gradient-to-b from-green-500 to-green-600 rounded-[10px]' />
							</div>
							
							{/* Difficulty and Source Cards */}
							<div className='self-stretch inline-flex justify-start items-center gap-2.5'>
								{/* Difficulty Card */}
								<div className='flex-1 px-5 py-4 relative bg-green-600/5 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 inline-flex flex-col justify-start items-start gap-4 overflow-hidden'>
									<div className='self-stretch inline-flex justify-start items-start gap-4'>
										<div className='inline-flex flex-col justify-start items-start gap-4'>
											<div className='flex flex-col justify-start items-start gap-2'>
												<div className='text-slate-500 text-sm font-normal'>
													Difficulty
												</div>
												<div className='text-slate-800 text-base font-medium'>
													{getDifficultyText(question.difficultyLevel)}
												</div>
											</div>
										</div>
									</div>
									<div className='w-2 h-32 left-[-4px] top-[-30px] absolute bg-gradient-to-b from-green-500 to-green-600 rounded-[10px]' />
								</div>
								
								{/* Source Card */}
								<div className='flex-1 px-5 py-4 relative bg-green-600/5 rounded-xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] border border-slate-200 inline-flex flex-col justify-start items-start gap-4 overflow-hidden'>
									<div className='self-stretch inline-flex justify-start items-start gap-4'>
										<div className='inline-flex flex-col justify-start items-start gap-4'>
											<div className='flex flex-col justify-start items-start gap-2'>
												<div className='text-slate-500 text-sm font-normal'>
													Source
												</div>
												<div className='text-slate-800 text-base font-medium'>
													{question.generatedByAI ? 'AI' : 'Admin'}
												</div>
											</div>
										</div>
									</div>
									<div className='w-2 h-32 left-[-4px] top-[-30px] absolute bg-gradient-to-b from-green-500 to-green-600 rounded-[10px]' />
								</div>
							</div>
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}