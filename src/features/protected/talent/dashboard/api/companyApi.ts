import axiosInstance from '@/shared/api/axiosInstance'

export type CompanyDetail = {
	id: number
	name: string
	website?: string
	logoUrl?: string
	description?: string
	industry?: string
	location?: string
	isVerified?: boolean
	viewCount?: number
	employeeCount?: string
	foundedYear?: number
	createdAt?: string
	updatedAt?: string
}

export const getCompanyById = async (id: number) => {
	const res = await axiosInstance.get<{
		success: boolean
		message: string
		data: CompanyDetail
	}>(`/companies/${id}`)
	return res.data.data
}
