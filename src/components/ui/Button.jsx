export default function Button({
	isFullWidth,
	isDisabled = false,
	onClick,
	children,
}) {
	const buttonWidth = isFullWidth ? "w-full" : "w-fit";

	return (
		<button
			disabled={isDisabled}
			className={`${buttonWidth} rounded-lg bg-lime-green text-leaf-green py-2 px-8 font-semibold cursor-pointer hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-30`}
			onClick={onClick}
		>
			{children}
		</button>
	);
}
