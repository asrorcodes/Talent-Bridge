'use client'

import React, { useState, Suspense } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import { FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import { useSearchParams, useRouter } from 'next/navigation'
import { useResetPassword } from '../hooks/useResetPassword'
import LoginBanner from './LoginBanner'

// --- Asosiy page Suspense bilan o'ralgan ---
export default function ResetPasswordPage() {
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<ResetPasswordContent />
		</Suspense>
	)
}

// --- Content ichida searchParams ishlatamiz ---
function ResetPasswordContent() {
	const [newPassword, setNewPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [showNewPassword, setShowNewPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)

	const searchParams = useSearchParams()
	const router = useRouter()
	const token = searchParams.get('token')

	const { mutate, isPending } = useResetPassword()

	const isPasswordValid =
		newPassword.length >= 6 &&
		confirmPassword.length >= 6 &&
		newPassword === confirmPassword

	const handleSubmit = () => {
		if (!token) {
			toast.error('Token topilmadi!')
			return
		}

		mutate(
			{ token, newPassword, confirmPassword },
			{
				onSuccess: () => {
					toast.success('Password reset successfully!')
					setTimeout(() => router.push('/talent/login'), 1500)
				},
				onError: (error: any) => {
					toast.error(error?.message || 'Xatolik yuz berdi!')
				},
			}
		)
	}

	return (
		<div className='flex h-screen bg-white'>
			<Toaster position='top-right' reverseOrder={false} />
			<LoginBanner />

			<div className='flex-1 h-screen overflow-y-auto'>
				<div className='max-w-[600px] mx-auto py-[64px] px-5 flex flex-col justify-between min-h-screen'>
					<div>
						<h2 className='text-[#282F3D] text-[28px] font-[700] mt-[28px]'>
							Create New Password
						</h2>
						<p className='text-[#697696] mt-2 text-[16px]'>
							Enter your new password below and confirm to complete the reset
							process.
						</p>

						<div className='pt-[28px] flex flex-col items-end gap-4 w-full'>
							{/* New Password */}
							<div className='relative w-full'>
								<input
									type={showNewPassword ? 'text' : 'password'}
									placeholder='New password'
									value={newPassword}
									onChange={e => setNewPassword(e.target.value)}
									className='w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 pl-12 focus:outline-[#07B012] placeholder:text-[#697696]'
								/>
								<FaLock
									className='absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]'
									size={18}
								/>
								<div
									className='absolute right-3 top-1/2 -translate-y-1/2 text-[#697696] cursor-pointer'
									onClick={() => setShowNewPassword(!showNewPassword)}
								>
									{showNewPassword ? (
										<FaEyeSlash size={18} />
									) : (
										<FaEye size={18} />
									)}
								</div>
							</div>

							{/* Confirm Password */}
							<div className='relative w-full'>
								<input
									type={showConfirmPassword ? 'text' : 'password'}
									placeholder='Confirm new password'
									value={confirmPassword}
									onChange={e => setConfirmPassword(e.target.value)}
									className='w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 pl-12 focus:outline-[#07B012] placeholder:text-[#697696]'
								/>
								<FaLock
									className='absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]'
									size={18}
								/>
								<div
									className='absolute right-3 top-1/2 -translate-y-1/2 text-[#697696] cursor-pointer'
									onClick={() => setShowConfirmPassword(!showConfirmPassword)}
								>
									{showConfirmPassword ? (
										<FaEyeSlash size={18} />
									) : (
										<FaEye size={18} />
									)}
								</div>
							</div>

							{/* Submit Button */}
							<button
								type='button'
								onClick={handleSubmit}
								disabled={!isPasswordValid || isPending}
								className={`w-full py-3 text-white rounded-[12px] text-[16px] font-medium transition-all duration-300 ${
									isPasswordValid && !isPending
										? 'bg-[#07B012] hover:bg-[#059A10]'
										: 'bg-[#07B01280] cursor-not-allowed'
								}`}
							>
								{isPending ? 'Processing...' : 'Continue'}
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
