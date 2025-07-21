import React from 'react'
import registerEmail from '@/assets/icons/registerEmail.svg'
import registerPassword from '@/assets/icons/registerPassword.svg'

const LoginForm = ({ email, password, setEmail, setPassword }: any) => {
	return (
		<div className='pt-[28px] flex flex-col items-end'>
			<input
				type='text'
				placeholder='Enter your email address'
				value={email}
				onChange={e => setEmail(e.target.value)}
				style={{
					backgroundImage: `url(${registerEmail.src})`,
					backgroundRepeat: 'no-repeat',
					backgroundPosition: '16px center',
					paddingLeft: '45px',
				}}
				className='py-[14px] px-[16px] w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] placeholder:text-[#697696]'
			/>
			<input
				type='password'
				placeholder='Enter your password'
				value={password}
				onChange={e => setPassword(e.target.value)}
				style={{
					backgroundImage: `url(${registerPassword.src})`,
					backgroundRepeat: 'no-repeat',
					backgroundPosition: '16px center',
					paddingLeft: '45px',
				}}
				className='py-[14px] px-[16px] mt-[16px] w-full bg-white rounded-[12px] border border-[#E2E6F5] focus:outline-[#99A7C4] placeholder:text-[#697696]'
			/>
			<a
				href='#'
				className='text-[#07B012] text-[16px] font-[600] pt-[16px] hover:underline cursor-pointer'
			>
				Forgot password?
			</a>
		</div>
	)
}

export default LoginForm
