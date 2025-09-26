'use client'

import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import toast, { Toaster } from 'react-hot-toast'
import { useAssessmentStartByStageId } from '../hooks/useAssessmentStartByStageId'
import { TestAnswer } from '../api/assessmentStartByStageId'

const AssessmentQuizPage: React.FC = () => {
	const { id } = useParams()
	const router = useRouter()
	const assessmentId = Number(id)

	const { stage, loading, remainingTime, setRemainingTime, submitStage } =
		useAssessmentStartByStageId(assessmentId)

	const [current, setCurrent] = useState(0)
	const [selectedOption, setSelectedOption] = useState<number | null>(null)
	const [testAnswers, setTestAnswers] = useState<TestAnswer[]>([])

	// TIMER
	useEffect(() => {
		if (remainingTime <= 0) return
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
	}, [remainingTime])

	if (loading || !stage) return <div className='p-8'>Loading...</div>

	const questions = stage.questions
	const currentQ = questions[current]

	// SAVE answer
	const saveCurrentAnswer = (): boolean => {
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

	// FINISH
	const handleFinish = async () => {
		const ok = saveCurrentAnswer()
		if (!ok) return

		const score = await submitStage(testAnswers)
		if (score !== null) {
			toast.success(`🎉 Your total score: ${score}`, { duration: 3000 })
			setTimeout(() => {
				router.push('/talent/assessments') // ✅ redirect
			}, 2000)
		}
	}

	// Next / Prev
	const handleNext = () => {
		const ok = saveCurrentAnswer()
		if (!ok) return

		if (current < questions.length - 1) {
			setCurrent(prev => prev + 1)
			setSelectedOption(null)
		} else {
			handleFinish()
		}
	}

	const handlePrev = () => {
		if (current > 0) setCurrent(prev => prev - 1)
	}

	const minutes = Math.floor(remainingTime / 60)
	const seconds = remainingTime % 60

	return (
		<div className='max-w-3xl mx-auto py-8 px-4 space-y-6'>
			<Toaster position='top-right' />

			{/* Header */}
			<div className='flex items-center justify-between'>
				<h1 className='text-xl font-semibold'>
					Stage (ID: {stage.id}) — Multiple Choice
				</h1>
				<div className='font-medium text-red-600'>
					⏳ {minutes}:{seconds.toString().padStart(2, '0')}
				</div>
			</div>

			{/* Question */}
			<div className='bg-white rounded-xl shadow p-6 space-y-4'>
				<p className='text-sm text-gray-500'>
					Question {current + 1}/{questions.length}
				</p>
				<h2 className='text-lg font-medium'>{currentQ.questionText}</h2>

				{/* Options */}
				<div className='space-y-3'>
					{currentQ.options?.map(opt => (
						<label
							key={opt.id}
							className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer
                ${
									selectedOption === opt.id
										? 'border-green-500 bg-green-50'
										: 'border-gray-200'
								}`}
						>
							<input
								type='radio'
								checked={selectedOption === opt.id}
								onChange={() => setSelectedOption(opt.id)}
							/>
							{opt.optionText}
						</label>
					))}
				</div>

				{/* Actions */}
				<div className='flex justify-between pt-4'>
					<Button
						variant='outline'
						disabled={current === 0}
						onClick={handlePrev}
					>
						Previous
					</Button>
					<Button
						className='bg-green-600 hover:bg-green-700 text-white'
						onClick={handleNext}
					>
						{current === questions.length - 1 ? 'Finish Stage' : 'Next'}
					</Button>
				</div>
			</div>
		</div>
	)
}

export default AssessmentQuizPage
