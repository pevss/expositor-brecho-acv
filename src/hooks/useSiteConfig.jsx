import { useState, useEffect } from "react";

import getSiteConfigSheetData from "../model/getSiteConfigSheet";

export default function useSiteConfig() {
	const [isSiteConfigLoading, setIsSiteConfigLoading] = useState(false);
	const [siteConfig, setSiteConfig] = useState({});

	useEffect(() => {
		const fetchConfig = async function () {
			setIsSiteConfigLoading(true);

			const config = await getSiteConfigSheetData();
			setSiteConfig(config);

			setIsSiteConfigLoading(false);
		};

		fetchConfig();
	}, [setSiteConfig]);

	return {
		isSiteConfigLoading,
		siteConfig,
	};
}
