import { useMutation } from '@tanstack/react-query'
import { forgotPassword, ForgotPasswordPayload } from '../api/forgotPasswordApi'

export const useForgotPassword = () => {
	return useMutation({
		mutationFn: (data: ForgotPasswordPayload) => forgotPassword(data),
	})
}
