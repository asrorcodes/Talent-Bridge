import axiosInstance from '@/shared/api/axiosInstance'

export type Role = {
	id: number
	name: string
	description: string
}

export const fetchRoles = async (query: string): Promise<Role[]> => {
	const res = await axiosInstance.get(`/public/roles/search?query=${query}`)
	return res.data.data
}
