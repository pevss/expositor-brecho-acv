import Skeleton from "./Skeleton";

// Versão "carregando" do card de peça (Piece.jsx), com as mesmas medidas
// pra lista não "pular" quando as peças de verdade aparecerem.
export default function PieceSkeleton() {
	return (
		<li className="flex flex-col gap-0" aria-hidden="true">
			<Skeleton className="h-72 rounded-t-3xl" />
			<div className="flex flex-col gap-3.5 p-3.5 rounded-b-3xl border-main-border border w-full">
				<div className="flex flex-col gap-1">
					<div className="flex justify-between items-center">
						<Skeleton className="h-6 w-24 rounded-lg" />
						<Skeleton className="h-6 w-10 rounded-lg" />
					</div>
					<Skeleton className="h-7 w-3/4 rounded-lg" />
				</div>
				<Skeleton className="h-10 w-full rounded-lg" />
			</div>
		</li>
	);
}
