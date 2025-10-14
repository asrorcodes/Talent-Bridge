import axiosInstance from '@/shared/api/axiosInstance'

export type TalentStatus = 'READY_TO_OFFERS' | 'CLOSE_TO_OFFERS'

export interface TalentProfile {
	status: TalentStatus
}

export interface ApiResponse<T> {
	success: boolean
	message: string
	data: T
}

export const profileStatusApi = {
	updateStatus: (status: TalentStatus) =>
		axiosInstance.patch<ApiResponse<TalentProfile>>('/talent/profile/status', {
			status,
		}),
}
