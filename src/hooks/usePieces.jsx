import { useState, useEffect } from "react";

import getPiecesSheetData from "../model/getPiecesSheetData";

export default function usePieces() {
	// Começa como "carregando": na primeira vez que a tela aparece a planilha ainda não respondeu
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
				// Dando certo ou errado, o carregamento terminou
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
