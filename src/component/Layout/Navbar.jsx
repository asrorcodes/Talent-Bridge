import React from 'react'
import logo from '@/assets/icons/logo.svg'
import { Button, Dropdown } from 'antd'
import eng from '@/assets/icons/eng.svg'

const Navbar = () => {

  return (
    <div className='flex flex-col items-center border-b-[1px] border-b-[#E2E6F5] w-full px-[40px] py-[13px]'>
        <div className='flex items-center justify-between max-w-[1280px]  w-full min-[1500px]:max-w-[1440px]'>
            <div className='flex items-center gap-[48px]'>
                <img src={logo} alt="" />
                <ul className='flex items-center gap-[32px]'>
                    <li className='text-[#282F3D] text-[14px] font-[500] cursor-pointer transition-all duration-200 hover:text-[#697696]'>Home</li>
                    <li className='text-[#282F3D] text-[14px] font-[500] cursor-pointer transition-all duration-200 hover:text-[#697696]'>Career</li>
                    <li className='text-[#282F3D] text-[14px] font-[500] cursor-pointer transition-all duration-200 hover:text-[#697696]'>Candidates</li>
                    <li className='text-[#282F3D] text-[14px] font-[500] cursor-pointer transition-all duration-200 hover:text-[#697696]'>About us</li>
                </ul>
            </div>
            <div className='flex items-center gap-[12px]'>
                <Dropdown
                    overlay={
                        <div>

                        </div>
                    }
                >
                      <Button 
                       className='text-[14px] font-[500] py-[9px] px-[12px] h-[36px]'
                        style={{background: "#EBEFFA", border: 'none', color: '#282F3D'}}>
                            <img src={eng} alt="" />
                            EN
                    </Button>  
                </Dropdown>
                <Button className='py-[10px] px-[20px] rounded-[10px] text-[14px] leading-[16px] font-[500] h-fit'
                    style={{ 
                        background: "#07B012", 
                        color: 'white',
                        boxShadow: `0px 1px 1px -1px #0000002F,
                                   0px 2px 2px -2px #0000002C,
                                   0px 6px 6px -3px #00000026,
                                   0px 20px 20px -4px #00000010`,
                    border: '#07B012'
                                }}
                    
                >
                    
                    Log in as talent
                </Button>
            </div>
        </div>
    </div>
  )
}

export default Navbar