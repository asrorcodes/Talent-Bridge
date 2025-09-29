'use client'

import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import toast, { Toaster } from 'react-hot-toast'
import { useAssessmentStartByStageId } from '../hooks/useAssessmentStartByStageId'
import { TestAnswer, TheoryAnswer } from '../api/assessmentStartByStageId'

const AssessmentQuizPage: React.FC = () => {
	const { id } = useParams()
	const router = useRouter()
	const assessmentId = Number(id)

	const {
		stage,
		loading,
		remainingTime,
		setRemainingTime,
		submitMultipleChoiceStage,
		submitTheoryQuestion,
	} = useAssessmentStartByStageId(assessmentId)

	const [current, setCurrent] = useState(0)
	const [selectedOption, setSelectedOption] = useState<number | null>(null)
	const [theoryAnswer, setTheoryAnswer] = useState<string>('')
	const [testAnswers, setTestAnswers] = useState<TestAnswer[]>([])
	const [submittedTheoryQuestions, setSubmittedTheoryQuestions] = useState<
		Set<number>
	>(new Set())
	const [isSubmitting, setIsSubmitting] = useState(false)

	// TIMER
	useEffect(() => {
		if (remainingTime <= 0 || !stage) return
		const timer = setInterval(() => {
			setRemainingTime(prev => {
				if (prev <= 1) {
					clearInterval(timer)
					handleFinish() // vaqt tugaganda
					return 0
				}
				return prev - 1
			})
		}, 1000)

		return () => clearInterval(timer)
	}, [remainingTime, stage])

	if (loading || !stage) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto'></div>
					<p className='mt-4 text-gray-600'>Loading assessment...</p>
				</div>
			</div>
		)
	}

	const questions = stage.questions
	const currentQ = questions[current]
	const isTheory = stage.type === 'THEORY'
	const isLastQuestion = current === questions.length - 1

	// Joriy savolga javob saqlanganmi?
	const isCurrentQuestionAnswered = isTheory
		? submittedTheoryQuestions.has(currentQ.id)
		: testAnswers.some(a => a.questionId === currentQ.id)

	// Multiple Choice javobini saqlash
	const saveMultipleChoiceAnswer = (): boolean => {
		if (selectedOption === null) {
			toast.error('Please select an answer!')
			return false
		}

		setTestAnswers(prev => {
			const exists = prev.find(a => a.questionId === currentQ.id)
			if (exists) {
				return prev.map(a =>
					a.questionId === currentQ.id
						? { questionId: currentQ.id, selectedOptionId: selectedOption }
						: a
				)
			} else {
				return [
					...prev,
					{ questionId: currentQ.id, selectedOptionId: selectedOption },
				]
			}
		})

		return true
	}

	//  Theory javobini yuborish
	const submitCurrentTheoryAnswer = async (): Promise<boolean> => {
		if (!theoryAnswer.trim()) {
			toast.error('Please write your answer!')
			return false
		}

		setIsSubmitting(true)
		try {
			const score = await submitTheoryQuestion({
				questionId: currentQ.id,
				answerText: theoryAnswer,
			})

			if (score !== null) {
				setSubmittedTheoryQuestions(prev => new Set(prev).add(currentQ.id))
				toast.success(`Answer submitted!`)
				return true
			}
			return false
		} catch (error) {
			toast.error('Failed to submit answer')
			return false
		} finally {
			setIsSubmitting(false)
		}
	}

	//  Keyingi savolga o'tish
	const handleNext = async () => {
		if (isTheory) {
			// Theory: Har bir savolni alohida yuborish
			if (!isCurrentQuestionAnswered) {
				const success = await submitCurrentTheoryAnswer()
				if (!success) return
			}
		} else {
			// Multiple Choice: Faqat lokal saqlash
			const ok = saveMultipleChoiceAnswer()
			if (!ok) return
		}

		if (!isLastQuestion) {
			setCurrent(prev => prev + 1)
			setSelectedOption(null)
			setTheoryAnswer('')
		} else {
			handleFinish()
		}
	}

	//  Oldingi savolga qaytish
	const handlePrev = () => {
		if (current > 0) {
			setCurrent(prev => prev - 1)
			// Oldingi savolning javobini yuklash
			if (!isTheory) {
				const prevAnswer = testAnswers.find(
					a => a.questionId === questions[current - 1].id
				)
				setSelectedOption(prevAnswer?.selectedOptionId || null)
			} else {
				setTheoryAnswer('') // Theory uchun faqat yangi javob yozish
			}
		}
	}

	// Yakunlash
	const handleFinish = async () => {
		if (isTheory) {
			// Theory: Oxirgi savolni yuborish
			if (!isCurrentQuestionAnswered) {
				const success = await submitCurrentTheoryAnswer()
				if (!success) return
			}
			toast.success('All answers submitted! Redirecting...')
		} else {
			// Multiple Choice: Barcha javoblarni yuborish
			const score = await submitMultipleChoiceStage(testAnswers)
			if (score !== null) {
				toast.success(`🎉 Your total score: ${score}`, { duration: 3000 })
			}
		}

		setTimeout(() => {
			router.push('/talent/assessments')
		}, 2000)
	}

	const minutes = Math.floor(remainingTime / 60)
	const seconds = remainingTime % 60

	return (
		<div className='min-h-screen bg-gray-50 py-8 px-4'>
			<div className='max-w-3xl mx-auto space-y-6'>
				<Toaster position='top-right' />

				{/* Header */}
				<div className='bg-white rounded-xl shadow p-6'>
					<div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
						<div>
							<h1 className='text-xl font-semibold text-gray-900'>
								{stage.type === 'THEORY'
									? 'Theory Assessment'
									: 'Multiple Choice Assessment'}
							</h1>
							<p className='text-gray-600 mt-1'>Stage ID: {stage.id}</p>
						</div>
						<div className='bg-red-50 border border-red-200 rounded-lg px-4 py-2'>
							<div className='font-medium text-red-600 text-lg'>
								⏳ {minutes}:{seconds.toString().padStart(2, '0')}
							</div>
							<div className='text-xs text-red-500'>Time remaining</div>
						</div>
					</div>
				</div>

				{/* Progress Bar */}
				<div className='bg-white rounded-xl shadow p-6'>
					<div className='flex justify-between text-sm text-gray-600 mb-2'>
						<span>
							Question {current + 1} of {questions.length}
						</span>
						<span>{Math.round(((current + 1) / questions.length) * 100)}%</span>
					</div>
					<div className='w-full bg-gray-200 rounded-full h-2'>
						<div
							className='bg-green-600 h-2 rounded-full transition-all duration-300'
							style={{ width: `${((current + 1) / questions.length) * 100}%` }}
						></div>
					</div>
				</div>

				{/* Question */}
				<div className='bg-white rounded-xl shadow p-6 space-y-6'>
					<div>
						<p className='text-sm text-gray-500 mb-1'>
							Question {current + 1}/{questions.length}
						</p>
						<h2 className='text-lg font-medium text-gray-900'>
							{currentQ.questionText}
						</h2>
					</div>

					{/* Answer Input */}
					{isTheory ? (
						<div className='space-y-4'>
							<textarea
								value={theoryAnswer}
								onChange={e => setTheoryAnswer(e.target.value)}
								placeholder='Type your answer here...'
								className='w-full h-48 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent'
								disabled={isCurrentQuestionAnswered || isSubmitting}
							/>
							{isCurrentQuestionAnswered && (
								<div className='bg-green-50 border border-green-200 rounded-lg p-3'>
									<p className='text-green-700 text-sm'>✓ Answer submitted</p>
								</div>
							)}
						</div>
					) : (
						<div className='space-y-3'>
							{currentQ.options?.map(opt => (
								<label
									key={opt.id}
									className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-colors
                    ${
											selectedOption === opt.id
												? 'border-green-500 bg-green-50'
												: 'border-gray-200 hover:border-gray-300'
										}`}
								>
									<input
										type='radio'
										checked={selectedOption === opt.id}
										onChange={() => setSelectedOption(opt.id)}
										className='w-4 h-4 text-green-600'
									/>
									<span className='flex-1'>{opt.optionText}</span>
								</label>
							))}
						</div>
					)}

					{/* Actions */}
					<div className='flex justify-between pt-4'>
						<Button
							variant='outline'
							disabled={current === 0 || isSubmitting}
							onClick={handlePrev}
						>
							Previous
						</Button>

						<Button
							className='bg-green-600 hover:bg-green-700 text-white'
							onClick={handleNext}
							disabled={isSubmitting}
						>
							{isSubmitting ? (
								<div className='flex items-center gap-2'>
									<div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white'></div>
									Submitting...
								</div>
							) : isLastQuestion ? (
								'Finish Assessment'
							) : (
								'Next Question'
							)}
						</Button>
					</div>
				</div>

				{/* Info Panel */}
				<div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
					<div className='flex items-start gap-3'>
						<div className='text-blue-600 mt-0.5'>💡</div>
						<div>
							<p className='text-sm text-blue-800'>
								<strong>Note:</strong>{' '}
								{isTheory
									? 'Each theory question is submitted individually when you click "Next Question". You cannot change your answer after submission.'
									: 'Your answers will be submitted all at once when you finish the assessment.'}
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default AssessmentQuizPage
