import type { Metadata } from "next";
import { BookCard } from "./BookCard";
import booksData from "./books.json";

export const metadata: Metadata = {
	title: "本棚 | flathill404のホームページ",
	description: "読んだ本の一覧です。",
};

export default function ShelfPage() {
	const books = Array.isArray(booksData)
		? booksData.sort((a, b) => {
				if (!a.published_at) return 1;
				if (!b.published_at) return -1;
				return b.published_at.localeCompare(a.published_at);
			})
		: [];

	return (
		<div className="space-y-10">
			<header>
				<h1 className="text-2xl font-semibold tracking-tight">本棚</h1>
				<p className="text-muted mt-2">読んだ本の一覧です。</p>
			</header>

			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-5 gap-y-8">
				{books.map((book) => (
					<BookCard key={book.url} book={book} />
				))}
			</div>
		</div>
	);
}
