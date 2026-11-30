import Image from "next/image";

type Skill = {
	name: string;
	icon: string;
};

type SkillCategory = {
	title: string;
	skills: Skill[];
};

const skillCategories: SkillCategory[] = [
	{
		title: "プログラミング言語",
		skills: [
			{ name: "PHP", icon: "/icons/php.svg" },
			{ name: "TypeScript", icon: "/icons/typescript.svg" },
			{ name: "JavaScript", icon: "/icons/javascript.svg" },
			{ name: "Python", icon: "/icons/python.svg" },
			{ name: "Java", icon: "/icons/java.svg" },
			{ name: "C#", icon: "/icons/csharp.svg" },
			{ name: "Go", icon: "/icons/go.svg" },
			{ name: "Dart", icon: "/icons/dart.svg" },
			{ name: "Bash", icon: "/icons/bash.svg" },
		],
	},
	{
		title: "バックエンド",
		skills: [
			{ name: "Laravel", icon: "/icons/laravel.svg" },
			{ name: "WordPress", icon: "/icons/wordpress.svg" },
			{ name: "Spring Boot", icon: "/icons/spring.svg" },
			{ name: "ASP.NET Core", icon: "/icons/dotnetcore.svg" },
			{ name: "Django", icon: "/icons/django.svg" },
			{ name: "Flask", icon: "/icons/flask.svg" },
			{ name: "FastAPI", icon: "/icons/fastapi.svg" },
			{ name: "Node.js", icon: "/icons/nodejs.svg" },
			{ name: "Express", icon: "/icons/express.svg" },
			{ name: "Prisma", icon: "/icons/prisma.svg" },
		],
	},
	{
		title: "フロントエンド",
		skills: [
			{ name: "React", icon: "/icons/react.svg" },
			{ name: "Next.js", icon: "/icons/nextjs.svg" },
			{ name: "Vue.js", icon: "/icons/vuejs.svg" },
			{ name: "Nuxt", icon: "/icons/nuxtjs.svg" },
			{ name: "jQuery", icon: "/icons/jquery.svg" },
			{ name: "Flutter", icon: "/icons/flutter.svg" },
			{ name: "Electron", icon: "/icons/electron.svg" },
			{ name: "HTML5", icon: "/icons/html5.svg" },
			{ name: "CSS3", icon: "/icons/css3.svg" },
			{ name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
			{ name: "Bootstrap", icon: "/icons/bootstrap.svg" },
			{ name: "Sass", icon: "/icons/sass.svg" },
			{ name: "Styled Comp", icon: "/icons/styledcomponents.svg" },
			{ name: "Vite", icon: "/icons/vitejs.svg" },
			{ name: "Webpack", icon: "/icons/webpack.svg" },
		],
	},
	{
		title: "データベース & インフラ",
		skills: [
			{ name: "MySQL", icon: "/icons/mysql.svg" },
			{ name: "PostgreSQL", icon: "/icons/postgresql.svg" },
			{ name: "Oracle DB", icon: "/icons/oracle.svg" },
			{ name: "SQLite", icon: "/icons/sqlite.svg" },
			{ name: "Redis", icon: "/icons/redis.svg" },
			{ name: "Firebase", icon: "/icons/firebase.svg" },
			{ name: "AWS", icon: "/icons/aws.svg" },
			{ name: "GCP", icon: "/icons/gcp.svg" },
			{ name: "Cloudflare", icon: "/icons/cloudflare.svg" },
			{ name: "Docker", icon: "/icons/docker.svg" },
			{ name: "Nginx", icon: "/icons/nginx.svg" },
			{ name: "Apache", icon: "/icons/apache.svg" },
			{ name: "Jenkins", icon: "/icons/jenkins.svg" },
		],
	},
	{
		title: "ツール & 環境",
		skills: [
			{ name: "Linux", icon: "/icons/linux.svg" },
			{ name: "macOS", icon: "/icons/apple.svg" },
			{ name: "Windows", icon: "/icons/windows.svg" },
			{ name: "Git", icon: "/icons/git.svg" },
			{ name: "Jira", icon: "/icons/jira.svg" },
			{ name: "Confluence", icon: "/icons/confluence.svg" },
			{ name: "Slack", icon: "/icons/slack.svg" },
			{ name: "Postman", icon: "/icons/postman.svg" },
			{ name: "Sentry", icon: "/icons/sentry.svg" },
			{ name: "VS Code", icon: "/icons/vscode.svg" },
			{ name: "Visual Studio", icon: "/icons/visualstudio.svg" },
		],
	},
];

const profile = [
	{ label: "職業", value: "フルスタックエンジニア" },
	{ label: "趣味", value: "プログラミング、読書、音楽" },
	{ label: "好きなもの", value: "平成のインターネット" },
];

export default function Home() {
	return (
		<div className="space-y-16">
			<section>
				<h1 className="text-3xl font-semibold tracking-tight mb-6">
					flathill404
				</h1>
				<dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-[0.9375rem]">
					{profile.map((item) => (
						<div key={item.label} className="contents">
							<dt className="text-muted">{item.label}</dt>
							<dd>{item.value}</dd>
						</div>
					))}
				</dl>
			</section>

			<section>
				<h2 className="text-sm font-medium text-muted mb-6">スキル</h2>

				<div className="space-y-8">
					{skillCategories.map((category) => (
						<div key={category.title}>
							<h3 className="text-[0.9375rem] font-semibold mb-3">
								{category.title}
							</h3>
							<ul className="flex flex-wrap gap-2">
								{category.skills.map((skill) => (
									<li
										key={skill.name}
										className="inline-flex items-center gap-1.5 text-xs border border-border rounded-full px-2.5 py-1"
									>
										<Image src={skill.icon} alt="" width={14} height={14} />
										{skill.name}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}
