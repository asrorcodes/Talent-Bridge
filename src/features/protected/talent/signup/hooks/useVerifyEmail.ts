import { useMutation } from '@tanstack/react-query'
import {
	VerifyEmailPayload,
	resendVerification,
	verifyEmail,
} from '../api/verifyEmailApi'

export const useVerifyEmail = () => {
	return useMutation({
		mutationFn: (data: VerifyEmailPayload) => verifyEmail(data),
	})
}

export const useResendVerification = () => {
	return useMutation({
		mutationFn: () => resendVerification(),
	})
}
