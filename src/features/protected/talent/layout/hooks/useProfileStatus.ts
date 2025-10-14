import { useMutation } from '@tanstack/react-query'
import { profileStatusApi, TalentStatus } from '../api/profileStatusApi'

export const useProfileStatus = () => {
	const mutation = useMutation({
		mutationFn: (status: TalentStatus) => profileStatusApi.updateStatus(status),
		onSuccess: () => {
			console.log('Status updated successfully')
		},
		onError: (err: any) => {
			console.error('Failed to update status', err)
		},
	})

	return mutation
}
