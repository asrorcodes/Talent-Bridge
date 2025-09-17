import axiosInstance from '@/shared/api/axiosInstance'

export type ResetPasswordPayload = {
	token: string
	newPassword: string
	confirmPassword: string
}

export const resetPassword = async (payload: ResetPasswordPayload) => {
	const res = await axiosInstance.post('/auth/reset-password', payload)

	if (!res.data.success) {
		throw new Error(res.data.message || 'Password reset failed')
	}

	return res.data
}
