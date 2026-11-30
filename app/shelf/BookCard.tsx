import Image from "next/image";

type Book = {
	title: string;
	url: string;
	published_at?: string;
	og_url: string | null;
	og_image: string | null;
};

type BookCardProps = {
	book: Book;
};

export function BookCard({ book }: BookCardProps) {
	const link = book.og_url ? book.og_url : book.url;
	const hasImage = !!book.og_image;

	return (
		<a
			href={link}
			target="_blank"
			rel="noopener noreferrer"
			className="block no-underline group"
		>
			<div className="relative h-40 w-full mb-3 bg-surface rounded-md overflow-hidden">
				{hasImage && book.og_image ? (
					<Image
						src={book.og_image}
						alt={book.title}
						fill
						className="object-contain p-2 transition-transform group-hover:scale-[1.03]"
						loading="lazy"
					/>
				) : (
					<div className="flex items-center justify-center w-full h-full">
						<span className="text-xs text-muted">No Image</span>
					</div>
				)}
			</div>
			<span className="block text-xs leading-relaxed break-words group-hover:text-accent">
				{book.title}
			</span>
		</a>
	);
}
