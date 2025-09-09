import CompanyCard from './CompanyCard'
import ProfileCard from './ProfileCard'

const GeneralInfo = () => {
	return (
		<div className='flex justify-between'>
			<CompanyCard />
			<ProfileCard />
		</div>
	)
}

export default GeneralInfo
