import { useState, useEffect } from "react";

import getPiecesSheetData from "../model/getPiecesSheetData";

export default function usePieces() {
	const [arePiecesLoading, setArePiecesLoading] = useState(false);
	const [pieces, setPieces] = useState([]);

	useEffect(() => {
		const fetchPieces = async function () {
			setArePiecesLoading(true);

			const pieces = await getPiecesSheetData();

			setPieces(pieces);

			setArePiecesLoading(false);
		};

		fetchPieces();
	}, [setPieces]);

	return {
		pieces,
		arePiecesLoading,
	};
}
