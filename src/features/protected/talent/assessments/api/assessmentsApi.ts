import axiosInstance from '@/shared/api/axiosInstance'

export interface Stage {
	id: string
	type: string
	score: number
	typeDisplayName?: string
	difficulty?: string
	difficultyDisplayName?: string
	completed: boolean
	orderIndex?: number
}

export interface AssignedUser {
	firstName?: string
}

export interface Assessment {
	id: string
	name: string
	jobTitle: string
	roleName: string
	type: string
	typeDisplayName?: string
	deadline?: string
	stages: Stage[]
	assignedUsers?: AssignedUser[]
}

export const getAssessments = async (): Promise<Assessment[]> => {
	const res = await axiosInstance.get('/talent/assessments')
	return res.data.data
}
