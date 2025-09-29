import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import {
	StageData,
	startAssessmentStage,
	submitAssessmentStage,
	submitTheoryAnswer,
	TestAnswer,
	TheoryAnswer,
	TheorySubmitResponse,
} from '../api/assessmentStartByStageId'

export const useAssessmentStartByStageId = (assessmentId: number | null) => {
	const [stage, setStage] = useState<StageData | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [remainingTime, setRemainingTime] = useState(0)

	useEffect(() => {
		if (!assessmentId) return

		setLoading(true)
		startAssessmentStage(assessmentId)
			.then(data => {
				setStage(data)
				setRemainingTime(
					data.remainingTimeInSeconds || data.timeLimitMinutes * 60
				)
			})
			.catch(err => {
				console.error('Start error:', err)
				setError('Failed to start assessment')
				toast.error('Failed to start assessment')
			})
			.finally(() => setLoading(false))
	}, [assessmentId])

	// === SUBMIT Multiple Choice ===
	const submitMultipleChoiceStage = async (answers: TestAnswer[]) => {
		if (!assessmentId || !stage) return null
		try {
			const res = await submitAssessmentStage(assessmentId, stage.id, answers)
			return res.totalScore
		} catch (err) {
			console.error('Submit error:', err)
			toast.error('Failed to submit answers')
			return null
		}
	}

	// === SUBMIT Theory Answer (Har bir savol uchun) ===
	const submitTheoryQuestion = async (
		answer: TheoryAnswer
	): Promise<number | null> => {
		if (!assessmentId || !stage) return null
		try {
			const res: TheorySubmitResponse = await submitTheoryAnswer(
				assessmentId,
				stage.id,
				answer
			)
			return res.data.score
		} catch (err) {
			console.error('Theory submit error:', err)
			toast.error('Failed to submit theory answer')
			return null
		}
	}

	return {
		stage,
		loading,
		error,
		remainingTime,
		setRemainingTime,
		submitMultipleChoiceStage,
		submitTheoryQuestion,
	}
}
