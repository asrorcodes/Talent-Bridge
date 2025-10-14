import axiosInstance from '@/shared/api/axiosInstance'

export type TalentStatus = 'READY_TO_OFFERS' | 'CLOSE_TO_OFFERS'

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
	status?: TalentStatus
}

export const fetchProfile = async (): Promise<Profile> => {
	const res = await axiosInstance.get('/talent/profile')
	return res.data.data
}
