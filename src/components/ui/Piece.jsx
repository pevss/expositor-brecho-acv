import Button from "./Button";
import Skeleton from "./Skeleton";

import { StarIcon } from "@phosphor-icons/react";

import { pieceCtaLabel, noPhotoLabel } from "../../config";

import useImageLoaded from "../../hooks/useImageLoaded";

export default function Piece({ piece, onClick }) {
	const {
		peca,
		categoria,
		tamanhoQuantidade,
		// preco, // eu real nao sei onde colocar o preco dentro desse componente
		status,
		foto,
		destaque,
	} = piece;

	const statusSpanStyleMap = {
		Disponível: "border-leaf-green bg-lime-green/20 text-leaf-green",
		Reservada: "border-amber-600 bg-amber-300/20 text-amber-600",
		Vendida: "border-red-900 bg-red-500/20 text-red-900",
	};

	const isHighlighted = destaque === "Sim";

	// Enquanto a foto do Drive baixa, aparece o bloco "carregando" no lugar dela
	const isImageLoaded = useImageLoaded(foto);

	return (
		<li className="flex flex-col gap-0">
			<div
				className="relative h-72 bg-no-repeat bg-cover bg-center rounded-t-3xl"
				style={{ backgroundImage: `url(${foto})` }}
			>
				{!foto && (
					<div className="absolute inset-0 flex items-center justify-center rounded-t-3xl bg-main-bg text-sm text-main-text/60">
						{noPhotoLabel}
					</div>
				)}
				{foto && !isImageLoaded && (
					<Skeleton className="absolute inset-0 rounded-t-3xl" />
				)}
				<span
					className={` absolute top-3 right-3 rounded-full border font-semibold text-xs px-3.5 py-1.5 backdrop-blur-xs ${statusSpanStyleMap[status]}`}
				>
					{status}
				</span>
				{isHighlighted && (
					<StarIcon
						className="absolute top-3 left-3 rounded-full border p-1.5 border-yellow-400 text-yellow-400 bg-yellow-400/20"
						size={28}
						weight="fill"
					/>
				)}
			</div>
			<div className="flex flex-col gap-3.5 p-3.5 rounded-b-3xl border-main-border border w-full">
				<div className="flex flex-col gap-1">
					<div className="flex justify-between items-center">
						<span className="font-medium text-base">
							{categoria}
						</span>
						<span className="font-medium text-base">
							{tamanhoQuantidade}
						</span>
					</div>
					<span
						className="font-semibold text-xl truncate capitalize"
						title={peca}
					>
						{peca}
					</span>
				</div>
				<Button onClick={() => onClick(piece)} isFullWidth={true}>
					{pieceCtaLabel}
				</Button>
			</div>
		</li>
	);
}
