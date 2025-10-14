'use client'
import React, { useState, useEffect } from 'react'
import {
	FaEnvelope,
	FaLock,
	FaMapMarkerAlt,
	FaEye,
	FaEyeSlash,
} from 'react-icons/fa'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { useStep1 } from '../../hooks/useStep1'
import { useCountries } from '../../hooks/useCountries'

interface StepAccountProps {
	onNext: (email: string) => void
}

const StepAccount: React.FC<StepAccountProps> = ({ onNext }) => {
	// --- Form state ---
	const [firstName, setFirstName] = useState('')
	const [lastName, setLastName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [country, setCountry] = useState('')

	// --- UI toggles ---
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const [isFormValid, setIsFormValid] = useState(false)
	const [isDropdownOpen, setIsDropdownOpen] = useState(false)

	// --- Hooks ---
	const step1Mutation = useStep1()
	const { data: countries, isFetching: countriesLoading } =
		useCountries(country)

	// --- Validation ---
	useEffect(() => {
		const isValid =
			firstName.trim() &&
			lastName.trim() &&
			email.trim() &&
			password.trim() &&
			confirmPassword.trim() &&
			country.trim() &&
			password === confirmPassword

		setIsFormValid(Boolean(isValid))
	}, [firstName, lastName, email, password, confirmPassword, country])

	// --- Submit handler ---
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		const countryId = countries?.find(c => c.name === country)?.id || 0

		step1Mutation.mutate(
			{ firstName, lastName, email, password, confirmPassword, countryId },
			{
				onSuccess: () => {
					toast.success('Verification code sent to your email')
					onNext(email)
				},
				onError: (error: any) => {
					const message = error?.response?.data?.message || 'Error occurred'

					if (message.toLowerCase().includes('already registered')) {
						toast.error('Email is already registered. Redirecting to login...')

						// 2 soniya kutib, keyin login sahifasiga o'tkazamiz
						setTimeout(() => {
							window.location.href = '/talent/login'
						}, 2000)

						return
					}

					toast.error(message)
				},
			}
		)
	}

	// --- Reusable input ---
	const renderInput = (
		type: string,
		placeholder: string,
		value: string,
		onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
		Icon?: React.ElementType,
		options?: { isPassword?: boolean; toggleShow?: () => void; show?: boolean }
	) => (
		<div className='relative w-full'>
			<input
				type={options?.isPassword && options.show ? 'text' : type}
				placeholder={placeholder}
				value={value}
				onChange={onChange}
				className={`w-full rounded-[12px] border border-[#E2E6F5] bg-white py-3 px-4 focus:outline-[#07B012] placeholder:text-[#697696] ${
					Icon ? 'pl-12' : ''
				}`}
			/>
			{Icon && (
				<Icon
					className='absolute left-3 top-1/2 -translate-y-1/2 text-[#99A7C4]'
					size={18}
				/>
			)}
			{options?.isPassword && (
				<div
					className='absolute right-3 top-1/2 -translate-y-1/2 text-[#697696] cursor-pointer'
					onClick={options.toggleShow}
				>
					{options.show ? <FaEye size={18} /> : <FaEyeSlash size={18} />}
				</div>
			)}
		</div>
	)

	return (
		<form className='space-y-4 mt-6' onSubmit={handleSubmit}>
			{/* Name fields */}
			<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
				{renderInput('text', 'Enter your first name', firstName, e =>
					setFirstName(e.target.value)
				)}
				{renderInput('text', 'Enter your last name', lastName, e =>
					setLastName(e.target.value)
				)}
			</div>

					{/* Email */}
					{renderInput(
						'email',
						'Enter your email',
						email,
						e => setEmail(e.target.value),
						FaEnvelope
					)}

					{/* Password */}
					{renderInput(
						'password',
						'Password',
						password,
						e => setPassword(e.target.value),
						FaLock,
						{
							isPassword: true,
							toggleShow: () => setShowPassword(!showPassword),
							show: showPassword,
						}
					)}

					{renderInput(
						'password',
						'Confirm password',
						confirmPassword,
						e => setConfirmPassword(e.target.value),
						FaLock,
						{
							isPassword: true,
							toggleShow: () => setShowConfirmPassword(!showConfirmPassword),
							show: showConfirmPassword,
						}
					)}

					{/* Country input */}
					<div className='relative'>
						{renderInput(
							'text',
							'Search for your country',
							country,
							e => {
								setCountry(e.target.value)
								
								setIsDropdownOpen(true) // har typingda ochish
							},
							FaMapMarkerAlt
						)}

						{isDropdownOpen && (
							<ul className='absolute z-20 w-full bg-white border rounded max-h-44 overflow-y-auto mt-1 shadow-md'>
								{countriesLoading ? (
									<li className='flex justify-center py-3'>
										<Loader2 className='animate-spin w-5 h-5 text-green-500' />
									</li>
								) : countries && countries.length > 0 ? (
									countries.map(c => (
										<li
											key={c.id}
											className='px-3 py-2 hover:bg-green-100 cursor-pointer'
											onMouseDown={() => {
												// onClick o‘rniga
												setCountry(c.name)
												setIsDropdownOpen(false)
											}}
										>
											{c.name}
										</li>
									))
								) : (
									<li className='px-3 py-2 text-gray-400'>No results</li>
								)}
							</ul>
						)}
					</div>

					{/* Terms */}
					<p className='text-center text-[12px] text-[#697696] pt-6 px-6'>
						By registering or continuing, you agree to the{' '}
						<span className='text-[#07B012]'>privacy policy</span> and consent
						to the processing of your personal data.
					</p>

					{/* Submit */}
					<button
						type='submit'
						disabled={!isFormValid || step1Mutation.isPending}
						className={`w-full py-3 text-white rounded-[12px] font-medium text-[16px] transition-all duration-300 ${
							isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
						}`}
					>
						{step1Mutation.isPending ? 'Sending...' : 'Continue'}
					</button>
				</>
			) : (
				<>
					{/* OTP */}
					<p className='text-center font-medium text-[#282F3D]'>
						Enter the 6-digit code sent to{' '}
						<span className='font-semibold'>{email}</span>
					</p>

					<OtpInput value={otp} onChange={setOtp} length={6} />

					<button
						type='submit'
						disabled={!isFormValid || verifyEmailMutation.isPending}
						className={`w-full mt-6 py-3 text-white rounded-[12px] font-medium text-[16px] transition-all duration-300 ${
							isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
						}`}
					>
						{verifyEmailMutation.isPending
							? 'Verifying...'
							: 'Verify & Continue'}
					</button>

					<button
						type='button'
						onClick={() => setShowOtp(false)}
						className='w-full mt-2 py-3 bg-gray-200 rounded-[12px] font-medium text-[16px]'
					>
						Back
					</button>
				</>

			)}

			{/* Password */}
			{renderInput(
				'password',
				'Password',
				password,
				e => setPassword(e.target.value),
				FaLock,
				{
					isPassword: true,
					toggleShow: () => setShowPassword(!showPassword),
					show: showPassword,
				}
			)}

			{renderInput(
				'password',
				'Confirm password',
				confirmPassword,
				e => setConfirmPassword(e.target.value),
				FaLock,
				{
					isPassword: true,
					toggleShow: () => setShowConfirmPassword(!showConfirmPassword),
					show: showConfirmPassword,
				}
			)}

			{/* Country input */}
			<div className='relative'>
				{renderInput(
					'text',
					'Search for your country',
					country,
					e => {
						setCountry(e.target.value)
						setIsDropdownOpen(true)
					},
					FaMapMarkerAlt
				)}

				{isDropdownOpen && (
					<ul className='absolute z-20 w-full bg-white border rounded max-h-44 overflow-y-auto mt-1 shadow-md'>
						{countriesLoading ? (
							<li className='flex justify-center py-3'>
								<Loader2 className='animate-spin w-5 h-5 text-green-500' />
							</li>
						) : countries && countries.length > 0 ? (
							countries.map(c => (
								<li
									key={c.id}
									className='px-3 py-2 hover:bg-green-100 cursor-pointer'
									onMouseDown={() => {
										setCountry(c.name)
										setIsDropdownOpen(false)
									}}
								>
									{c.name}
								</li>
							))
						) : (
							<li className='px-3 py-2 text-gray-400'>No results</li>
						)}
					</ul>
				)}
			</div>

			{/* Terms */}
			<p className='text-center text-[12px] text-[#697696] pt-6 px-6'>
				By registering or continuing, you agree to the{' '}
				<span className='text-[#07B012]'>privacy policy</span> and consent to
				the processing of your personal data.
			</p>

			{/* Submit button */}
			<button
				type='submit'
				disabled={!isFormValid || step1Mutation.isPending}
				className={`w-full py-3 text-white rounded-[12px] font-medium text-[16px] transition-all duration-300 ${
					isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
				}`}
			>
				{step1Mutation.isPending ? 'Sending...' : 'Continue'}
			</button>
		</form>
	)
}

export default StepAccount
