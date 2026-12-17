import Skeleton from "./Skeleton";

export default function PieceSkeleton() {
	return (
		<li className="flex flex-col gap-0 min-w-0" aria-hidden="true">
			<Skeleton className="aspect-[3/4] rounded-t-2xl md:rounded-t-3xl" />
			<div className="flex flex-col gap-2.5 p-2.5 rounded-b-2xl border-main-border border w-full md:gap-3.5 md:p-3.5 md:rounded-b-3xl">
				<div className="flex flex-col gap-1">
					<div className="flex justify-between items-center">
						<Skeleton className="h-4 w-16 rounded-lg md:h-6 md:w-24" />
						<Skeleton className="h-4 w-6 rounded-lg md:h-6 md:w-10" />
					</div>
					<Skeleton className="h-5 w-3/4 rounded-lg md:h-7" />
					<Skeleton className="h-5 w-1/3 rounded-lg md:h-6" />
				</div>
				<Skeleton className="h-8 w-full rounded-lg md:h-10" />
			</div>
		</li>
	);
}
