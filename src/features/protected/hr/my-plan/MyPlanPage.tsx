import { PlanCard } from './PlanCard'

const MyPlanPage: React.FC = () => {
	return (
		<div className='w-full p-5 bg-white rounded-2xl shadow flex flex-col gap-5'>
			<h1 className='text-slate-800 text-xl md:text-2xl font-bold leading-7'>
				Your plan
			</h1>
			<PlanCard />
		</div>
	)
}

export default MyPlanPage
