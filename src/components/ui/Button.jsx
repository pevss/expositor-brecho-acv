// variant "lime": verde-limão com texto verde (padrão do site)
// variant "green": verde-escuro com texto branco (ação principal, ex: "Tenho interesse")
const variantStyleMap = {
	lime: "bg-lime-green text-leaf-green",
	green: "bg-leaf-green text-white",
};

export default function Button({
	isFullWidth,
	isDisabled = false,
	variant = "lime",
	onClick,
	children,
}) {
	const buttonWidth = isFullWidth ? "w-full" : "w-fit";

	return (
		<button
			disabled={isDisabled}
			className={`${buttonWidth} ${variantStyleMap[variant]} rounded-lg py-2 px-8 font-semibold cursor-pointer hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-30`}
			onClick={onClick}
		>
			{children}
		</button>
	);
}
