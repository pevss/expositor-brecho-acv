import Button from "./Button";
import Skeleton from "./Skeleton";
import { StatusChip, HighlightChip } from "./Chip";

import { pieceCtaLabel, noPhotoLabel } from "../../config";

import useImageLoaded from "../../hooks/useImageLoaded";

export default function Piece({ piece, onClick }) {
	const { peca, categoria, tamanhoQuantidade, preco, status, foto, destaque } =
		piece;

	const isHighlighted = destaque === "Sim";

	const isImageLoaded = useImageLoaded(foto);

	return (
		<li className="flex flex-col gap-0 min-w-0">
			<div
				className="relative aspect-[3/4] bg-main-bg bg-no-repeat bg-cover bg-center rounded-t-2xl cursor-pointer md:rounded-t-3xl"
				style={{ backgroundImage: foto ? `url(${foto})` : "none" }}
				onClick={() => onClick(piece)}
			>
				{!foto && (
					<div className="absolute inset-0 flex items-center justify-center text-xs text-main-text/60 md:text-sm">
						{noPhotoLabel}
					</div>
				)}
				{foto && !isImageLoaded && (
					<Skeleton className="absolute inset-0 rounded-t-2xl md:rounded-t-3xl" />
				)}
				{status && (
					<StatusChip
						status={status}
						size="sm"
						className="absolute top-2 right-2 backdrop-blur-xs md:top-3 md:right-3"
					/>
				)}
				{isHighlighted && (
					<HighlightChip
						size="sm"
						className="absolute top-2 left-2 backdrop-blur-xs md:top-3 md:left-3"
					/>
				)}
			</div>
			<div className="flex flex-1 flex-col gap-2.5 p-2.5 rounded-b-2xl border-main-border border w-full md:gap-3.5 md:p-3.5 md:rounded-b-3xl">
				<div className="flex flex-col gap-0.5 md:gap-1">
					<div className="flex justify-between items-center gap-2 text-xs font-medium md:text-base">
						<span className="truncate">{categoria}</span>
						<span className="shrink-0">{tamanhoQuantidade}</span>
					</div>
					<span
						className="font-semibold text-sm truncate capitalize md:text-xl"
						title={peca}
					>
						{peca}
					</span>
					{preco && (
						<span className="font-bold text-sm text-leaf-green md:text-lg">
							{preco}
						</span>
					)}
				</div>
				<div className="mt-auto">
					<Button
						onClick={() => onClick(piece)}
						isFullWidth={true}
						size="compact"
					>
						{pieceCtaLabel}
					</Button>
				</div>
			</div>
		</li>
	);
}
