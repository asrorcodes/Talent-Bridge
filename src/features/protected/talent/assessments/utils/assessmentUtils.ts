import { Assessment, AssessmentTab } from '../types/assessment'

export const categorizeAssessments = (
	assessments: Assessment[]
): Record<AssessmentTab, Assessment[]> => {
	const categorized: Record<AssessmentTab, Assessment[]> = {
		new: [],
		inprogress: [],
		completed: [],
	}

	assessments.forEach(assessment => {
		const completedStages = assessment.stages.filter(
			stage => stage.completed
		).length
		const totalStages = assessment.stages.length

		if (completedStages === 0) {
			categorized.new.push(assessment)
		} else if (completedStages === totalStages) {
			categorized.completed.push(assessment)
		} else {
			categorized.inprogress.push(assessment)
		}
	})

	return categorized
}

export const getStageStatus = (stage: Assessment['stages'][0]) => {
	if (stage.completed) return 'completed'
	if (stage.startTime && !stage.endTime) return 'in-progress'
	return 'not-started'
}

export const formatDate = (dateString: string) => {
	return new Date(dateString).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
	})
}

export const getDifficultyColor = (difficulty: string) => {
	switch (difficulty) {
		case 'EASY':
			return 'text-green-600 bg-green-100'
		case 'MEDIUM':
			return 'text-yellow-600 bg-yellow-100'
		case 'HARD':
			return 'text-red-600 bg-red-100'
		default:
			return 'text-gray-600 bg-gray-100'
	}
}

export const getTypeDisplayName = (type: string) => {
	switch (type) {
		case 'MULTIPLE_CHOICE':
			return 'Multiple Choice'
		case 'THEORY':
			return 'Theory'
		default:
			return type
	}
}
