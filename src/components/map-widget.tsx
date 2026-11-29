import React from "react";

interface MapWidgetProps {
	url: string,
};

export default function MapWidget(props: MapWidgetProps) {
	return (
		<iframe
			src={props.url}
			className="w-full h-96 border-0"
			allowFullScreen={false}
			loading="lazy"
			referrerPolicy="strict-origin-when-cross-origin">
		</iframe>
	);
}
