import axiosInstance from '@/shared/api/axiosInstance'

export type Company = {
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

export type CompaniesResponse = {
	content: Company[]
	page: number
	size: number
	totalElements: number
	totalPages: number
	first: boolean
	last: boolean
	hasNext: boolean
	hasPrevious: boolean
}

export type ApiResponse<T> = {
	success: boolean
	message: string
	data: T
}

export const getCompanies = async (
	page = 0,
	size = 10
): Promise<CompaniesResponse> => {
	const res = await axiosInstance.get<ApiResponse<CompaniesResponse>>(
		`/companies?page=${page}&size=${size}`
	)
	return res.data.data
}
