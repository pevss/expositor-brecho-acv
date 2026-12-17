import { StarIcon } from "@phosphor-icons/react";

const sizeStyleMap = {
	sm: "rounded-full font-semibold text-[10px] px-2 py-1 md:text-xs md:px-3.5 md:py-1.5",
	md: "rounded-lg font-medium text-sm px-2.5 py-1",
};

const statusStyleMap = {
	Disponível: "border-leaf-green bg-lime-green/20 text-leaf-green",
	Reservada: "border-amber-600 bg-amber-300/20 text-amber-700",
	Vendida: "border-red-900 bg-red-500/20 text-red-900",
};

const highlightStyle = "border-yellow-400 bg-yellow-400/20 text-yellow-700";

export default function Chip({
	size = "md",
	colorClassName = "border-main-border bg-main-bg",
	className = "",
	children,
}) {
	return (
		<span
			className={`flex w-fit items-center gap-1 border ${sizeStyleMap[size]} ${colorClassName} ${className}`}
		>
			{children}
		</span>
	);
}

export function StatusChip({ status, size, className }) {
	return (
		<Chip
			size={size}
			colorClassName={statusStyleMap[status]}
			className={className}
		>
			{status}
		</Chip>
	);
}

export function HighlightChip({ label, size, className }) {
	return (
		<Chip size={size} colorClassName={highlightStyle} className={className}>
			<StarIcon size={14} weight="fill" />
			{label}
		</Chip>
	);
}
