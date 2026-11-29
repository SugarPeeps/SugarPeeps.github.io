export type Address = {
	street1: string;
	street2?: string;
	city: string;
	mapWidgetUrl: string;
};

export const BallardAddress: Address = {
	street1: "5306 Ballard Ave NW #211",
	street2: "Inside Valhalla Building, Floor 2",
	city: "Seattle, WA",
	mapWidgetUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1343.4540463328594!2d-122.38418649049461!3d47.66678181592203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x549016a4051679fd%3A0x2b462a866db3c261!2sSugar%20Peeps!5e0!3m2!1sen!2sus!4v1795895178307!5m2!1sen!2sus",
};

export const FremontAddress: Address = {
	street1: "1234 New Street",
	city: "Seattle, WA",
	mapWidgetUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2687.7062768112337!2d-122.35331922215848!3d47.651274371193814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54901507524e935d%3A0x9f9e3a07bbbb2a8d!2sStatue%20of%20Lenin!5e0!3m2!1sen!2sus!4v1795923418751!5m2!1sen!2sus",
};

export const ContactEmail = "sugarpeepssugaring@gmail.com";
export const ContactPhone = "(360) 421-8430";
export const ContactAddress = "5306 Ballard Ave NW #211";
export const ContactAddress2 = "Inside Valhalla Building, Floor 2";
export const ContactCity = "Seattle, WA";
export const InstagramUrl = "https://www.instagram.com/sugarpeepssugaring";
export const FacebookUrl = "https://www.facebook.com/sugarpeepsbygen";
export const GlossGeniusUrl = "https://sugarpeeps.glossgenius.com";
export const GlossGeniusSchedulingUrl = "https://sugarpeeps.glossgenius.com/services";

export type NavLink = {
	label: string;
	path: string;
};

export const NavLinks: NavLink[] = [
	{ label: "Home", path: "/" },
	{ label: "Sugar", path: "/sugar" },
	{ label: "About", path: "/about" },
	{ label: "Appointments", path: "/appointments" },
	{ label: "Policies", path: "/policies" },
];
