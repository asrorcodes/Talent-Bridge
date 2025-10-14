import axiosInstance from '@/shared/api/axiosInstance'

export interface University {
	id: number
	name: string
	website?: string
	logoUrl?: string
	location?: string
	countryName?: string
	isVerified?: boolean
}

export interface UniversitiesResponse {
	success: boolean
	message: string
	data: University[]
}

// GET /universities/search
export const searchUniversitiesApi = async (
	query: string
): Promise<University[]> => {
	if (!query) return []
	const { data } = await axiosInstance.get<UniversitiesResponse>(
		'/universities/search',
		{
			params: { query },
		}
	)
	return data.data
}
