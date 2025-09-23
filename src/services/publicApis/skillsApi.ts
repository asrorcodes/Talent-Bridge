import axiosInstance from '@/shared/api/axiosInstance'

export const getSkills = async () => {
	const res = await axiosInstance.get('/public/skills')
	return res.data.data
}
