"use client"  
import React, { useState } from 'react'
import signUpImg from '../../../assets/images/signUp.png'
import twitter from '../../../assets/icons/signupTwitter.svg'
import instagram from '../../../assets/icons/signupInstagram.svg'
import linkedin from '../../../assets/icons/signupLinkedin.svg'
import telegram from '../../../assets/icons/signupTelegram.svg'
import google from  '../../../assets/icons/registerGoogle.svg'
import registerlinkedin from  '../../../assets/icons/registerLinkedin.svg'
import apple from  '../../../assets/icons/registerApple.svg'
import Image from 'next/image'
import LoginRegister from './ui/LoginRegister'
import ResetPassword from './ui/resetPassword'
import OTP from './ui/OTP'

const Login = () => {
  const [isResetPasswordOpen, setIsResetPasswordOpen] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [isOtpOpen, setIsOtpOpen] = useState(false);

  // This function will be passed to child components to update the form validity
  const handleFormValidityChange = (valid: boolean) => {
    setIsFormValid(valid);
  };
  return (
    <div className='flex items-start h-full'>
        <div className='max-w-[698px] w-full h-screen bg-cover bg-center bg-no-repeat p-[48px] flex flex-col justify-between'
            style={{
                backgroundImage: `url(${signUpImg.src})`
            }}
        >
            <div>
                <h2 className='text-[24px] font-[900] text-white'>Talent bridge</h2>
                <div className='p-3 bg-[#FFFFFF0D] border-[1px] border-[#FFFFFF0D] w-fit rounded-[12px] flex items-center mt-[32px] gap-2' style={{boxShadow: '0px 8px 16px 0px #054B191F'}}>
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="36" height="36" rx="18" fill="white" fill-opacity="0.05"/>
                        <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" stroke="white" stroke-opacity="0.05"/>
                        <path d="M18 8C12.49 8 8 12.49 8 18C8 23.51 12.49 28 18 28C23.51 28 28 23.51 28 18C28 12.49 23.51 8 18 8ZM22.78 15.7L17.11 21.37C16.97 21.51 16.78 21.59 16.58 21.59C16.38 21.59 16.19 21.51 16.05 21.37L13.22 18.54C12.93 18.25 12.93 17.77 13.22 17.48C13.51 17.19 13.99 17.19 14.28 17.48L16.58 19.78L21.72 14.64C22.01 14.35 22.49 14.35 22.78 14.64C23.07 14.93 23.07 15.4 22.78 15.7Z" fill="white" fill-opacity="0.8"/>
                    </svg>
                    <div>
                        <p className='text-white text-[14px] font-[600]'>You’re almost there!</p>
                        <p className='text-[#FFFFFFCC] text-[12px] font-[400]'>Create your profile to get started.</p>
                    </div>
                </div>
            </div>
            <div className='flex items-center justify-between'>
                <p className='text-white text-[14px] font-[500]'>© 2025 All right reserved.</p>
                <div className='flex items-center gap-4'>
                    <a href="#"><Image src={twitter} alt="" /></a>
                    <a href="#"><Image src={linkedin} alt="" /></a>
                    <a href="#"><Image src={instagram} alt="" /></a>
                    <a href="#"><Image src={telegram} alt="" /></a>
                </div>
            </div>
        </div>
        <div className='p-[64px] w-full flex justify-center h-screen'>
            <div className='flex flex-col justify-between max-w-[552px] h-full'>
              <div className='w-full'>
                
                 {isResetPasswordOpen ? (
                    isOtpOpen ? (
                      <OTP onBack={() => setIsOtpOpen(false)}/>
                    ) : (
                      <ResetPassword 
                        onBack={() => setIsResetPasswordOpen(false)} 
                        onValidityChange={handleFormValidityChange}
                      />
                    )
                 ) : (
                    <LoginRegister onForgotPassword={() => setIsResetPasswordOpen(true)} onValidityChange={handleFormValidityChange}/>
                 )}

                 
              </div>
              <div className='w-full'>
              <button 
                    className={`w-full py-[16px] flex items-center justify-center rounded-[12px] text-white text-[16px] font-[500] transition-all duration-300 ${
                      isFormValid ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
                    }`}
                    disabled={!isFormValid}
                    onClick={() => { setIsOtpOpen(isResetPasswordOpen) }}
                  >
                    Continue
                  </button>
                  <div className='flex items-center justify-center w-full pt-[16px]'>
                      <div className='border-t-[1px] border-dashed border-[#E2E6F5] w-full'></div>
                      <span className='min-w-[100px] text-center text-[#697696] text-[12px] font-[500]'>Or sign in with</span>
                      <div className='border-t-[1px] border-dashed border-[#E2E6F5] h-[1px] w-full'></div>
                  </div>
                  <div className='flex items-center gap-[8px] pt-[16px]'>
                      <div className='max-w-[178px] w-full py-[16px] border-[1px] border-[#E2E6F5] flex items-center justify-center gap-2 rounded-[12px]'>
                          <Image src={google} alt="" />
                          <p className='text-[#364057] text-[16px] font-[500]'>Google</p>
                      </div>
                      <div className='max-w-[178px] w-full py-[16px] border-[1px] border-[#E2E6F5] flex items-center justify-center gap-2 rounded-[12px]'>
                          <Image src={registerlinkedin} alt="" />
                          <p className='text-[#364057] text-[16px] font-[500]'>Linkedin</p>
                      </div>
                      <div className='max-w-[178px] w-full py-[16px] border-[1px] border-[#E2E6F5] flex items-center justify-center gap-2 rounded-[12px]'>
                          <Image src={apple} alt="" />
                          <p className='text-[#364057] text-[16px] font-[500]'>Apple</p>
                      </div>
                  </div>
                  <div className='flex items-center justify-center pt-[16px] gap-[2px]'>
                    <p className='text-[#697696] text-[16px] font-[500]'> Don't have an account yet?</p>
                    <a href="#" className='text-[#07B012] text-[16px] font-[600] hover:underline'>Sign up</a>
                  </div>
              </div>
            </div>
        </div>
    </div>
  )
}

export default Login