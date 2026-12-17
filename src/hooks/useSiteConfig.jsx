import { useState, useEffect } from "react";

import getSiteConfigSheetData from "../model/getSiteConfigSheet";

export default function useSiteConfig() {
	// Começa como "carregando": na primeira vez que a tela aparece a planilha ainda não respondeu
	const [isSiteConfigLoading, setIsSiteConfigLoading] = useState(true);
	const [siteConfig, setSiteConfig] = useState({});

	useEffect(() => {
		const fetchConfig = async function () {
			try {
				const config = await getSiteConfigSheetData();

				setSiteConfig(config);
			} catch (error) {
				console.error("Erro ao carregar a configuração do site:", error);
			} finally {
				// Dando certo ou errado, o carregamento terminou
				setIsSiteConfigLoading(false);
			}
		};

		fetchConfig();
	}, []);

	return {
		isSiteConfigLoading,
		siteConfig,
	};
}
