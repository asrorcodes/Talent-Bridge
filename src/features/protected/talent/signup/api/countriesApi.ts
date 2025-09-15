import axiosInstance from '@/shared/api/axiosInstance'

export type Country = {
	id: number
	name: string
	code: string
}

export const fetchCountries = async (query: string): Promise<Country[]> => {
	const res = await axiosInstance.get(`/public/countries/search?query=${query}`)
	return res.data.data
}
