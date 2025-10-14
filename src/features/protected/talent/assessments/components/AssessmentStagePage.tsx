'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
	useAssessmentStage,
	useAssessmentTimer,
	useSubmitStage,
} from '../hooks/useAssessments'
import { StageHeader } from './StageHeader'
import { QuestionCard } from './QuestionCard'
import { ResultModal } from './ResultModal'
import { TimeUpModal } from './TimeUpModal'
import Loading from '@/components/common/Loading'
import AssessmentStageSkeleton from './ui/AssessmentStageSkeleton'

const AssessmentStagePage = () => {
	const router = useRouter()
	const assessmentIdParam = useParams().assessmentId
	if (!assessmentIdParam) {
		return <div>Invalid assessment ID</div>
	}
	const assessmentId = Number(assessmentIdParam)

	const [showResultModal, setShowResultModal] = useState(false)
	const [showTimeUpModal, setShowTimeUpModal] = useState(false)
	const [resultMessage, setResultMessage] = useState('')
	const [stageScore, setStageScore] = useState<number | null>(null)
	const [isStageCompleted, setIsStageCompleted] = useState(false)
	const [assessmentCompleted, setAssessmentCompleted] = useState(false)

	const { data, isLoading, error, refetch } = useAssessmentStage(assessmentId)
	const stage = data?.data

	const stageId = stage?.id ?? 0
	const { mutate: submitStage, isPending: isSubmitting } = useSubmitStage(
		Number(assessmentId),
		stageId
	)

	const [answers, setAnswers] = useState<Record<number, any>>({})

	// Timer hook
	const { isTimeUp } = useAssessmentTimer(
		stage?.timeLimitMinutes || 0,
		stage?.startTime || null
	)

	// Scroll tepaga har safar stageId o'zgarganda
	useEffect(() => {
		window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
	}, [stageId])

	// Vaqt tugaganda avtomatik submit
	useEffect(() => {
		if (isTimeUp && Object.keys(answers).length > 0 && !showResultModal) {
			setShowTimeUpModal(true)
			handleAutoSubmit()
		}
	}, [isTimeUp, answers, showResultModal])

	// Stage o‘zgarganda reset qilish
	useEffect(() => {
		setAnswers({})
		setIsStageCompleted(false)
		setShowResultModal(false)
		setAssessmentCompleted(false)
	}, [stageId])

	const handleAutoSubmit = () => {
		if (stage?.type === 'MULTIPLE_CHOICE') {
			const payload = {
				testAnswers: Object.entries(answers).map(([qId, optId]) => ({
					questionId: Number(qId),
					selectedOptionId: Number(optId),
				})),
			}
			submitStage(payload, {
				onSuccess: handleStageComplete,
			})
		} else if (stage?.type === 'THEORY') {
			const payload = {
				theoryAnswers: Object.entries(answers).map(([qId, text]) => ({
					questionId: Number(qId),
					answerText: String(text),
				})),
			}
			submitStage(payload, {
				onSuccess: handleStageComplete,
			})
		}
	}

	const handleSelectAnswer = (questionId: number, value: any) => {
		setAnswers(prev => ({ ...prev, [questionId]: value }))
	}

	const handleSubmit = () => {
		handleAutoSubmit()
	}

	const handleStageComplete = (res: any) => {
		const score = res?.data?.score ?? 0
		const isCompleted = res?.data?.completed ?? false
		const isAssessmentCompleted = res?.data?.assessmentCompleted ?? false

		setStageScore(score)
		setIsStageCompleted(isCompleted)
		setAssessmentCompleted(isAssessmentCompleted)

		if (score >= 80) setResultMessage(`Excellent! You scored ${score}% 🎉`)
		else if (score >= 50) setResultMessage(`Good job! You scored ${score}% 👍`)
		else setResultMessage(`You scored ${score}%. Keep practicing! 💪`)

		setShowResultModal(true)
		setShowTimeUpModal(false)
	}

	const handleNextStage = () => {
		setShowResultModal(false)
		setAnswers({})
		refetch()
	}

	const handleBackToAssessments = () => {
		router.push('/talent/assessments')
	}

	const handleTimeUpContinue = () => {
		setShowTimeUpModal(false)
		handleNextStage()
	}

	// Loading holati
	if (isLoading) {
		return <AssessmentStageSkeleton />
	}

	// Error holati
	if (error) {
		return (
			<div className='flex justify-center items-center min-h-[60vh] text-center p-6'>
				<p className='text-red-600 text-base sm:text-lg'>
					Error loading assessment stage
				</p>
			</div>
		)
	}

	if (!stage) {
		return (
			<div className='flex justify-center items-center min-h-[60vh] text-center p-6'>
				<p className='text-base sm:text-lg'>No stage data found</p>
			</div>
		)
	}

	// Agar stage allaqachon completed bo‘lsa
	if (stage.completed || stage.assessmentCompleted) {
		return (
			<div className='max-w-2xl mx-auto p-4 sm:p-6'>
				<div className='bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 sm:p-8 text-center'>
					<h1 className='text-2xl sm:text-3xl font-bold text-green-600 mb-4'>
						{stage.assessmentCompleted
							? 'Assessment Completed! 🎉'
							: 'Stage Completed'}
					</h1>

					{stage.score !== null && (
						<div className='mb-6'>
							<p className='text-base sm:text-lg mb-2'>
								Your score for this stage:
							</p>
							<div className='text-3xl sm:text-4xl font-bold text-green-600'>
								{stage.score}%
							</div>
						</div>
					)}

					{stage.assessmentCompleted && (
						<div className='mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg'>
							<p className='text-green-800 dark:text-green-300 font-semibold text-base sm:text-lg'>
								Congratulations! You have completed all stages of this
								assessment.
							</p>
							{stage.totalScore !== null && (
								<p className='text-green-700 dark:text-green-400 mt-2'>
									Final Assessment Score: <strong>{stage.totalScore}%</strong>
								</p>
							)}
						</div>
					)}

					<Button
						onClick={handleBackToAssessments}
						className='bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg'
					>
						Back to Assessments
					</Button>
				</div>
			</div>
		)
	}

	const answeredCount = Object.keys(answers).length
	const totalQuestions = stage.questions?.length || 0
	const isAllQuestionsAnswered = answeredCount === totalQuestions

	return (
		<div className='max-w-4xl mx-auto p-2 sm:p-6'>
			{/* Stage Header */}
			<StageHeader
				stage={stage}
				answeredCount={answeredCount}
				totalQuestions={totalQuestions}
			/>

			{/* Questions */}
			<div className='space-y-4 sm:space-y-6'>
				{stage.questions?.map((question, index) => (
					<QuestionCard
						key={question.id}
						question={question}
						index={index}
						stageType={stage.type}
						answer={answers[question.id]}
						onSelect={handleSelectAnswer}
					/>
				))}
			</div>

			{/* Submit Button */}
			<div className='flex justify-end mt-6 sm:mt-8'>
				<Button
					onClick={handleSubmit}
					disabled={!isAllQuestionsAnswered || isSubmitting || isTimeUp}
					className='bg-green-600 hover:bg-green-700 text-white text-sm sm:text-lg font-medium px-6 sm:px-8 py-2 sm:py-3 rounded-lg min-w-[160px]'
				>
					{isSubmitting
						? 'Submitting...'
						: isTimeUp
						? 'Time Expired'
						: 'Submit Answers'}
				</Button>
			</div>

			{/* Result Modal */}
			<ResultModal
				open={showResultModal}
				onOpenChange={setShowResultModal}
				stageScore={stageScore}
				resultMessage={resultMessage}
				isStageCompleted={isStageCompleted}
				assessmentCompleted={assessmentCompleted}
				onNextStage={handleNextStage}
				onBackToAssessments={handleBackToAssessments}
			/>

			{/* Time Up Modal */}
			<TimeUpModal
				open={showTimeUpModal}
				onOpenChange={setShowTimeUpModal}
				onContinue={handleTimeUpContinue}
			/>

			{/* Submitting overlay */}
			{isSubmitting && (
				<div className='fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50'>
					<div className='bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl flex flex-col items-center space-y-3'>
						<div className='w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin'></div>
						<p className='text-gray-700 dark:text-gray-200 text-lg font-medium'>
							Submitting your answers...
						</p>
					</div>
				</div>
			)}
		</div>
	)
}

export default AssessmentStagePage
