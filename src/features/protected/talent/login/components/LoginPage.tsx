'use client'
import React, { useState, useEffect } from 'react'
import LoginBanner from './LoginBanner'
import LoginForm from './LoginForm'
import LoginActions from './LoginActions'

const LoginPage = () => {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [isFormValid, setIsFormValid] = useState(false)

	useEffect(() => {
		setIsFormValid(email.trim() !== '' && password.trim() !== '')
	}, [email, password])

	return (
		<div className='flex bg-white'>
			<LoginBanner />
			<div className='p-[64px] w-full flex justify-center h-screen'>
				<div className='flex flex-col justify-between max-w-[552px] w-full h-full'>
					<div>
						<h2 className='text-[#282F3D] text-[28px] font-[700] mt-[28px]'>
							Welcome back!
						</h2>
						<p className='text-[#697696] text-[16px] font-[400] leading-[24px] pt-[8px]'>
							Sign in to explore remote jobs at top companies, connect with a
							thriving community, and unlock exclusive learning perks.
						</p>
						<LoginForm
							email={email}
							password={password}
							setEmail={setEmail}
							setPassword={setPassword}
						/>
					</div>
					<LoginActions isFormValid={isFormValid} />
				</div>
			</div>
		</div>
	)
}

export default LoginPage
