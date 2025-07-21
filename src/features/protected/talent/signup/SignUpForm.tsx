'use client'
import React, { useState, useEffect } from 'react'

const SignUpForm = () => {
	const [firstName, setFirstName] = useState('')
	const [lastName, setLastName] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	const [city, setCity] = useState('')
	const [isFormValid, setIsFormValid] = useState(false)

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
		// You can add actual sign-up logic here
	}

	return (
		<form className='space-y-4 mt-6' onSubmit={handleSubmit}>
			<div className='grid grid-cols-2 gap-4'>
				<input
					type='text'
					value={firstName}
					onChange={e => setFirstName(e.target.value)}
					placeholder='Enter your first name'
					className='input-style'
				/>
				<input
					type='text'
					value={lastName}
					onChange={e => setLastName(e.target.value)}
					placeholder='Enter your last name'
					className='input-style'
				/>
			</div>
			<input
				type='email'
				value={email}
				onChange={e => setEmail(e.target.value)}
				placeholder='Enter your email'
				className='input-style w-full'
			/>
			<input
				type='password'
				value={password}
				onChange={e => setPassword(e.target.value)}
				placeholder='Password'
				className='input-style w-full'
			/>
			<input
				type='password'
				value={confirmPassword}
				onChange={e => setConfirmPassword(e.target.value)}
				placeholder='Confirm password'
				className='input-style w-full'
			/>
			<input
				type='text'
				value={city}
				onChange={e => setCity(e.target.value)}
				placeholder='Search for your city'
				className='input-style w-full'
			/>

			<p className='text-[#697696] text-[12px] font-[400] pt-2'>
				By registering or continuing to use the service, you agree to the{' '}
				<span className='underline'>privacy policy</span> and consent to the
				processing of your personal data.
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
