import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchProfile, Profile, updateProfile } from '../api/profileApi'

export const useProfile = () => {
	return useQuery<Profile, Error>({
		queryKey: ['profile'],
		queryFn: fetchProfile,
		staleTime: 5 * 60 * 1000,
		retry: 1,
	})
}

export const useUpdateProfile = () => {
	const queryClient = useQueryClient()

	return useMutation<Profile, Error, Partial<Profile>>({
		mutationFn: updateProfile,
		onSuccess: data => {
			queryClient.setQueryData(['profile'], data)
		},
		onError: error => {
			console.error('Profile update failed:', error)
		},
	})
}
