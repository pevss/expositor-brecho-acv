import Piece from "./Piece";

export default function PiecesList({ pieces, onClickPiece }) {
	return (
		<ul className="grid grid-cols-4">
			{pieces.map((piece, i) => (
				<Piece piece={piece} onClick={onClickPiece} key={i} />
			))}
		</ul>
	);
}
