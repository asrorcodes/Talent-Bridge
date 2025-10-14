import { StatCard } from './StatCard'
import { AssessmentStatusChart } from './AssessmentStatusChart'
import { ForeignCompaniesChart } from './ForeignCompaniesChart'
import { CreatedJobsChart } from './CreatedJobsChart'
import { RecentActivity } from './RecentActivity'
import { RegisteredHRChart } from './RegisteredHRChart'
import { RegisteredTalentsChart } from './RegisteredTalentsChart'

const AdminDashboardPage = () => {
	return (
		<>
			<div className='grid gap-6'>
				<div className='grid grid-cols-4 gap-4'>
					<StatCard
						title='Total Talents'
						value='36,476'
						change='+12.5%'
						trend='up'
						color='blue'
					/>
					<StatCard
						title='Active Companies'
						value='156'
						change='+32.4%'
						trend='down'
						color='green'
					/>
					<StatCard
						title='Open Jobs'
						value='423'
						change='+20.3%'
						trend='up'
						color='yellow'
					/>
					<StatCard
						title='Active Assessments'
						value='1,234'
						change='+14.45%'
						trend='up'
						color='violet'
					/>
				</div>

				<div className='grid grid-cols-2 gap-4'>
					<AssessmentStatusChart />
					<ForeignCompaniesChart />
				</div>

				<div className='grid grid-cols-2 gap-4'>
					<RegisteredHRChart />
					<RegisteredTalentsChart />
				</div>

				<CreatedJobsChart />
				<RecentActivity />
			</div>
		</>
	)
}

export default AdminDashboardPage
