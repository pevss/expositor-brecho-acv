export default function Skeleton({ className = "" }) {
	return (
		<div
			aria-hidden="true"
			className={`animate-pulse bg-main-border/70 ${className}`}
		/>
	);
}
