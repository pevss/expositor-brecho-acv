import { pieceSheetName } from "../config";

const sheetId = import.meta.env.VITE_GOOGLE_SHEETS_ID;
const apiKey = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY;

export default async function getPiecesSheetData() {
	const range = `${pieceSheetName}!A:Z`;

	const url = new URL(
		`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}`,
	);

	url.searchParams.set("key", apiKey);

	const response = await fetch(url);

	if (!response.ok) {
		throw new Error("Erro ao buscar dados da planilha");
	}

	const rawData = await response.json();

	const columns = rawData.values[0];
	const cleanColumns = columns.map((columnName) => {
		return columnName
			.replace(/\([^)]*\)/g, "")
			.normalize("NFD")
			.replace(/[\u0300-\u036f]/g, "")
			.replace(/[^a-zA-Z0-9\s]/g, "")
			.trim()
			.toLowerCase()
			.replace(/\s+([a-z0-9])/g, (_, letra) => letra.toUpperCase())
			.replace(/^[A-Z]/, (letra) => letra.toLowerCase());
	});

	const pieces = rawData.values.filter((_, i) => i > 0);
	const cleanPieces = pieces.map((pieceData) => {
		const pieceObj = pieceData.reduce((acc, columnData, columnIdx) => {
			if (cleanColumns[columnIdx] === "foto") {
				const regex = /\/file\/d\/([^/]+)/;
				const result = columnData.match(regex);

				// Célula vazia ou link que não é do Drive: a peça fica sem foto ("Foto em breve")
				acc[cleanColumns[columnIdx]] = result
					? `https://drive.google.com/thumbnail?id=${result[1]}&sz=w1000`
					: null;
			} else {
				acc[cleanColumns[columnIdx]] = columnData;
			}

			return acc;
		}, {});

		return pieceObj;
	});

	return cleanPieces;
}
