import { useQuery } from '@tanstack/react-query'
import { fetchProfile, Profile } from '../api/profile'

export const useProfile = () => {
	return useQuery<Profile, Error>({
		queryKey: ['profile'],
		queryFn: fetchProfile,
		staleTime: 3000,
		refetchOnWindowFocus: false,
	})
}
