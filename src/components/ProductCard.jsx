const ProductCard = ({ product, onAddToCart }) => {
	const formatRupiah = (number) => {
		return new Intl.NumberFormat("id-ID", {
			style: "currency",
			currency: "IDR",
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(number);
	};

	return (
		<>
			<div className="product-card">
				<div className="product-image">{product.image}</div>
				<h3 className="product-name">{product.name}</h3>
				<p className="product-price">{formatRupiah(product.price)}</p>

				<button className="btn-add" onClick={() => onAddToCart(product)}>
					Add to Cart
				</button>
			</div>
		</>
	);
};

export default ProductCard;
