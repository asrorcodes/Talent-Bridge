import axiosInstance from '@/shared/api/axiosInstance'

export type Step2Payload = {
	roleId: number
	yearsOfExperience: number
	englishLevel: string
	skillIds: number[]
	customSkills: string[]
}

export const registerStep2 = async (data: Step2Payload) => {
	const res = await axiosInstance.post('/auth/talent/register/step2', data)
	localStorage.setItem('accessToken', res.data.data.accessToken)
	return res.data
}
