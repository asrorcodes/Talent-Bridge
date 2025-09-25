export type AssessmentStatus = 'new' | 'in-progress' | 'completed'

export function getAssessmentStatus(assessment: any): AssessmentStatus {
	const { stages } = assessment
	if (!stages || stages.length === 0) return 'new'

	const allCompleted = stages.every((s: any) => s.completed)
	const someCompleted = stages.some((s: any) => s.completed)

	if (allCompleted) return 'completed'
	if (someCompleted) return 'in-progress'
	return 'new'
}
