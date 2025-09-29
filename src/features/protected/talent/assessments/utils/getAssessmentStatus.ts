import { Assessment } from '../api/assessmentsApi'

export type AssessmentStatus = 'new' | 'in-progress' | 'completed'

export function getAssessmentStatus(assessment: Assessment): AssessmentStatus {
	const { stages } = assessment
	if (!stages || stages.length === 0) return 'new'

	const allCompleted = stages.every(s => s.completed)
	const someCompleted = stages.some(s => s.completed)

	if (allCompleted) return 'completed'
	if (someCompleted) return 'in-progress'
	return 'new'
}
