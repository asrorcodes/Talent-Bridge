import axiosInstance from '@/shared/api/axiosInstance'

export interface Role {
	id: number
	name: string
	description?: string
}

export const rolesApi = {
	search: async (query: string): Promise<Role[]> => {
		const { data } = await axiosInstance.get('/public/roles/search', {
			params: { query },
		})
		return data.data
	},
}
