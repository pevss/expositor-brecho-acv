const variantStyleMap = {
	lime: "bg-lime-green text-leaf-green",
	green: "bg-leaf-green text-white",
};

const sizeStyleMap = {
	default: "py-2 px-8",
	compact: "py-1.5 px-3 text-sm md:py-2 md:px-8 md:text-base",
};

export default function Button({
	isFullWidth,
	isDisabled = false,
	variant = "lime",
	size = "default",
	onClick,
	children,
}) {
	const buttonWidth = isFullWidth ? "w-full" : "w-fit";

	return (
		<button
			disabled={isDisabled}
			className={`${buttonWidth} ${variantStyleMap[variant]} ${sizeStyleMap[size]} rounded-lg font-semibold cursor-pointer hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-30`}
			onClick={onClick}
		>
			{children}
		</button>
	);
}
