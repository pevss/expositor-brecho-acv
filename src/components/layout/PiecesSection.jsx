import { useContext } from "react";
import PiecesList from "../ui/PiecesList";
import { ModalContext } from "../../contexts/Modal/ModalContext";
import PieceDetail from "../ui/PieceDetail";

export default function PiecesSection({ pieces, setFilters, siteConfig }) {
	const { openModal, setModalContent, setModalLabel } =
		useContext(ModalContext);

	const handleClickPiece = function (piece) {
		setModalLabel("Peça");
		setModalContent(<PieceDetail piece={piece} siteConfig={siteConfig} />);
		openModal();
	};

	return (
		<div className="flex flex-col gap-2.5 px-10 py-5 bg-white">
			<span>Nossas peças</span>
			<PiecesList pieces={pieces} onClickPiece={handleClickPiece} />
		</div>
	);
}
