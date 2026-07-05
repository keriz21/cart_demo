// import React from "react";

const Header = ({ cartCount }) => {
	return (
		<header className="store-header">
			<div className="logo">Mage Store</div>
			<div className="cart-badge">
				<span>🛒</span> Cart ({cartCount})
			</div>
		</header>
	);
};

export default Header;
