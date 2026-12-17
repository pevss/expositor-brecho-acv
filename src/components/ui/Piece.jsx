import { pieceCtaLabel, pieceImageAltText } from "../../config";

export default function Piece({ piece, onClick }) {
	const {
		peca,
		categoria,
		tamanhoQuantidade,
		preco,
		status,
		foto,
		destaque,
	} = piece;

	return (
		<li>
			<img src={foto} alt={pieceImageAltText} />
			<div>
				<div>
					<div>
						<span>{categoria}</span>
						<span>{tamanhoQuantidade}</span>
					</div>
					<span>{peca}</span>
				</div>
				<div>{pieceCtaLabel}</div>
			</div>
		</li>
	);
}
