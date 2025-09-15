'use client'
import React, { useState } from 'react'
import { FaEnvelope } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useForgotPassword } from '../hooks/useForgotPassword'

const ForgotPasswordForm = ({ goToLogin }: { goToLogin: () => void }) => {
	const [email, setEmail] = useState('')
	const trimmed = email.trim()
	const isEmailFilled = Boolean(trimmed)

	const { mutate: sendResetLink, isPending } = useForgotPassword()

	const handleSendLink = () => {
		if (!trimmed) {
			toast.error('Please enter your email!')
			return
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		if (!emailRegex.test(trimmed)) {
			toast.error('Please enter a valid email address!')
			return
		}

		sendResetLink(
			{ email: trimmed },
			{
				onSuccess: res => {
					if (res?.success) {
						toast.success('Password reset link sent to your email!')
						setTimeout(() => {
							goToLogin()
						}, 1500)
					} else {
						toast.error(res?.message || 'Failed to send reset link!')
					}
				},
				onError: (err: any) => {
					toast.error(err?.response?.data?.message || 'Server error!')
				},
			}
		)
	}

	return (
		<div className='pt-[28px] flex flex-col justify-between gap-64  items-end w-full'>
			<div className='relative w-full'>
				<input
					type='email'
					placeholder='Enter your email'
					value={email}
					onChange={e => setEmail(e.target.value)}
					className='w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 pl-12 focus:outline-none focus:ring-2 focus:ring-[#07B012] placeholder:text-[#697696]'
				/>
				<FaEnvelope
					className='absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]'
					size={18}
				/>
			</div>

			{/* Buttons */}
			<div className='flex gap-3 pt-4 w-full'>
				<button
					type='button'
					onClick={goToLogin}
					className='w-1/2 py-3 bg-gray-200 rounded-[12px] font-medium text-[#282F3D] hover:bg-gray-300 transition-all duration-300'
				>
					Back to Login
				</button>
				<button
					type='button'
					onClick={handleSendLink}
					disabled={!isEmailFilled || isPending}
					className={`w-1/2 py-3 rounded-[12px] font-medium text-white transition-all duration-300 ${
						isEmailFilled && !isPending
							? 'bg-[#07B012] hover:bg-[#059A10]'
							: 'bg-[#07B01280] cursor-not-allowed'
					}`}
				>
					{isPending ? 'Sending...' : 'Send reset link'}
				</button>
			</div>
		</div>
	)
}

export default ForgotPasswordForm
