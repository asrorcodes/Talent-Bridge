import { useMutation } from '@tanstack/react-query'
import { Step2Payload, registerStep2 } from '../api/step2Api'

export const useStep2 = () => {
	return useMutation({
		mutationFn: (data: Step2Payload) => registerStep2(data),
	})
}
