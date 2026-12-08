import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Бухгалтерские услуги · Волковыск',
		short_name: 'Бухучёт Волковыск',
		description:
			'Бухгалтерские услуги, налоговый учёт, ЭСЧФ и кадровое сопровождение для бизнеса в Волковыске, Беларусь.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#0b0b0c',
		theme_color: '#ffd100',
		icons: [
			{
				src: '/icon.svg',
				sizes: 'any',
				type: 'image/svg+xml',
			},
			{
				src: '/icon-192.png',
				sizes: '192x192',
				type: 'image/png',
			},
			{
				src: '/icon-512.png',
				sizes: '512x512',
				type: 'image/png',
			},
		],
	};
}
