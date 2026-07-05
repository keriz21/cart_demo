import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import CartList from "./components/CartList";
import { products } from "./data/products";

const App = () => {
	const [cartItems, setCartItems] = useState([]);

	const handleAddToCart = (product) => {
		setCartItems((prevItems) => {
			const existingItem = prevItems.find((item) => item.id === product.id);

			if (existingItem) {
				return prevItems.map((item) =>
					item.id === product.id
						? { ...item, quantity: item.quantity + 1 }
						: item,
				);
			} else {
				return [...prevItems, { ...product, quantity: 1 }];
			}
		});
	};

	const handleRemoveItem = (productId) => {
		setCartItems((prevItems) => {
			const existingItem = prevItems.find((item) => item.id === productId);

			if (existingItem.quantity > 1) {
				return prevItems.filter((item) => item.id !== productId);
			} else {
				return prevItems.map((item) =>
					item.id === productId
						? { ...item, quantity: item.quantity - 1 }
						: item,
				);
			}
		});
	};

	const handleClearCart = () => {
		setCartItems([]);
	};

	const totalItems = cartItems.reduce(
		(total, item) => total + item.quantity,
		0,
	);

	useEffect(() => {
		console.log("Cart Items Updated:", cartItems);
		console.log(products);
	});

	return (
		<div className="app-container">
			<Header cartCount={totalItems} />

			<div className="store-layout">
				<div className="product-section">
					<ProductList products={products} onAddToCart={handleAddToCart} />
				</div>

				<div className="cart-section">
					<CartList
						cartItems={cartItems}
						onAddItem={handleAddToCart}
						onRemoveItem={handleRemoveItem}
						onClearCart={handleClearCart}
					/>
				</div>
			</div>

			<Footer />
		</div>
	);
};

export default App;
