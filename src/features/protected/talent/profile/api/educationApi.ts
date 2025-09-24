import axiosInstance from '@/shared/api/axiosInstance'

export interface EducationPayload {
	universityId: number
	universityName: string
	graduationLevel: string
	fieldOfStudy: string
	gpa?: number
	gpaMax?: number
	startDate: string
	endDate?: string
	isCurrent: boolean
	description?: string
}

// POST
export const addEducationApi = async (payload: EducationPayload) => {
	const { data } = await axiosInstance.post('/talent/education', payload)
	return data
}

// PUT
export const updateEducationApi = async (
	educationId: number,
	payload: EducationPayload
) => {
	const { data } = await axiosInstance.put(
		`/talent/education/${educationId}`,
		payload
	)
	return data
}

// DELETE -
export const deleteEducationApi = async (educationId: number) => {
	const { data } = await axiosInstance.delete(
		`/talent/education/${educationId}`
	)
	return data
}
