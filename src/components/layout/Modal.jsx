import { useContext, useEffect } from "react";

import { ModalContext } from "../../contexts/Modal/ModalContext";
import { XIcon } from "@phosphor-icons/react";

export default function Modal() {
	const { isModalOpened, closeModal, modalLabel, modalContent, hasHeader } =
		useContext(ModalContext);

	useEffect(() => {
		if (!isModalOpened) return;

		// Bloqueia o scroll da página
		const scrollY = window.scrollY;
		const body = document.body;

		const previousStyles = {
			position: body.style.position,
			top: body.style.top,
			width: body.style.width,
			overflow: body.style.overflow,
		};

		body.style.position = "fixed";
		body.style.top = `-${scrollY}px`;
		body.style.width = "100%";
		body.style.overflow = "hidden";

		// Fecha o modal com ESC
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				closeModal();
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			window.removeEventListener("keydown", handleKeyDown);

			// Restaura o scroll e os estilos anteriores
			Object.assign(body.style, previousStyles);
			window.scrollTo(0, scrollY);
		};
	}, [isModalOpened, closeModal]);

	if (!isModalOpened) return null;

	return (
		<div
			id="backdrop"
			className="
                fixed inset-0 z-50
                flex items-center justify-center
                p-4 overflow-y-auto
                backdrop-blur-[1.5px]
            "
			style={{ backgroundColor: "#00000050" }}
			onClick={(e) => {
				if (e.target.id === "backdrop") {
					closeModal();
				}
			}}
		>
			<dialog
				open
				className={`${hasHeader ? "p-4" : "p-0"}
                    m-0 relative
                    flex flex-col gap-5
                    rounded-2xl
                    bg-white text-main-text
                    w-full min-w-0 max-w-2xl md:max-w-3xl
                    max-h-[calc(100dvh-2rem)]
                    overflow-y-auto
                `}
			>
				{hasHeader && (
					<div className="flex gap-5 items-center justify-between">
						<span className="font-semibold">
							{modalLabel}
						</span>

						<XIcon
							size={20}
							className="cursor-pointer text-main-text/60"
							onClick={closeModal}
						/>
					</div>
				)}

				{modalContent}
			</dialog>
		</div>
	);
}
