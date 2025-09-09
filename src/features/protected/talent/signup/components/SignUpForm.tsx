'use client'
import React, { useState, useEffect } from 'react'
import {
	FaEnvelope,
	FaLock,
	FaEye,
	FaEyeSlash,
	FaMapMarkerAlt,
} from 'react-icons/fa'

const SignUpForm = () => {
	const [firstName, setFirstName] = useState('')
	const [lastName, setLastName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [city, setCity] = useState('')
	const [isFormValid, setIsFormValid] = useState(false)
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)

	useEffect(() => {
		const isValid =
			firstName.trim() &&
			lastName.trim() &&
			email.trim() &&
			password.trim() &&
			confirmPassword.trim() &&
			city.trim() &&
			password === confirmPassword

		setIsFormValid(Boolean(isValid))
	}, [firstName, lastName, email, password, confirmPassword, city])

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!isFormValid) return
		console.log({ firstName, lastName, email, password, city })
	}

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
				className={`py-[14px] ${
					Icon ? 'px-[45px]' : 'px-[16px]'
				} w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] placeholder:text-[#697696]`}
			/>
			{Icon && (
				<Icon
					className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[#99A7C4]'
					size={18}
				/>
			)}
			{options?.isPassword && (
				<div
					className='absolute right-4 top-1/2 transform -translate-y-1/2 text-[#697696] cursor-pointer'
					onClick={options.toggleShow}
				>
					{options.show ? <FaEye size={18} /> : <FaEyeSlash size={18} />}
				</div>
			)}
		</div>
	)

	return (
		<form className='space-y-4 mt-6' onSubmit={handleSubmit}>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
				{/* First name (no icon) */}
				{renderInput('text', 'Enter your first name', firstName, e =>
					setFirstName(e.target.value)
				)}

				{/* Last name (no icon) */}
				{renderInput('text', 'Enter your last name', lastName, e =>
					setLastName(e.target.value)
				)}
			</div>

			{/* Email with icon */}
			{renderInput(
				'email',
				'Enter your email',
				email,
				e => setEmail(e.target.value),
				FaEnvelope
			)}

			{/* Password with eye toggle */}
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

			{/* Confirm Password with eye toggle */}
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

			{/* City with icon */}
			{renderInput(
				'text',
				'Search for your city',
				city,
				e => setCity(e.target.value),
				FaMapMarkerAlt
			)}

			<p className='font-medium text-[12px] leading-[16px] text-center text-[#697696] pt-8 px-6'>
				By registering or continuing to use the service, you agree to the{' '}
				<span className='text-[#07B012]'>privacy policy</span> and consent to
				the processing of your personal data.
			</p>

			<button
				type='submit'
				className={`w-full py-[14px] text-white rounded-[12px] font-medium text-[16px] transition-all duration-300 ${
					isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
				}`}
				disabled={!isFormValid}
			>
				Continue
			</button>
		</form>
	)
}

export default SignUpForm
