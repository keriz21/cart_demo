const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="store-footer">
			<p className="store-footer__text">
				© {currentYear} Cart Demo. Built with React for a clean shopping
				experience.
			</p>
		</footer>
	);
};

export default Footer;
