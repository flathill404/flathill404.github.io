import type { Metadata } from "next";
import Link from "next/link";
import { getAllDiaryEntries } from "@/lib/diary";

export const metadata: Metadata = {
	title: "日記 | flathill404のホームページ",
	description: "flathill404の日記です。",
};

export default function DiaryPage() {
	const entries = getAllDiaryEntries();

	const grouped = entries.reduce<Record<string, typeof entries>>(
		(acc, entry) => {
			const [year, month] = entry.date.split("-");
			const key = `${year}年${month}月`;
			if (!acc[key]) acc[key] = [];
			acc[key].push(entry);
			return acc;
		},
		{},
	);

	return (
		<div className="space-y-10">
			<header>
				<h1 className="text-2xl font-semibold tracking-tight">日記</h1>
				<p className="text-muted mt-2">日々の記録です。</p>
			</header>

			{Object.keys(grouped).length === 0 ? (
				<p className="text-muted">まだ日記がありません。</p>
			) : (
				Object.entries(grouped).map(([monthLabel, monthEntries]) => (
					<section key={monthLabel}>
						<h2 className="text-sm font-medium text-muted mb-3">
							{monthLabel}
						</h2>
						<ul className="divide-y divide-border border-y border-border">
							{monthEntries.map((entry) => (
								<li key={entry.slug}>
									<Link
										href={`/diary/${entry.slug}`}
										className="flex gap-6 py-3 no-underline group"
									>
										<time
											dateTime={entry.date}
											className="font-mono text-sm text-muted tabular-nums shrink-0 pt-0.5"
										>
											{entry.date}
										</time>
										<span className="group-hover:text-accent">
											{entry.title}
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				))
			)}
		</div>
	);
}
