import Button from "../ui/Button";

export default function HeroSection({ config, onExplore }) {
	const {
		textoPrincipalHome,
		textoSecundarioHome,
		tituloHome,
		textoFaixaSuperior,
		textoBotaoHome,
		imagemHomeComputador,
		//imagemHomeCelular,
	} = config;

	return (
		<section className="h-dvh flex flex-col">
			<span className="w-full text-center text-base font-normal bg-lime-green p-2.5">
				{textoFaixaSuperior}
			</span>
			<div className="flex h-full bg-main-bg">
				<div className="w-1/2 flex flex-col p-10 justify-center items-left gap-11">
					<div className="flex flex-col gap-5">
						<p className="text-2xl font-medium">{tituloHome}</p>
						<h1 className="text-6xl font-bold">
							{textoPrincipalHome}
						</h1>
						<p className="text-xl">{textoSecundarioHome}</p>
					</div>
					<Button onClick={onExplore} isFullWidth={false}>
						{textoBotaoHome?.toUpperCase()}
					</Button>
				</div>
				<div
					className="w-1/2 bg-no-repeat bg-cover"
					style={{
						backgroundImage: `url(${imagemHomeComputador})`,
					}}
				></div>
			</div>
		</section>
	);
}
