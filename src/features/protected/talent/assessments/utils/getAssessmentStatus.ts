import { Assessment } from '../api/assessmentsApi'
import { checkAssessmentDeadline } from './assessmentUtils'

export const getAssessmentStatus = (
	assessment: Assessment
): 'new' | 'in-progress' | 'completed' => {
	// Check if deadline has passed
	if (checkAssessmentDeadline(assessment.deadline)) {
		return 'completed'
	}

	// Check if all stages are completed
	const allStagesCompleted = assessment.stages.every(stage => stage.completed)
	if (allStagesCompleted) {
		return 'completed'
	}

	// Check if any stage is completed (assessment is in progress)
	const anyStageCompleted = assessment.stages.some(stage => stage.completed)
	if (anyStageCompleted) {
		return 'in-progress'
	}

	// Otherwise it's new
	return 'new'
}

export const getStageStatus = (
	assessment: Assessment,
	stageIndex: number,
	stageCompleted: boolean
): 'completed' | 'current' | 'upcoming' => {
	if (stageCompleted) return 'completed'

	// Find the first incomplete stage
	const firstIncompleteIndex = assessment.stages.findIndex(
		stage => !stage.completed
	)

	if (firstIncompleteIndex === -1) {
		return 'completed'
	}

	if (stageIndex === firstIncompleteIndex) {
		return 'current'
	}

	return 'upcoming'
}
