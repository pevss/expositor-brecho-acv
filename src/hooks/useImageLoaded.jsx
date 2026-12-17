import { useState, useEffect } from "react";

export default function useImageLoaded(src) {
	const [loadedSrc, setLoadedSrc] = useState(null);

	useEffect(() => {
		if (!src) return;

		const image = new Image();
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
