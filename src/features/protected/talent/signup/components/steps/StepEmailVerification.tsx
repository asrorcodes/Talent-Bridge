'use client'
import React, { useState, useEffect } from 'react'
import OtpInput from '../OtpInput'
import toast from 'react-hot-toast'
import {
	useResendVerification,
	useVerifyEmail,
} from '../../hooks/useVerifyEmail'
import { Button } from '@/components/ui/button'

interface StepEmailVerificationProps {
	email: string
	onNext: () => void
	onBack: () => void
}

const StepEmailVerification: React.FC<StepEmailVerificationProps> = ({
	email,
	onNext,
	onBack,
}) => {
	const [otp, setOtp] = useState('')
	const [isValid, setIsValid] = useState(false)
	const [resendTimer, setResendTimer] = useState(0)

	const verifyEmailMutation = useVerifyEmail()
	const { mutate: resendCode, isPending: isResending } = useResendVerification()

	// Resend timer countdown
	useEffect(() => {
		let interval: NodeJS.Timeout
		if (resendTimer > 0) {
			interval = setInterval(() => {
				setResendTimer(prev => prev - 1)
			}, 1000)
		}
		return () => clearInterval(interval)
	}, [resendTimer])

	const handleResend = () => {
		if (resendTimer > 0) return

		resendCode(undefined, {
			onSuccess: res => {
				toast.success(res.message || 'Verification code has been resent!')
				setResendTimer(60) // 60 seconds cooldown
			},
			onError: (err: any) => {
				toast.error(err.message?.data?.message || 'An error occurred')
			},
		})
	}

	useEffect(() => {
		setIsValid(otp.trim().length === 6)
	}, [otp])

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		verifyEmailMutation.mutate(
			{ verificationCode: otp },
			{
				onSuccess: () => {
					toast.success('Email verified successfully')
					onNext()
				},
				onError: (error: any) => {
					toast.error(
						error?.response?.data?.message || 'Invalid verification code'
					)
				},
			}
		)
	}

	const formatTime = (seconds: number) => {
		const mins = Math.floor(seconds / 60)
		const secs = seconds % 60
		return `${mins}:${secs.toString().padStart(2, '0')}`
	}

	return (
		<form className='space-y-4 mt-6' onSubmit={handleSubmit}>
			<p className='text-center'>
				Enter the 6-digit code sent to{' '}
				<span className='font-semibold'>{email}</span>
			</p>

			<OtpInput value={otp} onChange={setOtp} length={6} />

			<button
				type='button'
				onClick={handleResend}
				disabled={isResending || resendTimer > 0}
				className={`w-full text-center ${
					isResending || resendTimer > 0
						? 'text-gray-400 cursor-not-allowed'
						: 'text-green-600 hover:text-green-700'
				}`}
			>
				{isResending
					? 'Sending code...'
					: resendTimer > 0
					? `Resend code in ${formatTime(resendTimer)}`
					: 'Resend verification code'}
			</button>

			<button
				type='submit'
				disabled={!isValid || verifyEmailMutation.isPending}
				className={`w-full py-3 rounded-lg text-white ${
					isValid ? 'bg-green-600' : 'bg-green-300'
				}`}
			>
				{verifyEmailMutation.isPending ? 'Verifying...' : 'Verify & Continue'}
			</button>

			<button
				type='button'
				onClick={onBack}
				className='w-full py-3 rounded-lg bg-gray-200 mt-2'
			>
				Back
			</button>
		</form>
	)
}

export default StepEmailVerification
