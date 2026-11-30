import Image from "next/image";
import Link from "next/link";

const navItems = [
	{ href: "/diary", label: "日記" },
	{ href: "/shelf", label: "本棚" },
];

export default function Header() {
	return (
		<header className="flex flex-wrap items-center justify-between gap-4 mb-14">
			<Link
				href="/"
				className="flex items-center gap-3 no-underline font-semibold tracking-tight"
			>
				<Image
					src="/images/ducks/duck.webp"
					alt=""
					width={32}
					height={32}
					className="rounded-full"
					priority
				/>
				flathill404
			</Link>

			<nav className="flex gap-6 text-sm text-muted">
				{navItems.map((item) => (
					<Link
						key={item.href}
						href={item.href}
						className="no-underline hover:text-foreground"
					>
						{item.label}
					</Link>
				))}
			</nav>
		</header>
	);
}
