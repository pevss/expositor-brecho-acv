// Bloco cinza "piscando" que ocupa o lugar de um conteúdo enquanto ele carrega.
// O tamanho e o arredondamento vêm de fora, pela className (ex: "h-6 w-24 rounded-lg").
export default function Skeleton({ className = "" }) {
	return (
		<div
			aria-hidden="true"
			className={`animate-pulse bg-main-border/70 ${className}`}
		/>
	);
}
