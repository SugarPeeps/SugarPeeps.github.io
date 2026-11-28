import { Metadata } from "next";
import { Slide, Carousel } from "@/components/carousel";

export const metadata: Metadata = {
	title: "Sugar Peeps – Be sweet to your skin!",
};

const slides: Slide[] = [
	{ src: "/images/carousel/1.jpg", alt: "" },
	{ src: "/images/carousel/2.jpg", alt: "" },
	{ src: "/images/carousel/3.jpg", alt: "" },
	{ src: "/images/carousel/4.png", alt: "" },
	{ src: "/images/carousel/5.jpg", alt: "" },
];

export default function Page() {
	return (
		<main>
			<Carousel slides={slides} />
			<h2>Hello, hellooo! So glad you&apos;re here!</h2>
			<p>
				You&apos;ve found Sugar Peeps... a space that welcomes and celebrates{" "}
				<strong>EVERY BODY</strong>. Genevieve believes strongly that sugaring
				and all personal services should be affirming and positive experiences.
				She strives to be a master of her chosen esthetic specialties, and
				offers a wealth of information regarding her thoughtfully curated
				offerings. From the beginning it has been Sugar Peeps mission to provide
				ethical, quality, caring services with a focus on natural, eco-friendly
				products. When you become a Sugar Peeps&apos; peep rest assured you will
				be in skilled, caring, attentive hands.
			</p>
			<p>
				Scheduling is easy! Simply click the Book Now button above and select
				your desired sugar, luxe skin treatment, and/or custom airbrush spray tan services. You&apos;ll be supporting a small woman
				owned business, our local economy, AND choosing sustainable, eco-conscious, gentle services that are sweet to the environment and your skin.
			</p>
			<p>Bonus: Dottie (Genevieve&apos;s gorgeous little shop pup) comes
				to work every day as well. She's a shy mamacita who will likely clickedy clack around and give you the infamous dachshund side eye from her fluffy princess bed. However, occasionally she does decide to pass out a tiny nose boop or lick to an outstretched hand. Come around often enough and she's even been known to wiggle on over and coyly request scritches. Jussayin...
			</p>
			<p>
				<strong><em>Welcome to the sweet side of self care!</em></strong>
			</p>
		</main>
	);
}
