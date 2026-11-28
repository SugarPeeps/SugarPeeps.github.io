import React from "react";

export default function MapWidget() {
	return (
		<iframe
			src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1343.4540463328594!2d-122.38418649049461!3d47.66678181592203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x549016a4051679fd%3A0x2b462a866db3c261!2sSugar%20Peeps!5e0!3m2!1sen!2sus!4v1795895178307!5m2!1sen!2sus"
			className="w-full h-96 border-0"
			allowFullScreen={false}
			loading="lazy"
			referrerPolicy="strict-origin-when-cross-origin">
		</iframe>
	);
}
