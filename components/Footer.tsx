const links = [
	{ href: "https://github.com/flathill404", label: "GitHub" },
	{ href: "https://x.com/flathill404", label: "X" },
];

export default function Footer() {
	return (
		<footer className="mt-24 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
			<p>&copy; {new Date().getFullYear()} flathill404</p>
			<ul className="flex gap-6">
				{links.map((link) => (
					<li key={link.href}>
						<a
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							className="no-underline hover:text-foreground"
						>
							{link.label}
						</a>
					</li>
				))}
			</ul>
		</footer>
	);
}
