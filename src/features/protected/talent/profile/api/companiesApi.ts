import axiosInstance from '@/shared/api/axiosInstance'

export interface Company {
	id: number
	name: string
	logoUrl?: string
	website?: string
	description?: string
	industry?: string
	location?: string
	isVerified?: boolean
}

export interface CompaniesResponse {
	success: boolean
	message: string
	data: Company[]
}

export const searchCompaniesApi = async (query: string): Promise<Company[]> => {
	if (!query) return []
	const { data } = await axiosInstance.get<CompaniesResponse>(
		`/companies/search`,
		{
			params: { query, limit: 10 },
		}
	)
	return data.data
}
