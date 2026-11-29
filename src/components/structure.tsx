import React from "react";
import {
	type Address,
	ContactEmail,
	ContactPhone,
} from "../constants";
import Link from "next/link";

interface AddressProps extends React.ComponentProps<"address"> {
	address: Address,
};

export function Address(props: AddressProps): JSX.Element {
	const address: Address = props.address;
	const url = `https://google.com/maps/?q=${address.street1}, ${address.city}`;
	const { className, ...otherProps } = props;

	return (
		<address className={`${className} not-italic`} {...otherProps}>
			<a href={url} target="_blank">
				<div className="font-bold">{address.street1}</div>
				{address.street2 &&
					<div>{address.street2}</div>}
				<div>{address.city}</div>
			</a>
		</address>
	);
}

export function Email({
	children,
}: {
	children?: React.ReactNode;
}): JSX.Element {
	const content = children || ContactEmail;
	return <Link href={`mailto:${ContactEmail}`}>{content}</Link>;
}

export function Phone() {
	return <a href={`tel:${ContactPhone}`}>{ContactPhone}</a>;
}
