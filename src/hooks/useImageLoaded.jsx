import { useState, useEffect } from "react";

// Diz se a imagem de um link já terminou de baixar.
// Serve pras imagens do Drive, que às vezes demoram depois que a planilha já respondeu.
export default function useImageLoaded(src) {
	const [loadedSrc, setLoadedSrc] = useState(null);

	useEffect(() => {
		if (!src) return;

		const image = new Image();
		// Se der erro, também paramos de mostrar o "carregando" pra não ficar piscando pra sempre
		image.onload = () => setLoadedSrc(src);
		image.onerror = () => setLoadedSrc(src);
		image.src = src;

		return () => {
			image.onload = null;
			image.onerror = null;
		};
	}, [src]);

	return Boolean(src) && loadedSrc === src;
}
