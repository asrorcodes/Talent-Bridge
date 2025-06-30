import { lazy } from 'react';
const Home = lazy(() => import('@/pages/Home'));
export const Data = [
	{
		id: 1,
		path: '/',
		component: Home,
	},
];
