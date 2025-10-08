import axiosInstance from '@/shared/api/axiosInstance'

export type VerifyEmailPayload = {
	verificationCode: string
}

export const verifyEmail = async (data: VerifyEmailPayload) => {
	const res = await axiosInstance.post('/auth/verify-email', data)
	return res.data
}

export const resendVerification = async () => {
	const res = await axiosInstance.post('/auth/resend-verification')
	return res.data
}
