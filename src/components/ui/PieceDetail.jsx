import { useContext } from "react";
import { XIcon } from "@phosphor-icons/react";

import Button from "./Button";
import Skeleton from "./Skeleton";
import Chip, { StatusChip, HighlightChip } from "./Chip";

import { ModalContext } from "../../contexts/Modal/ModalContext";
import useImageLoaded from "../../hooks/useImageLoaded";

import {
	pieceImageAltText,
	noPhotoLabel,
	sizeQuantityLabel,
	interestButtonLabel,
	soldPieceHint,
	highlightLabel,
} from "../../config";

export default function PieceDetail({ piece, siteConfig }) {
	const { closeModal } = useContext(ModalContext);
	const isImageLoaded = useImageLoaded(piece.foto);

	const isSold = piece.status === "Vendida";
	const isHighlight = piece.destaque === "Sim";

	const handleFlagInterest = function () {
		const phone = siteConfig.numeroWhatsappContato;
		const message = `Olá! Tenho interesse na peça ${piece.codigo} - ${piece.peca} do brechó da ACV!`;
		const encodedMessage = encodeURIComponent(message);

		const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

		window.open(whatsappUrl, "_blank");
	};

	return (
		<div className="relative flex flex-col md:flex-row">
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
			<button
				type="button"
				aria-label="Fechar"
				onClick={closeModal}
				className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white shadow-md cursor-pointer hover:bg-main-bg"
			>
				<XIcon size={22} weight="bold" />
			</button>
			<div className="flex flex-1 flex-col gap-4 p-5 md:p-6 md:pt-14">
				{isHighlight && <HighlightChip label={highlightLabel} />}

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
					{piece.status && <StatusChip status={piece.status} />}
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
