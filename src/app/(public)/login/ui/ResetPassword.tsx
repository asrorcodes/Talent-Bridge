"use client"
import React, { useEffect, useState } from 'react'
import registerEmail from '../../../../assets/icons/registerEmail.svg'

interface Props { 
    onBack: () => void;
    onValidityChange: (valid : boolean) => void;
}


const ResetPassword:React.FC<Props> = ({onBack, onValidityChange}) => {
  const [email, setEmail] = useState('');


  useEffect(() => {
    // Check if all required fields are filled
    const isValid = email.trim() !== '';
    onValidityChange(isValid);
  }, [email, onValidityChange]);

  return (
    <div>
        <svg onClick={onBack} className='cursor-pointer' width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="36" height="36" rx="12" fill="#EBEFFA"/>
          <path d="M21 24L15 18L21 12" stroke="#99A7C4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <h2 className='text-[#282F3D] text-[28px] font-[700] mt-[28px]'>Forgot your password?</h2>
        <p className='text-[#697696] text-[16px] font-[400] leading-[24px] pt-[8px] '>Enter your email address below and we’ll send you password reset instructions.</p>
            <input 
                type="text"
                placeholder="Enter your email address"
                onChange={(e) => setEmail(e.target.value)}
                style={{
                    backgroundImage: `url(${registerEmail.src})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: '16px center',
                    paddingLeft: '45px'
                }}
                className='py-[14px] px-[16px] mt-[28px] w-full bg-white rounded-[12px] border-[1px] border-[#E2E6F5] outline-offset-0 outline-none focus:outline-[#99A7C4]  transition-all duration-150 placeholder:text-[#697696]'
            />
    </div>
  )
}

export default ResetPassword