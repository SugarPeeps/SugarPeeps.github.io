import MapWidget from "@/components/map-widget";
import { Address } from "@/components/structure";
import { BallardAddress, FremontAddress } from "@/constants";

export default function Page() {
	return (
		<main>
			<h2>Sugar Peeps is moving! 🚀✨🪐</h2>
			<p>Heads up dudes. New digs 2027</p>
			<h3>If your appointment is in December:</h3>
			<p>
				Same sugar, same location:
				<Address address={BallardAddress} />
				<MapWidget url={BallardAddress.mapWidgetUrl} />
			</p>
			<h3>If your appointment is in January:</h3>
			<p>
				New digs who dis
				<Address address={FremontAddress} />
				<MapWidget url={FremontAddress.mapWidgetUrl} />
			</p>
		</main>
	);
}
