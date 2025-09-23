import axiosInstance from '@/shared/api/axiosInstance'

export interface Country {
	id: number
	name: string
	code: string
}

export const countriesApi = {
	search: async (query: string): Promise<Country[]> => {
		const { data } = await axiosInstance.get('/public/countries/search', {
			params: { query },
		})
		return data.data
	},
}
