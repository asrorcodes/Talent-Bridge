'use client'
import React, { useState } from 'react'
import registerEmail from '@/assets/icons/registerEmail.svg'
import registerPassword from '@/assets/icons/registerPassword.svg'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const LoginForm = ({
	firstName,
	lastName,
	companyEmail,
	password,
	confirmPassword,
	setFirstName,
	setLastName,
	setCompanyEmail,
	setPassword,
	setConfirmPassword,
}: any) => {
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)

	const renderInput = (
		type: string,
		placeholder: string,
		value: string,
		onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
		className = '',
		icon?: string
	) => (
		<input
			type={type}
			placeholder={placeholder}
			value={value}
			onChange={onChange}
			style={
				icon
					? {
							backgroundImage: `url(${icon})`,
							backgroundRepeat: 'no-repeat',
							backgroundPosition: '16px center',
							paddingLeft: '45px',
					  }
					: undefined
			}
			className={`py-[14px] px-[16px] w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] placeholder:text-[#697696] ${className}`}
		/>
	)

	return (
		<div className='pt-[28px] flex flex-col items-end w-full'>
			{renderInput('text', 'Enter your first name', firstName, e =>
				setFirstName(e.target.value)
			)}

			{renderInput(
				'text',
				'Enter your last name',
				lastName,
				e => setLastName(e.target.value),
				'mt-4'
			)}

			{renderInput(
				'email',
				'Enter your company email',
				companyEmail,
				e => setCompanyEmail(e.target.value),
				'mt-4',
				registerEmail.src
			)}

			<select className='py-[14px] px-[16px] mt-4 w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] text-[#697696]'>
				<option value=''>Select a country</option>
				<option value='us'>United States</option>
				<option value='uk'>United Kingdom</option>
				<option value='uz'>Uzbekistan</option>
			</select>

			{/* Password input with eye icon */}
			<div className='relative w-full mt-4'>
				{renderInput(
					showPassword ? 'text' : 'password',
					'Create your password',
					password,
					e => setPassword(e.target.value),
					'pr-10',
					registerPassword.src
				)}
				<div
					className='absolute right-4 top-1/2 -translate-y-1/2 text-[#697696] cursor-pointer'
					onClick={() => setShowPassword(!showPassword)}
				>
					{showPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
				</div>
			</div>

			{/* Confirm password input with eye icon */}
			<div className='relative w-full mt-4'>
				{renderInput(
					showConfirmPassword ? 'text' : 'password',
					'Confirm your password',
					confirmPassword,
					e => setConfirmPassword(e.target.value),
					'pr-10',
					registerPassword.src
				)}
				<div
					className='absolute right-4 top-1/2 -translate-y-1/2 text-[#697696] cursor-pointer'
					onClick={() => setShowConfirmPassword(!showConfirmPassword)}
				>
					{showConfirmPassword ? <FaEye size={20} /> : <FaEyeSlash size={20} />}
				</div>
			</div>
		</div>
	)
}

export default LoginForm
