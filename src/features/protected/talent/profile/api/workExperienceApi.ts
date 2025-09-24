import axiosInstance from '@/shared/api/axiosInstance'

export interface WorkExperiencePayload {
	companyId: number
	jobTitle: string
	startDate: string
	endDate?: string
	isCurrent: boolean
	description?: string
	positionAs?: string
}

// POST
export const addWorkExperienceApi = async (payload: WorkExperiencePayload) => {
	const { data } = await axiosInstance.post('/talent/work-experience', payload)
	return data
}

// PUT
export const updateWorkExperienceApi = async (
	workExperienceId: number,
	payload: WorkExperiencePayload
) => {
	const { data } = await axiosInstance.put(
		`/talent/work-experience/${workExperienceId}`,
		payload
	)
	return data
}

// DELETE
export const deleteWorkExperienceApi = async (id: number) => {
	const { data } = await axiosInstance.delete(`/talent/work-experience/${id}`)
	return data
}
