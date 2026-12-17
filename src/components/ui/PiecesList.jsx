import Piece from "./Piece";
import PieceSkeleton from "./PieceSkeleton";

import { loadingPiecesPlaceholderCount } from "../../config";

export default function PiecesList({ pieces, isLoading, onClickPiece }) {
	return (
		<ul
			className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5"
			aria-busy={isLoading}
		>
			{isLoading
				? Array.from({ length: loadingPiecesPlaceholderCount }, (_, i) => (
						<PieceSkeleton key={i} />
					))
				: pieces.map((piece, i) => (
						<Piece piece={piece} onClick={onClickPiece} key={i} />
					))}
		</ul>
	);
}
