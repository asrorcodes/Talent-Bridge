import axiosInstance from '@/shared/api/axiosInstance'

// Types
export type Company = {
	id: number
	name: string
	website: string
	logoUrl: string
	description: string | null
	industry: string
	location: string
	isVerified: boolean
	viewCount: number | null
	employeeCount: number | null
	foundedYear: number | null
	createdAt: string | null
	updatedAt: string | null
}

export type Achievement = {
	id: number
	certificateName: string
	company: Company
	issuedDate: string
	certificateLink: string
	certificatePdfPath: string
	description: string
	createdAt: string
	updatedAt: string
}

// GET all my achievements
export const getMyAchievements = async (): Promise<Achievement[]> => {
	const { data } = await axiosInstance.get('/achievements/my')
	return data.data
}

// GET achievement by id
export const getAchievementById = async (id: number): Promise<Achievement> => {
	const { data } = await axiosInstance.get(`/achievements/${id}`)
	return data.data
}

// CREATE achievement
export const createAchievement = async (
	formData: FormData
): Promise<Achievement> => {
	const { data } = await axiosInstance.post('/achievements', formData, {
		headers: { 'Content-Type': 'multipart/form-data' },
	})
	return data.data
}

// UPDATE achievement
export const updateAchievement = async (
	id: number,
	formData: FormData
): Promise<Achievement> => {
	const { data } = await axiosInstance.put(`/achievements/${id}`, formData, {
		headers: { 'Content-Type': 'multipart/form-data' },
	})
	return data.data
}

// DELETE achievement
export const deleteAchievement = async (id: number): Promise<void> => {
	await axiosInstance.delete(`/achievements/${id}`)
}
