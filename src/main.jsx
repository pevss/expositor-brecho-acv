import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import ModalProvider from "./contexts/Modal/ModalProvider.jsx";
import Modal from "./components/layout/Modal.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<ModalProvider>
			<Modal />
			<App />
		</ModalProvider>
	</StrictMode>,
);
