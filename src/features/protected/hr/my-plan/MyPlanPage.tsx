import { PlanCard } from './PlanCard'

const MyPlanPage: React.FC = () => {
	return (
		<div className='w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14] flex flex-col gap-5'>
			<h2 className='text-slate-800 text-xl md:text-2xl font-bold leading-7'>
				Your plan
			</h2>
			<PlanCard />
		</div>
	)
}

export default MyPlanPage
