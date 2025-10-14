'use client'
import React from 'react'
import { Toaster } from 'react-hot-toast'
import LoginBanner from './LoginBanner'
import LoginForm from './LoginForm'
import Link from 'next/link'

const LoginPage = () => {
	return (
		<div className='flex h-screen bg-white'>
			<Toaster position='top-right' reverseOrder={false} />
			<LoginBanner />
			<div className='flex-1 overflow-y-auto'>
				<div className='max-w-[600px] mx-auto lg:py-[64px] py-4 px-5 flex flex-col min-h-screen'>
					<div className='flex-grow'>
						<h2 className='text-[#282F3D] text-[28px] font-[700] mt-[28px]'>
							Welcome back!
						</h2>
						<p className='text-[#697696] mt-2 text-[16px]'>
							Sign in to explore remote jobs at top companies, connect with a
							thriving community, and unlock exclusive learning perks.
						</p>

						<LoginForm />
					</div>
				</div>
			</div>
		</div>
	)
}

export default LoginPage
