import axiosInstance from '@/shared/api/axiosInstance'

// Get all chats
export const getTalentChats = (params: { page: number; size: number }) => {
	return axiosInstance.get(`/v1/chats/talent`, { params })
}
