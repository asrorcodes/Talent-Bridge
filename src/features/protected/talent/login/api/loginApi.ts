import axiosInstance from '@/shared/api/axiosInstance'

export type LoginPayload = {
	email: string
	password: string
}

export const login = async (data: LoginPayload) => {
	const res = await axiosInstance.post('/auth/login', data)

	localStorage.setItem('accessToken', res.data.data.accessToken)
	localStorage.setItem('userType', res.data.data.userType)
	localStorage.setItem('emailVerified', res.data.data.emailVerified)
	// localStorage.setItem('registrationStep', res.data.data.registrationStep)
	localStorage.setItem('user', JSON.stringify(res.data.data.user))

	return res.data
}
