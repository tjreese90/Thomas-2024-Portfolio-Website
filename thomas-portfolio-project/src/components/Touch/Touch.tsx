import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
	VerticalTimeline,
	VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import './touch.scss';

const workExperience = [
	{
		company: 'Envoy',
		role: 'Full-Stack Software Engineer, Visitor Management',
		duration: 'Nov 2024 - Present',
		icon: 'fas fa-rocket',
		techStack:
			'Rails, Ember.js, React 19, TypeScript, Python, AWS Bedrock, Model Context Protocol, Playwright',
		description:
			"At Envoy I'm a full-stack engineer on the Visitor Management product, working in Python for AI infrastructure, TypeScript and React 19 on the front-end, and Ruby on Rails on the back-end. I built Codebase Intelligence, a code search system that lets engineers ask about roughly 300 internal repositories in plain English through Claude. Adding a language-model ranking step raised how often the right result comes first from 74% to 87.5% on our test set. I also led a cleanup that retired 884 feature flags across 58 repositories, and I move product pages from Ember to React 19 alongside feature work and customer fixes.",
	},
	{
		company: 'Sprout Social',
		role: 'Front-End Engineer',
		duration: 'May 2022 - Apr 2024',
		icon: 'fas fa-code',
		techStack:
			'JavaScript, TypeScript, React, Redux, React Context, Axios, SCSS',
		description:
			"Two years on the social-listening team at Sprout. My focus was the analyst-facing dashboard — I owned the Flow → TypeScript migration for the core front-end and maintained the Seeds shared React component library that the whole engineering org consumes. I shipped two of the features analysts use daily: a bulk sentiment-reclassification UI that handles 1,000 messages at a time, and a faceted message-exploration tool that became central to listening workflows. I also built an early GPT-powered query builder back when LLM-assisted UX was just starting to be productized.",
	},
	{
		company: 'The Walt Disney Company',
		role: 'Software Engineering Intern',
		duration: 'May 2021 - Nov 2021',
		icon: 'fas fa-graduation-cap',
		techStack: 'React, Redux, CSS, JavaScript',
		description:
			"Summer-into-fall internship embedded with ABC News and ESPN front-end teams. I shipped React and responsive-CSS fixes across multiple ABC News station sites and built ESPN's Banner-Maker — a reusable React + Redux tool that integrated team and player APIs to cut editorial banner-creation time substantially.",
	},
	{
		company: 'Credit Karma',
		role: 'Full-Stack Web Developer Intern',
		duration: 'Jan 2020 - Dec 2020',
		icon: 'fas fa-briefcase',
		techStack: 'React, Node.js, Ruby, Python, AWS',
		description:
			"A full year at Credit Karma, split across two teams. I started on infrastructure — writing unit + regression test suites in Ruby and Jenkins and learning Kubernetes-based service deployment under platform engineers. Then I moved to product, shipping React components for the student-loan refinancing flow and consolidating the team's tribal QA notes into a single static knowledge site that became the canonical reference for new engineers joining the team.",
	},
];

const personalProjects = [
	{
		name: 'TraderDan — Automated Trading System',
		description:
			"An automated trading platform built around TradeLocker, with a FastAPI execution server and risk limits, a team of AI agents for research and monitoring, an evaluation harness, a Next.js dashboard and more than 7,000 automated tests. A test gate checks strategies against random trades.",
		link: 'https://github.com/tjreese90',
	},
	{
		name: 'Workout Tracker — React Native',
		description:
			'A React Native fitness tracker with user authentication, activity logging, and data visualization. Designed for quick daily check-ins and trend review.',
		link: 'https://github.com/tjreese90/Workout-Tracker-Native-App',
	},
];

const goals = [
	'Ship production AI systems with clear cost, latency, and quality budgets.',
	'Contribute to open-source MCP servers and developer tooling.',
	'Keep learning across the stack — from infra to model evaluation.',
];

const Touch = () => {
	return (
		<section className='my-journey' id='experience' aria-labelledby='experience-heading'>
			<span className='sectiontag' aria-hidden='true' />
			<div className='my-journey__content'>
				<h2 id='experience-heading' className='my-journey__headingPrimary'>
					<span className='my-journey__sectionNumber'>02.</span> Experience
				</h2>
				<VerticalTimeline animate={true} layout='1-column-left' lineColor='rgba(255, 215, 0, 0.2)'>
					{workExperience.map((job) => (
						<VerticalTimelineElement
							key={job.company}
							date={job.duration}
							iconStyle={{ background: 'var(--secondary)', color: 'var(--primary)' }}
							icon={<i className={job.icon} aria-hidden='true'></i>}
						>
							<article className='vertical-timeline-element-content'>
								<h3 className='vertical-timeline-element-title'>
									{job.company}
								</h3>
								<p className='vertical-timeline-element-subtitle'>{job.role}</p>
								<p className='vertical-timeline-element-stack'>
									<span className='vertical-timeline-element-stackLabel'>
										Stack:
									</span>{' '}
									{job.techStack}
								</p>
								<p className='vertical-timeline-element-description'>
									{job.description}
								</p>
							</article>
						</VerticalTimelineElement>
					))}
				</VerticalTimeline>
				<div className='banner'>
					<h3 className='goals-banner'>Goals & Aspirations</h3>
					<ul>
						{goals.map((goal) => (
							<li key={goal}>{goal}</li>
						))}
					</ul>
				</div>
				<h3 className='my-journey__subheading'>Personal Projects</h3>
				<div className='my-journey__projects'>
					{personalProjects.map((project, index) => (
						<motion.div
							key={project.name}
							className='my-journey__projects-item'
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: index * 0.2 }}
						>
							<h4>
								<a
									href={project.link}
									target='_blank'
									rel='noopener noreferrer'
								>
									{project.name}
								</a>
							</h4>
							<p>{project.description}</p>
						</motion.div>
					))}
				</div>
				<p className='my-journey__contact'>
					I'm open to roles, contract work, or interesting collaborations.
					The inbox is always open — drop a note via the form.
				</p>
				<Link to='/contact' className='intro__button'>
					Get In Touch
				</Link>
			</div>
			<span className='sectiontag sectiontag--close' aria-hidden='true' />
		</section>
	);
};

export default Touch;
