import { useEffect } from "react";

export default function Notification ({ notification, onClose }) {
	useEffect(() => {
		if (!notification) {
			return;
		}

		const timer = setTimeout(() => {
			onClose();
		}, 4000);

		return () => clearTimeout(timer);
	}, [notification, onClose]);

	if (!notification) {
		return null;
	}

	return (
		<div className={"notification notification-" + notification.type}>
			<div>
				{notification.message}
			</div>

			<button type="button" onClick={onClose}>
				x
			</button>
		</div>
	);
}