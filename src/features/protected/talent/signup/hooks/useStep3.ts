import { useMutation } from '@tanstack/react-query'
import { Step3Payload, registerStep3 } from '../api/step3Api'

export const useStep3 = () => {
	return useMutation({
		mutationFn: (data: Step3Payload) => registerStep3(data),
	})
}
