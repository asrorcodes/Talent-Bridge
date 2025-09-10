import CompanyCard from './CompanyCard'
import ProfileCard from './ProfileCard'

const GeneralInfo = () => {
	return (
		<div className='flex flex-col lg:flex-row gap-5 w-full'>
			<div className='w-full min-h-screen lg:w-2/3'>
				<CompanyCard />
			</div>

			<div className='w-full lg:w-1/3'>
				<ProfileCard />
			</div>
		</div>
	)
}

export default GeneralInfo
