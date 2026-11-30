import Image from "next/image";
import Link from "next/link";

interface ErrorViewProps {
	imageSrc: string;
	altText: string;
	message?: string;
	title?: string;
}

export default function ErrorView({
	imageSrc,
	altText,
	message,
	title = "Error",
}: ErrorViewProps) {
	return (
		<div className="py-8 space-y-6">
			<h1 className="text-2xl font-semibold tracking-tight">{title}</h1>

			{message && <p className="text-muted">{message}</p>}

			<div className="w-48">
				<Image
					src={imageSrc}
					alt={altText}
					width={800}
					height={600}
					className="w-full h-auto object-contain rounded-md"
					priority
				/>
			</div>

			<p>
				<Link href="/">ホームに戻る</Link>
			</p>
		</div>
	);
}
