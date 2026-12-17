import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";

import useImageLoaded from "../../hooks/useImageLoaded";

// No celular: imagem de fundo ocupando a tela toda e textos centralizados em cima.
// A partir do "md" (768px): textos à esquerda e imagem na metade direita.
export default function HeroSection({ config, isLoading, onExplore }) {
	const {
		textoPrincipalHome,
		textoSecundarioHome,
		tituloHome,
		textoFaixaSuperior,
		textoBotaoHome,
		imagemHomeComputador,
		imagemHomeCelular,
	} = config;

	// Cada imagem só aparece depois de baixar
	const isDesktopImageLoaded = useImageLoaded(imagemHomeComputador);
	const isMobileImageLoaded = useImageLoaded(imagemHomeCelular);

	return (
		<section className="h-dvh flex flex-col">
			{isLoading ? (
				<Skeleton className="h-11 w-full shrink-0" />
			) : (
				<span className="w-full shrink-0 text-center text-sm font-normal bg-lime-green p-2.5 md:text-base">
					{textoFaixaSuperior}
				</span>
			)}

			<div className="relative flex flex-1 min-h-0 bg-main-bg">
				{/* Imagem de fundo do celular (some a partir do md) */}
				<div
					className={`absolute inset-0 bg-no-repeat bg-cover bg-bottom transition-opacity duration-500 md:hidden ${isMobileImageLoaded ? "opacity-100" : "opacity-0"}`}
					style={{
						backgroundImage: isMobileImageLoaded
							? `url(${imagemHomeCelular})`
							: "none",
					}}
				></div>

				{/* Textos e botão */}
				<div className="relative w-full flex flex-col items-center text-center gap-8 px-6 pt-12 md:w-1/2 md:items-start md:text-left md:justify-center md:gap-11 md:p-10">
					{isLoading ? (
						<div className="w-full flex flex-col items-center gap-3 md:items-start md:gap-5">
							<Skeleton className="h-6 w-36 rounded-lg md:h-8 md:w-48" />
							<div className="w-full flex flex-col items-center gap-3 md:items-start">
								<Skeleton className="h-12 w-full rounded-lg md:h-14" />
								<Skeleton className="h-12 w-3/4 rounded-lg md:h-14" />
							</div>
							<Skeleton className="h-6 w-2/3 rounded-lg md:h-7" />
						</div>
					) : (
						<div className="flex flex-col gap-3 md:gap-5">
							<p className="text-lg font-medium md:text-2xl">
								{tituloHome}
							</p>
							<h1 className="text-5xl font-bold tracking-tight leading-none md:tracking-normal lg:text-6xl">
								{textoPrincipalHome}
							</h1>
							<p className="text-base md:text-xl">
								{textoSecundarioHome}
							</p>
						</div>
					)}
					{isLoading ? (
						<Skeleton className="h-10 w-56 rounded-lg" />
					) : (
						<Button onClick={onExplore} isFullWidth={false}>
							{textoBotaoHome?.toUpperCase()}
						</Button>
					)}
				</div>

				{/* Imagem do computador (escondida no celular) */}
				<div className="relative hidden md:block md:w-1/2">
					{!isDesktopImageLoaded && (
						<Skeleton className="absolute inset-0" />
					)}
					<div
						className={`h-full bg-no-repeat bg-cover transition-opacity duration-500 ${isDesktopImageLoaded ? "opacity-100" : "opacity-0"}`}
						style={{
							backgroundImage: isDesktopImageLoaded
								? `url(${imagemHomeComputador})`
								: "none",
						}}
					></div>
				</div>
			</div>
		</section>
	);
}
