'use client'
import React, { useState } from 'react'
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { useLogin } from '../hooks/useLogin'

const LoginForm = ({ goToForgot }: { goToForgot: () => void }) => {
	const router = useRouter()
	const { mutate: loginMutate, isPending, error } = useLogin()

	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [showPassword, setShowPassword] = useState(false)

	const isFormValid = email.trim() !== '' && password.trim() !== ''

	const validateEmail = (email: string) =>
		/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		if (!validateEmail(email)) {
			toast.error('Invalid email format!')
			return
		}

		if (password.trim().length < 6) {
			toast.error('Password must be at least 6 characters!')
			return
		}

		loginMutate(
			{ email, password },
			{
				onSuccess: () => {
					toast.success('Login successful!')
					router.push('/talent/dashboard')
				},
				onError: (err: any) => {
					toast.error(err?.response?.data?.message || 'Login failed!')
				},
			}
		)
	}

	return (
		<form
			onSubmit={handleSubmit}
			className='pt-[28px] w-full flex flex-col gap-64'
		>
			<div className='flex flex-col items-end gap-4'>
				{/* Email */}
				<div className='relative w-full'>
					<input
						type='email'
						placeholder='Enter your email'
						value={email}
						onChange={e => setEmail(e.target.value)}
						className='w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 pl-12 
                   focus:outline-none focus:ring-2 focus:ring-[#07B012] placeholder:text-[#697696]'
					/>
					<FaEnvelope
						className='absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]'
						size={18}
					/>
				</div>

				{/* Password */}
				<div className='relative w-full'>
					<input
						type={showPassword ? 'text' : 'password'}
						placeholder='Enter your password'
						value={password}
						onChange={e => setPassword(e.target.value)}
						className='w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 pl-12 pr-12
                   focus:outline-none focus:ring-2 focus:ring-[#07B012] placeholder:text-[#697696]'
					/>
					<FaLock
						className='absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]'
						size={18}
					/>
					<div
						className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#99A7C4]'
						onClick={() => setShowPassword(prev => !prev)}
					>
						{showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
					</div>
				</div>

				{/* Error */}
				{error && (
					<p className='text-red-500 text-sm w-full text-left'>
						{(error as any)?.response?.data?.message}
					</p>
				)}

				{/* Forgot Password */}
				<button
					type='button'
					onClick={goToForgot}
					className='text-[#07B012] font-semibold hover:underline self-end'
				>
					Forgot password?
				</button>
			</div>
			{/* Submit */}
			<button
				type='submit'
				disabled={!isFormValid || isPending}
				className={`w-full py-3 text-white rounded-[12px] font-medium ${
					!isFormValid || isPending
						? 'bg-[#07B01280] cursor-not-allowed'
						: 'bg-[#07B012]'
				}`}
			>
				{isPending ? 'Loading...' : 'Sign in'}
			</button>
		</form>
	)
}

export default LoginForm
