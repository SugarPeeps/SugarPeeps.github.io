export type Address = {
	street1: string;
	street2?: string;
	city: string;
};

export const BallardAddress: Address = {
	street1: "5306 Ballard Ave NW #211",
	street2: "Inside Valhalla Building, Floor 2",
	city: "Seattle, WA",
};

export const FremontAddress: Address = {
	street1: "1234 New Street",
	city: "Seattle, WA",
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
