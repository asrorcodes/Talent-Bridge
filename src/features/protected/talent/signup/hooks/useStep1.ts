import { useMutation } from '@tanstack/react-query'
import { Step1Payload, registerStep1 } from '../api/step1Api'

export const useStep1 = () => {
	return useMutation({
		mutationFn: (data: Step1Payload) => registerStep1(data),
	})
}
