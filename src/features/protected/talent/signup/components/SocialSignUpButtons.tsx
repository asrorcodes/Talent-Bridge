import Image from 'next/image'
import google from '@/assets/icons/registerGoogle.svg'
import linkedinIcon from '@/assets/icons/registerLinkedin.svg'
import apple from '@/assets/icons/registerApple.svg'

const SocialSignUpButtons = () => {
	const buttons = [
		{ icon: google, label: 'Google' },
		{ icon: linkedinIcon, label: 'Linkedin' },
		{ icon: apple, label: 'Apple' },
	]

	return (
		<>
			<div className='text-center text-[#697696] text-[12px] font-medium py-4'>
				Or sign up with
			</div>
			<div className='flex gap-4'>
				{buttons.map(({ icon, label }, idx) => (
					<div
						key={idx}
						className='flex items-center gap-2 border px-4 py-3 rounded-[12px] w-full justify-center cursor-pointer'
					>
						<Image src={icon} alt={label} width={20} height={20} />
						<span className='text-[#364057] font-medium'>{label}</span>
					</div>
				))}
			</div>
		</>
	)
}

export default SocialSignUpButtons
