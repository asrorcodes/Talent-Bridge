import { Stage } from '../api/assessmentsApi'

export const checkAssessmentDeadline = (deadline?: string): boolean => {
	if (!deadline) return false
	try {
		return new Date(deadline) < new Date()
	} catch {
		return false
	}
}

export const getNextPendingStage = (stages: Stage[]): Stage | null => {
	return stages.find(stage => !stage.completed) || null
}

export const getAssessmentProgress = (stages: Stage[]): number => {
	if (stages.length === 0) return 0
	const completedCount = stages.filter(stage => stage.completed).length
	return Math.round((completedCount / stages.length) * 100)
}
