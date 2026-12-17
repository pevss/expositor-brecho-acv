import { useContext } from "react";
import PiecesList from "../ui/PiecesList";
import { ModalContext } from "../../contexts/Modal/ModalContext";
import PieceDetail from "../ui/PieceDetail";

import { emptyPiecesMessage } from "../../config";

export default function PiecesSection({
	pieces,
	isLoading,
	setFilters,
	siteConfig,
}) {
	const { openModal, setModalContent, setModalLabel, hideModalHeader } =
		useContext(ModalContext);

	const handleClickPiece = function (piece) {
		setModalLabel("Peça");
		hideModalHeader();
		setModalContent(<PieceDetail piece={piece} siteConfig={siteConfig} />);
		openModal();
	};

	return (
		<div className="flex flex-col gap-2.5 px-4 py-5 bg-white sm:px-10">
			<span>Nossas peças</span>
			{!isLoading && pieces.length === 0 ? (
				<p className="py-10 text-center">{emptyPiecesMessage}</p>
			) : (
				<PiecesList
					pieces={pieces}
					isLoading={isLoading}
					onClickPiece={handleClickPiece}
				/>
			)}
		</div>
	);
}
