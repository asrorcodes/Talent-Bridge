import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	eslint: {
		ignoreDuringBuilds: true,
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'api.talentbridge.uz',
				pathname: '/api/files/image/**',
			},
		],
		unoptimized: true,
	},
}

export default nextConfig
