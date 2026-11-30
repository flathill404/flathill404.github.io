import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDiaryEntry, getDiarySlugs } from "@/lib/diary";

type Props = {
	params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
	return getDiarySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const entry = await getDiaryEntry(slug);
	if (!entry) return { title: "日記 | flathill404のホームページ" };
	return {
		title: `${entry.title} | flathill404のホームページ`,
		description: `${entry.date}の日記`,
	};
}

export default async function DiaryEntryPage({ params }: Props) {
	const { slug } = await params;
	const entry = await getDiaryEntry(slug);
	if (!entry) notFound();

	return (
		<article className="space-y-10">
			<header>
				<time
					dateTime={entry.date}
					className="font-mono text-sm text-muted tabular-nums"
				>
					{entry.date}
				</time>
				<h1 className="text-2xl font-semibold tracking-tight mt-2">
					{entry.title}
				</h1>
			</header>

			<div
				className="diary-content"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: This is necessary to render the HTML content of the diary entry.
				dangerouslySetInnerHTML={{ __html: entry.html }}
			/>

			<p className="text-sm">
				<Link href="/diary" className="text-muted hover:text-foreground">
					← 日記一覧
				</Link>
			</p>
		</article>
	);
}
