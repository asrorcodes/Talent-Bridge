import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'api.talentbridge.uz',
			},
			{
				protocol: 'https',
				hostname: 'images.unsplash.com',
			},
			{
				protocol: 'https',
				hostname: 'img.freepik.com',
			},
			{
				protocol: 'https',
				hostname: 'www.texnoman.uz',
			},
			{
				protocol: 'https',
				hostname: 'm.media-amazon.com',
			},
		],
	},
	eslint: {
		ignoreDuringBuilds: true,
	},
}

export default nextConfig
