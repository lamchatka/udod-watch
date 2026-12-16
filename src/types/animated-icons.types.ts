import { HeartIcon } from "@animateicons/react/lucide"

export interface IconProps {
	size?: number
	color?: string
	className?: string
	duration?: number
	isAnimated?: boolean
	onMouseEnter?: (e: React.MouseEvent<HTMLDivElement>) => void
	onMouseLeave?: (e: React.MouseEvent<HTMLDivElement>) => void
	style?: React.CSSProperties
}

export interface IconHandle {
startAnimation: () => void
stopAnimation: () => void
}

export type IAnimatedIcon = typeof HeartIcon
