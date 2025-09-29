import axiosInstance from '@/shared/api/axiosInstance'

export interface Stage {
	id: string
	type: string
	score: number | null
	typeDisplayName?: string
	difficulty?: string
	difficultyDisplayName?: string
	completed: boolean
	orderIndex?: number
	timeLimitMinutes?: number
	startTime?: string | null
	endTime?: string | null
}

export interface AssignedUser {
	firstName?: string
}

export interface Assessment {
	id: string
	name: string
	jobTitle: string
	roleName: string | null
	type: string
	typeDisplayName?: string
	deadline?: string
	stages: Stage[]
	assignedUsers?: AssignedUser[]
	totalScore?: number | null
	createdAt?: string
	updatedAt?: string
}

export const getAssessments = async (): Promise<Assessment[]> => {
	const res = await axiosInstance.get('/talent/assessments')
	return res.data.data
}
