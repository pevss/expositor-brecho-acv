import { useState } from "react";

import { ModalContext } from "./ModalContext";

export default function ModalProvider({ children }) {
	const [isModalOpened, setIsModalOpen] = useState(false);
	const [modalLabel, setModalLabel] = useState("");
	const [modalContent, setModalContent] = useState(null);
	const [hasHeader, setHasHeader] = useState(true);

	const openModal = function () {
		setIsModalOpen(true);
	};

	const closeModal = function () {
		setIsModalOpen(false);
	};

	const showModalHeader = function () {
		setHasHeader(true);
	};

	const hideModalHeader = function () {
		setHasHeader(false);
	};

	return (
		<ModalContext.Provider
			value={{
				isModalOpened,
				modalLabel,
				setModalLabel,
				modalContent,
				setModalContent,
				hasHeader,
				showModalHeader,
				hideModalHeader,
				openModal,
				closeModal,
			}}
		>
			{children}
		</ModalContext.Provider>
	);
}
