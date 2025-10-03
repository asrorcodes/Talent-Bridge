import axiosInstance from '@/shared/api/axiosInstance'

export interface Role {
	id: number
	name: string
	description: string
}

export interface Profile {
	firstName: string
	lastName: string
	email: string
	profileImageUrl: string | null
	roles: Role[]
	userId?: number
}

export const fetchProfile = async (): Promise<Profile> => {
	const res = await axiosInstance.get('/talent/profile')
	return res.data.data
}
