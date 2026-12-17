import { useState, useEffect } from "react";

import getPiecesSheetData from "../model/getPiecesSheetData";

export default function usePieces() {
	const [arePiecesLoading, setArePiecesLoading] = useState(true);
	const [pieces, setPieces] = useState([]);

	useEffect(() => {
		const fetchPieces = async function () {
			try {
				const pieces = await getPiecesSheetData();

				setPieces(pieces);
			} catch (error) {
				console.error("Erro ao carregar as peças:", error);
			} finally {
				setArePiecesLoading(false);
			}
		};

		fetchPieces();
	}, []);

	return {
		pieces,
		arePiecesLoading,
	};
}
