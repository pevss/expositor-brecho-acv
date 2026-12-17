import { useState, useRef } from "react";

import HeroSection from "./components/layout/HeroSection";
import PiecesSection from "./components/layout/PiecesSection";

import usePieces from "./hooks/usePieces";
import useSiteConfig from "./hooks/useSiteConfig";

export default function App() {
	const { siteConfig, isSiteConfigLoading } = useSiteConfig();
	const { pieces, arePiecesLoading } = usePieces();

	const [filters, setFilters] = useState({
		category: null,
		sizeQuantity: null,
		status: null,
		highlights: false,
	});
	const categories = Array.from(
		new Set(pieces.map((piece) => piece.categoria)),
	);
	const sizesQuantities = Array.from(
		new Set(pieces.map((piece) => piece.tamanhoQuantidade)),
	);
	const status = Array.from(new Set(pieces.map((piece) => piece.status)));
	const filteredPieces = pieces.filter(
		(piece) =>
			(!filters.category || piece.categoria === filters.category) &&
			(!filters.sizeQuantity ||
				piece.tamanhoQuatidade === filters.sizeQuantity) &&
			(!filters.status || piece.status === filters.status) &&
			(!filters.highlights || piece.destaque === "Sim"),
	);

	const piecesRef = useRef(null);
	const scrollToPiecesSection = function () {
		piecesRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start",
		});
	};

	return (
		<div className="bg-main-bg text-main-text">
			<HeroSection
				config={siteConfig}
				isLoading={isSiteConfigLoading}
				onExplore={scrollToPiecesSection}
			/>
			<div ref={piecesRef}>
				<PiecesSection
					pieces={filteredPieces}
					isLoading={arePiecesLoading || isSiteConfigLoading}
					setFilters={setFilters}
					siteConfig={siteConfig}
				/>
			</div>
		</div>
	);
}
