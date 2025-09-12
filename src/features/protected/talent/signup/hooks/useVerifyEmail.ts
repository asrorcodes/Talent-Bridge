import { useMutation } from '@tanstack/react-query'
import { VerifyEmailPayload, verifyEmail } from '../api/verifyEmailApi'

export const useVerifyEmail = () => {
	return useMutation({
		mutationFn: (data: VerifyEmailPayload) => verifyEmail(data),
	})
}
