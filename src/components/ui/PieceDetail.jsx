import { useContext } from "react";
import { StarIcon, XIcon } from "@phosphor-icons/react";

import Button from "./Button";
import Skeleton from "./Skeleton";

import { ModalContext } from "../../contexts/Modal/ModalContext";
import useImageLoaded from "../../hooks/useImageLoaded";

import {
	pieceImageAltText,
	noPhotoLabel,
	sizeQuantityLabel,
	interestButtonLabel,
	soldPieceHint,
} from "../../config";

const statusChipStyleMap = {
	Disponível: "border-leaf-green bg-lime-green/20 text-leaf-green",
	Reservada: "border-amber-600 bg-amber-300/20 text-amber-700",
	Vendida: "border-red-900 bg-red-500/20 text-red-900",
};

// "Etiqueta" pequena com uma informação da peça (tamanho, categoria, código...)
function Chip({ className = "border-main-border bg-main-bg", children }) {
	return (
		<span
			className={`flex w-fit items-center gap-1 rounded-lg border px-2.5 py-1 text-sm font-medium ${className}`}
		>
			{children}
		</span>
	);
}

// Conteúdo da janelinha que abre ao clicar em "Ver peça".
// Celular: foto em cima e informações embaixo. A partir do "md": foto à esquerda e informações à direita.
export default function PieceDetail({ piece, siteConfig }) {
	const { closeModal } = useContext(ModalContext);
	const isImageLoaded = useImageLoaded(piece.foto);

	// Por enquanto só a peça vendida bloqueia o contato.
	// Se a ACV não quiser contato por peça reservada, é só trocar por:
	// piece.status === "Vendida" || piece.status === "Reservada"
	const isSold = piece.status === "Vendida";
	const isHighlight = piece.destaque === "Sim";

	const handleFlagInterest = function () {
		// O número vem da planilha, na aba "Configuração Site"
		const phone = siteConfig.numeroWhatsappContato;
		const message = `Olá! Tenho interesse na peça ${piece.codigo} - ${piece.peca} do brechó da ACV!`;
		const encodedMessage = encodeURIComponent(message);

		const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

		window.open(whatsappUrl, "_blank");
	};

	return (
		<div className="relative flex flex-col md:flex-row">
			{/* Foto */}
			<div
				role="img"
				aria-label={pieceImageAltText}
				className="relative w-full shrink-0 aspect-[4/5] max-h-[55dvh] bg-main-bg md:aspect-auto md:max-h-none md:w-1/2 md:min-h-[32rem]"
			>
				{piece.foto ? (
					<>
						{!isImageLoaded && (
							<Skeleton className="absolute inset-0" />
						)}
						<div
							className="absolute inset-0 bg-no-repeat bg-cover bg-center"
							style={{ backgroundImage: `url(${piece.foto})` }}
						/>
					</>
				) : (
					<div className="absolute inset-0 flex items-center justify-center text-sm text-main-text/60">
						{noPhotoLabel}
					</div>
				)}
			</div>

			{/* Botão de fechar (fica por cima da foto no celular) */}
			<button
				type="button"
				aria-label="Fechar"
				onClick={closeModal}
				className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-white shadow-md cursor-pointer hover:bg-main-bg"
			>
				<XIcon size={18} weight="bold" />
			</button>

			{/* Informações */}
			<div className="flex flex-1 flex-col gap-4 p-5 md:p-6 md:pt-14">
				{isHighlight && (
					<Chip className="border-yellow-400 bg-yellow-400/20 text-yellow-700">
						<StarIcon size={14} weight="fill" />
						Destaque
					</Chip>
				)}

				<div className="flex flex-col gap-1">
					<h2 className="text-2xl font-bold leading-tight capitalize">
						{piece.peca}
					</h2>
					<span className="text-xl font-bold text-leaf-green">
						{piece.preco}
					</span>
				</div>

				<div className="flex flex-wrap gap-2">
					{piece.tamanhoQuantidade && (
						<Chip>
							{sizeQuantityLabel}: {piece.tamanhoQuantidade}
						</Chip>
					)}
					{piece.categoria && <Chip>{piece.categoria}</Chip>}
					{piece.codigo && <Chip>Código {piece.codigo}</Chip>}
					{piece.status && (
						<Chip className={statusChipStyleMap[piece.status]}>
							{piece.status}
						</Chip>
					)}
				</div>

				{piece.descricaoCurta && (
					<p className="text-base text-main-text/80">
						{piece.descricaoCurta}
					</p>
				)}

				<div className="mt-auto flex flex-col gap-2 pt-2">
					<Button
						variant="green"
						isFullWidth={true}
						isDisabled={isSold}
						onClick={handleFlagInterest}
					>
						{interestButtonLabel}
					</Button>
					{isSold && (
						<span className="text-center text-xs text-main-text/60">
							{soldPieceHint}
						</span>
					)}
				</div>
			</div>
		</div>
	);
}
