import axiosInstance from '@/shared/api/axiosInstance'

export type ForgotPasswordPayload = {
	email: string
}

export const forgotPassword = async (data: ForgotPasswordPayload) => {
	const res = await axiosInstance.post('/auth/forgot-password', data)
	return res.data
}
