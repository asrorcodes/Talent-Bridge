import axiosInstance from '@/shared/api/axiosInstance'

export type Step1Payload = {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  countryId: number
}

export const registerStep1 = async (data: Step1Payload) => {
  const res = await axiosInstance.post('/auth/hr/register/step1', data)
  localStorage.setItem('accessToken', res.data.data.accessToken)
  localStorage.setItem('registrationStep', res.data.data.registrationStep)
  return res.data
}