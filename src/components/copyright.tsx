"use client";

export default function Copyright() {
	const currentYear = new Date().getFullYear();

	return (
		<>
			&copy; {currentYear} Sugar Peeps
		</>
	);
}
