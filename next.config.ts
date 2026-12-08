import createNextIntlPlugin from 'next-intl/plugin';
import type {NextConfig} from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
	experimental: {
		// The root layout lives in the [locale] dynamic segment, so unmatched
		// routes are rendered by src/app/global-not-found.tsx.
		globalNotFound: true,
	},
	// Allows parallel dev/build processes in the shared workspace.
	distDir: process.env.NEXT_DIST_DIR ?? '.next',
	reactStrictMode: true,
	poweredByHeader: false,
	typedRoutes: false,
	images: {
		formats: ['image/avif', 'image/webp'],
		deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
		imageSizes: [96, 160, 256, 384],
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: [
					{key: 'X-Content-Type-Options', value: 'nosniff'},
					{key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
					{key: 'X-Frame-Options', value: 'DENY'},
					{
						key: 'Permissions-Policy',
						value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
					},
				],
			},
			{
				source: '/og/(.*)',
				headers: [
					{key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400'},
				],
			},
		];
	},
};

export default withNextIntl(nextConfig);
