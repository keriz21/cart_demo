const CartList = ({ cartItems, onAddItem, onRemoveItem, onClearCart }) => {
	const formatRupiah = (amount) => {
		return new Intl.NumberFormat("id-ID", {
			style: "currency",
			currency: "IDR",
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(amount);
	};

	const totalHarga = cartItems.reduce(
		(total, item) => total + item.price * item.quantity,
		0,
	);

	return (
		<div className="cart-panel">
			<h3>Daftar Belanjaan</h3>
			{cartItems.length > 0 && (
				<button className="btn-clear" onClick={onClearCart}>
					Hapus Semua
				</button>
			)}

			{cartItems.length === 0 ? (
				<div>
					<p>Keranjang nya masih kosong</p>
				</div>
			) : (
				<div className="cart-content">
					<ul className="cart-items-list">
						{cartItems.map((item) => (
							<li key={item.id} className="cart-item">
								<div className="cart-item-info">
									<span className="cart-item-emoji">{item.image}</span>
									<div>
										<span className="cart-item-name">{item.name}</span>
										<span className="cart-item-price">
											{formatRupiah(item.price)}
										</span>
									</div>
								</div>

								<div className="cart-item-controls">
									<button
										className="btn-qty"
										onClick={() => onRemoveItem(item.id)}
									>
										-
									</button>
									<span className="qty-value">{item.quantity}</span>
									<button className="btn-qty" onClick={() => onAddItem(item)}>
										+
									</button>
								</div>

								<div className="cart-item-subtotal">
									{formatRupiah(item.price * item.quantity)}
								</div>
							</li>
						))}
					</ul>

					<div className="cart-total-section">
						<div className="cart-total-row">
							<span>Total Harga:</span>
							<strong className="total-price-text">
								{formatRupiah(totalHarga)}
							</strong>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default CartList;
