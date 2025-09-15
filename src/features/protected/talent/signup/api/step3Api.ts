import axiosInstance from '@/shared/api/axiosInstance'

export type Step3Payload = {
	resumeFilePath: string
	howDidYouHearAboutUs: string
}

export const registerStep3 = async (data: Step3Payload) => {
	const res = await axiosInstance.post('/auth/talent/register/step3', data)
	localStorage.setItem('accessToken', res.data.data.accessToken)
	localStorage.setItem('registrationStep', res.data.data.registrationStep)
	return res.data
}
