import ProductCard from "./ProductCard";

import { useEffect } from "react";

const ProductList = ({ products, onAddToCart }) => {
	useEffect(() => {
		console.log("Product List Updated:", products);
	}, [products]);
	return (
		<div className="product-grid">
			{products.map((product) => (
				<ProductCard
					key={product.id}
					product={product}
					onAddToCart={onAddToCart}
				/>
			))}
		</div>
	);
};

export default ProductList;
