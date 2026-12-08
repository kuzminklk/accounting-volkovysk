import type {SVGProps} from 'react';

type IconProps = SVGProps<SVGSVGElement> & {size?: number};

function baseProps(size = 20): SVGProps<SVGSVGElement> {
	return {
		width: size,
		height: size,
		viewBox: '0 0 24 24',
		fill: 'none',
		stroke: 'currentColor',
		strokeWidth: 2.2,
		strokeLinecap: 'square',
		strokeLinejoin: 'miter',
		'aria-hidden': true,
	};
}

export function ArrowRight({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M4 12h15" />
			<path d="M13 6l6 6-6 6" />
		</svg>
	);
}

export function ArrowUpRight({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M7 17L17 7" />
			<path d="M9 7h8v8" />
		</svg>
	);
}

export function Check({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M4 12.5l5 5L20 6.5" />
		</svg>
	);
}

export function Copy({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<rect x="9" y="9" width="11" height="11" />
			<path d="M5 15H4V4h11v1" />
		</svg>
	);
}

export function Phone({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M6.5 3h4l1.5 4.5-2.5 1.8a14 14 0 005.2 5.2l1.8-2.5L21 13.5v4c0 1.4-1.1 2.5-2.5 2.5C10.5 20 4 13.5 4 5.5 4 4.1 5.1 3 6.5 3z" />
		</svg>
	);
}

export function Mail({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<rect x="3" y="5" width="18" height="14" />
			<path d="M3 6l9 7 9-7" />
		</svg>
	);
}

export function MapPin({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M12 21s7-6.2 7-11.2A7 7 0 105 9.8C5 14.8 12 21 12 21z" />
			<circle cx="12" cy="10" r="2.5" />
		</svg>
	);
}

export function Send({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />
			<path d="M10 13l11-10" />
		</svg>
	);
}

export function CalculatorIcon({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<rect x="4" y="3" width="16" height="18" />
			<path d="M8 7h8" />
			<path d="M8 12h2M14 12h2M8 16h2M14 16h2" />
		</svg>
	);
}

export function CalendarIcon({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<rect x="3" y="5" width="18" height="16" />
			<path d="M3 10h18M8 3v4M16 3v4" />
		</svg>
	);
}

export function Clock({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<circle cx="12" cy="12" r="9" />
			<path d="M12 7v5l3.5 2" />
		</svg>
	);
}

export function Shield({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6l8-3z" />
			<path d="M8.5 12l2.5 2.5 4.8-5" />
		</svg>
	);
}

export function Menu({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M3 6h18M3 12h18M3 18h18" />
		</svg>
	);
}

export function Close({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M5 5l14 14M19 5L5 19" />
		</svg>
	);
}

export function Sun({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
		</svg>
	);
}

export function Moon({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M20 14.5A8 8 0 019.5 4 8.5 8.5 0 1020 14.5z" />
		</svg>
	);
}

export function Plus({size, ...rest}: IconProps) {
	return (
		<svg {...baseProps(size)} {...rest}>
			<path d="M12 5v14M5 12h14" />
		</svg>
	);
}
