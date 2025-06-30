import React from 'react'
import flash from '@/assets/icons/grayFlash.svg'
import icon1 from '@/assets/icons/talents.svg'
import icon2 from '@/assets/icons/connections.svg'
import icon3 from '@/assets/icons/platforms.svg'
import person1 from '@/assets/icons/person1.svg'
import bookmark from '@/assets/icons/bookmark.svg'


const Opportunities = () => {
  const opportunity= [
    {
      id:1,
      icon:icon1,
      title:'Active Talents',
      desc:'5.000+'
    },
    {
      id:2,
      icon:icon2,
      title:'Connections in 2024',
      desc:'400.000+'
    },
    {
      id:3,
      icon:icon3,
      title:'Hiring Platforms',
      desc:'20+'
    }
  ]

  const feedbacks = [
    {
      id: 1,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 2,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 3,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 4,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 5,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 6,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 7,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 8,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 5,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 6,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 7,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
    {
      id: 8,
      name: 'Ibrahim',
      position: "Mobile Developer",
      feedback : "After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.",
      icon: person1
    },
  ]

  return (
    <div className='flex flex-col items-center  w-full py-[120px]'>
        <div className='flex flex-col items-center max-w-[1200px]  w-full min-[1500px]:max-w-[1440px]'>
            <p className='py-[6px] px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-[14px] font-[500] flex items-center gap-[2px]'> <img src={flash} alt="" /> IT Skills in numbers</p>
            <h2 className='text-[48px] leading-[58px] text-[#282F3D] font-[700] text-center max-w-[700px] pt-[20px]' >Helping talents grow — <span className='rounded-[12px] bg-[#D4E4FF] px-[6px]'>without compromise</span> or risk</h2>
            <p className='text-[#364057] text-[20px] leading-[28px] font-[400] pt-[20px] text-center max-w-[700px]'>We help talented professionals connect with real opportunities — safely, legally, and without compromise.</p>
            <div className='flex items-center justify-center gap-[32px] w-full pt-[80px]'>
                {opportunity.map((item, index) => (
                  <div key={index} className='p-[40px] rounded-[24px] bg-gradient-to-b from-[#525970] to-[#40465A] max-w-[378px] w-full h-[314px] min-[1500px]:max-w-[450px] min-[1500px]:h-[350px]'>
                      <img src={item.icon} alt="" />
                      <p className='text-[#FFFFFFE5] text-[24px] font-[600] py-[24px]'>{item.title}</p>
                      <p className='text-white text-[58px] font-[700] pt-[24px] border-t-[1px] border-dashed border-[#FFFFFF1A]'>{item.desc}</p>
                  </div>
                ))}
            </div>

            <div className='relative w-full pt-[32px]'>
              <div className='absolute top-0 left-0 w-[241px] max-sm:w-[97px] h-full z-10 pointer-events-none' style={{background: 'linear-gradient(90deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)'}}></div>
                <section className="marquee">
                    <div className="marquee-wrapper">
                        <div className="marquee-group">
                            {feedbacks.map((item) => (
                                <div key={item.id} className='flex flex-col justify-between py-[20px] px-[34px] rounded-[20px] border-[#E2E6F5] border-[2px] max-w-[490px] w-full h-[346px]'>
                                    <div>
                                      <img src={bookmark} alt="" />
                                      <p className='text-[#364057] text-[20px] font-[600] leading-[28px]'>{item.feedback}</p>
                                    </div>
                                    <div>
                                        <img src={item.icon} alt="" />
                                        <div>
                                          <p className='text-[#364057] text-[18px] font-[600]'>{item.name}</p>
                                          <p className='text-[#697696] text-[14px] font-[400]'>{item.position}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
              <div className='absolute top-0 right-0 w-[241px] max-sm:w-[97px] h-full z-10 pointer-events-none' style={{background: 'linear-gradient(270deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)'}}></div>
            </div>
        </div>
    </div>
  )
}

export default Opportunities