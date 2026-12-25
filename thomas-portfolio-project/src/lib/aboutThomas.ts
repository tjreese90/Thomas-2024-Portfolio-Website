// Curated knowledge base about Thomas Reese.
// Used as a deterministic fallback when the AI Gateway is unavailable.
// Imported by both /api/chat (server) and Contact.tsx (client).

type Topic = { keywords: RegExp; answer: string };

export const TOPICS: Topic[] = [
	// Specific topics first — more specific keywords win
	{
		keywords: /\b(envoy|current job|current role|where (does|is) (he|thomas) work|day job)\b/i,
		answer:
			"At Envoy, Thomas built Codebase Intelligence, a code search system that lets engineers ask about roughly 300 internal repositories in plain English through Claude. He also led a cleanup that retired 884 feature flags across 58 repositories, and moves visitor-management pages from Ember to React 19.",
	},
	{
		keywords: /\b(codebase intelligence|rag|retrieval|mcp|model context protocol)\b/i,
		answer:
			"Codebase Intelligence is a code search system Thomas built at Envoy. It covers roughly 300 internal repositories and runs on AWS Bedrock and S3 Vectors, with a Python MCP server that gives Claude 11 tools. A language-model ranking step raised how often the right result comes first from 74% to 87.5% on a fixed test set.",
	},
	{
		keywords: /\b(traderdan|trading|prop firm|signal|backtest|opcalw|openclaw)\b/i,
		answer:
			"TraderDan is Thomas's side project: an automated trading platform with a FastAPI execution server, risk limits, AI agents for research and monitoring, a Next.js dashboard and more than 7,000 automated tests. A test gate checks strategies against random trades.",
	},
	{
		keywords: /\b(sprout|sprout social|prior job|previous job)\b/i,
		answer:
			"Before Envoy, Thomas spent ~2 years at Sprout Social (May 2022 – Apr 2024). He migrated the core front-end from Flow to TypeScript, maintained the Seeds shared React component library, built a bulk sentiment-reclassification UI (1,000 messages/batch), and launched a Query Builder backed by OpenAI GPT plus a faceted message-exploration tool that lifted listening-dashboard session engagement ~30%.",
	},
	{
		keywords: /\b(disney|espn|banner.?maker)\b/i,
		answer:
			"Thomas interned at The Walt Disney Company (May–Nov 2021). He built React pages for ABC News station sites and ESPN's Banner-Maker, a reusable tool that cut editorial banner-creation time by about 35%.",
	},
	{
		keywords: /\b(credit karma|qa notes|student loan|loan re.?financ)\b/i,
		answer:
			"Thomas interned at Credit Karma (Jan – Dec 2020), where he built internal loan-refinancing tools and consolidated the team's QA notes into a static knowledge site that streamlined onboarding for new engineers.",
	},
	{
		keywords: /\b(stack|tech|technolog|skills|languages|framework)\b/i,
		answer:
			"His strongest stack: TypeScript + React 19, Ruby on Rails, Ember.js, Python, and the AWS Bedrock + S3 Vectors + MCP ecosystem. Day-to-day he also uses Anthropic Claude SDK, OpenAI SDK, Pulumi/Terraform, Kubernetes, PostgreSQL, Redis, ChromaDB / pgvector / Pinecone, Cerbos, OpenTelemetry, Datadog, TanStack Query, Module Federation 2.0, Radix UI, Tailwind, Vitest, RSpec, Playwright, and Graphite for stacked PRs.",
	},
	{
		keywords: /\b(strongest|best at|specialty|favorite)\b/i,
		answer:
			"His sweet spot is building production AI systems end-to-end: vector-store infra, RAG retrieval pipelines, MCP servers, evaluation, and the React/TypeScript frontends that surface them. The combination of full-stack engineering plus AI infrastructure (not just calling an API) is what he optimizes for.",
	},
	{
		keywords: /\b(reach|contact|email|hire|how (do i|to)|get in touch|message)\b/i,
		answer:
			"Email is best: thomas18reese@gmail.com. You can also reach him on LinkedIn (linkedin.com/in/thomas-reese-541758142) or check his GitHub at github.com/tjreese90. The contact form on this page goes straight to his inbox.",
	},
	{
		keywords: /\b(education|school|college|degree|university|dominican|certif\w*)\b/i,
		answer:
			"Thomas earned a B.S. in Computer Science from Dominican University (Aug 2018 – May 2022). He is also a Claude Certified Architect – Foundations.",
	},
	{
		keywords: /\b(location|where (does|do) (he|thomas) live|based|oakland|bay area|california)\b/i,
		answer:
			"Thomas is based in Oakland, California (Bay Area). He works on Envoy's Visitor Management team — open to remote, hybrid, and on-site roles.",
	},
	{
		keywords: /\b(react|react 19|frontend|front.?end)\b/i,
		answer:
			"On the frontend Thomas works primarily in React 19 + TypeScript. At Envoy he has moved visitor profile, printer and document pages from Ember to React 19 using Module Federation 2.0. He's also fluent in TanStack Query, Radix UI, Tailwind, and the modern Vite/Next.js toolchain.",
	},
	{
		keywords: /\b(python|fastapi|backend|server)\b/i,
		answer:
			"On the backend Thomas works in Python (FastAPI for AI services), Ruby on Rails, and Node. The TraderDan trading platform runs on FastAPI with risk limits; the Envoy Codebase Intelligence MCP server is also Python.",
	},
	{
		keywords: /\b(ai|llm|claude|gpt|anthropic|openai)\b/i,
		answer:
			"Thomas works deeply with AI systems — Anthropic Claude SDK, OpenAI SDK, the Model Context Protocol, AWS Bedrock + S3 Vectors, vector stores (Pinecone / pgvector / ChromaDB), and LLM evaluation. His focus is production-grade AI infra, not just prompt engineering.",
	},
	{
		keywords: /\b(resume|cv|pdf)\b/i,
		answer:
			"His resume PDF is available right on this site — click the gold Resume button in the top navigation bar to view or download.",
	},
	{
		keywords: /\b(project|portfolio|github|side project)\b/i,
		answer:
			"Beyond his work at Envoy, his standout side project is TraderDan, an automated trading platform with AI research agents and more than 7,000 tests. He also has Blue Ridge Canine Academy (a full-stack scheduling/payments platform), an AI Form Builder (a Next.js app where Gemini drafts the form), and a UFC Fight Prediction Generator that is still in development. All four are featured on this site with links to GitHub or the live deployment.",
	},
	{
		keywords: /\b(open to work|hiring|opportunit|available|looking)\b/i,
		answer:
			"Yes — Thomas is open to new opportunities, especially senior+ roles where he can work on production AI systems, developer tooling, or AI-product UX. Reach out at thomas18reese@gmail.com.",
	},
	// Generic "who is Thomas / tell me about him" comes LAST so specific topics above win first
	{
		keywords: /\b(who|tell me about|introduce|about thomas|background)\b/i,
		answer:
			"Thomas Reese is a Full-Stack Software Engineer at Envoy (Visitor Management team), based in Oakland, California. He has 4+ years of experience and currently focuses on production AI systems and developer tooling — building things like Codebase Intelligence (AI search over roughly 300 repositories) and TraderDan (an automated trading platform).",
	},
];

export function answerAboutThomas(question: string): string {
	const q = (question || '').toLowerCase().trim();
	if (!q) {
		return "I'm here to help you learn about Thomas Reese. Try asking about Envoy, his stack, TraderDan, or how to reach him.";
	}
	const hit = TOPICS.find((t) => t.keywords.test(q));
	if (hit) return hit.answer;
	return "I don't have that specific detail in my context — shoot Thomas an email at thomas18reese@gmail.com and he'll get back to you.";
}
