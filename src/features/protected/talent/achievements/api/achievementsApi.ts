import axiosInstance from '@/shared/api/axiosInstance'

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

export const getMyAchievements = async (): Promise<Achievement[]> => {
	const { data } = await axiosInstance.get('/achievements/my')
	return data.data
}
