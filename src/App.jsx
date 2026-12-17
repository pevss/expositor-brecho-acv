import { useEffect, useState } from "react";
import getPiecesSheetData from "./model/getPiecesSheetData";

import HeroSection from "./components/layout/HeroSection";
import PiecesSection from "./components/layout/PiecesSection";
import getSiteConfigSheetData from "./model/getSiteConfigSheet";

export default function App() {
	const [siteConfig, setSiteConfig] = useState({});
	const [pieces, setPieces] = useState([]);
	const [filters, setFilters] = useState({
		category: null,
		sizeQuantity: null,
	});

	// const categories = new Set(pieces.map((piece) => piece.categoria));
	// const sizesQuantities = new Set(
	// 	pieces.map((piece) => piece.tamanhoQuantidade),
	// );

	const filteredPieces = pieces.filter(
		(piece) =>
			(!filters.category || piece.categoria === filters.category) &&
			(!filters.sizeQuantity ||
				piece.tamanhoQuatidade === filters.sizeQuantity),
	);

	useEffect(() => {
		const fetchPieces = async function () {
			const pieces = await getPiecesSheetData();
			setPieces(pieces);
		};

		fetchPieces();
	}, [setPieces]);

	useEffect(() => {
		const fetchConfig = async function () {
			const config = await getSiteConfigSheetData();
			setSiteConfig(config);
		};

		fetchConfig();
	}, [setSiteConfig]);

	return (
		<div className="bg-main-bg text-main-text">
			<HeroSection config={siteConfig} />
			<PiecesSection pieces={filteredPieces} setFilters={setFilters} />
		</div>
	);
}
