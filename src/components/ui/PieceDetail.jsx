import Button from "./Button";

export default function PieceDetail({ piece, siteConfig }) {
	// nao sei se pode entrar em contato se a peça está reeservada
	const isAvailable = piece.status !== "Vendida";
	const isGetInTouchButtonEnabled = !isAvailable;

	const isHighlight = piece.destaque === "Sim";

	const statusSpanStyleMap = {
		Disponível: "border-leaf-green bg-lime-green/20 text-leaf-green",
		Reservada: "border-amber-600 bg-amber-300/20 text-amber-600",
		Vendida: "border-red-900 bg-red-500/20 text-red-900",
	};

	const handleFlagInterest = function () {
		// ta com o numero do pedro pra testes, qqr coisa eh so mudar na planilha na aba "configuracao site"
		const phone = siteConfig.numeroWhatsappContato;
		const message = `Olá! Tenho interesse na peça ${piece.codigo} - ${piece.peca} do brechó da ACV!`;
		const encodedMessage = encodeURIComponent(message);

		const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

		window.open(whatsappUrl, "_blank");
	};

	return (
		<div className="flex gap-2">
			<div
				className="relative flex-1 h-[75vh] bg-no-repeat bg-cover bg-center rounded-lg"
				style={{ backgroundImage: `url(${piece.foto})` }}
			/>
			<div className="flex-1 flex flex-col gap-1 justify-between">
				<div className="flex flex-col gap-5">
					<div className="flex gap-2">
						{isHighlight && (
							<span
								className={`${statusSpanStyleMap[piece.status]} w-fit rounded-full border font-medium text-xs px-3.5 py-1.5 border-yellow-400 text-yellow-400 bg-yellow-400/20`}
							>
								Destaque!
							</span>
						)}
						<span
							className={`${statusSpanStyleMap[piece.status]} w-fit rounded-full border font-semibold text-xs px-3.5 py-1.5`}
						>
							{piece.status}
						</span>
					</div>

					<div className="flex flex-col gap-2">
						<span className="font-semibold text-xl capitalize">
							{piece.peca}
						</span>
						<span>
							Tamanho / Quantidade: {piece.tamanhoQuantidade}
						</span>
						<span>{piece.descricaoCurta}</span>
					</div>

					<span className="font-black text-2xl">{piece.preco}</span>
				</div>

				<Button
					isFullWidth={true}
					onClick={handleFlagInterest}
					isDisabled={isGetInTouchButtonEnabled}
				>
					Entrar em contato
				</Button>
			</div>
		</div>
	);
}
