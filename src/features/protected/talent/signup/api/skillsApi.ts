import axiosInstance from '@/shared/api/axiosInstance'

export type Skill = {
	id: number
	name: string
	description: string
	adminApproved: boolean
}

export const fetchSkills = async (query: string): Promise<Skill[]> => {
	const res = await axiosInstance.get(`/public/skills/search?query=${query}`)
	return res.data.data
}
