import CompanyCard from './CompanyCard'
import ProfileCard from './ProfileCard'

const GeneralInfo = () => {
	return (
		<div className='w-full flex flex-col xl:flex-row gap-5 justify-between '>
			<CompanyCard />
			<ProfileCard />
		</div>
	)
}

export default GeneralInfo
