import exafLanding from "../../assets/lms/exaf-landing.jpg";
import exafLogin from "../../assets/lms/exaf-login.jpg";
import sanefLanding from "../../assets/lms/sanef-landing.jpg";
import smesabiCourses from "../../assets/lms/smesabi-courses.png";
import smesabiLogin from "../../assets/lms/smesabi-login.png";
import codelLanding from "../../assets/lms/codel-landing.png";
import codelCourse from "../../assets/lms/codel-course.png";
import nimcLanding from "../../assets/lms/nimc-landing.jpg";
import nimcLogin from "../../assets/lms/nimc-login.jpg";
import inaspOverview from "../../assets/lms/inasp-overview.png";
import inaspCourse from "../../assets/lms/inasp-course.png";
import kennediaHome from "../../assets/lms/kennedia-home.png";
import kennediaLogin from "../../assets/lms/kennedia-login.png";

export const LMS_SERVICES = [
	{
		title: "Setup and deployment",
		description: "Installing and configuring the learning platform.",
	},
	{
		title: "Design and customisation",
		description: "Branded login pages, landing pages and platform features.",
	},
	{
		title: "Hosting and maintenance",
		description: "Keeping the platform running and up to date.",
	},
	{
		title: "Training and support",
		description:
			"Preparing administrators and users, and resolving issues.",
	},
];

export const LMS_PROJECTS = [
	{
		category: "Agriculture",
		title: "Extension Africa Academy",
		description:
			"An e-learning academy building a network of reliable extension agents across Africa.",
		points: [
			"For students, graduates, agribusiness professionals and the food security community",
			"Agripreneurship training, professional certifications and self-study courses",
			"Blended learning across online platforms, mobile apps and physical training",
			"Community discussions, networking and mentorship",
		],
		link: "academy.extensionafrica.com",
		images: [
			{ src: exafLogin, caption: "Sign-in page" },
			{ src: exafLanding, caption: "Landing page" },
		],
	},
	{
		category: "Financial inclusion",
		title: "SANEF — SabiMONI",
		description:
			"A financial literacy platform that includes training for SANEF agents.",
		points: [
			"For SANEF agents and super agents, aspiring trainers and consumers",
			"Equips agents to serve clients and teach financial literacy locally",
			"Free, self-paced courses with an Android app",
			"Certificates after assessment, described on the platform as CBN-endorsed",
		],
		link: "sabimoni.org.ng",
		images: [{ src: sanefLanding, caption: "SANEF website home page" }],
	},
	{
		category: "Enterprise development",
		title: "SMEsabi",
		description:
			"Free financial literacy and entrepreneurship learning, initiated by FUT Minna and GIZ.",
		points: [
			"For Nigerian SMEs and people managing money or starting a business",
			"Financial Literacy (48 hours per level) and Entrepreneurship Fundamentals (128 hours)",
			"Certificates endorsed by FUT Minna and GIZ",
			"Pidgin and Hausa registration videos, WhatsApp help and coaching",
		],
		link: "smesabi.com",
		images: [
			{ src: smesabiCourses, caption: "Learner course overview" },
			{ src: smesabiLogin, caption: "Login page" },
		],
	},
	{
		category: "Higher education",
		title: "CODeL, FUT Minna",
		description:
			"The Moodle-based learning platform of the Centre for Open Distance and eLearning.",
		points: [
			"Structured modules with PDF notes, slide decks and on-page lessons",
			"Activity completion tracking within courses",
			"Account sign-in, password recovery and guest access to selected courses",
			"Available through the Moodle mobile app",
		],
		link: "codel.futminna.edu.ng/ulearn",
		images: [
			{ src: codelLanding, caption: "Landing and login page" },
			{ src: codelCourse, caption: "Course page" },
		],
	},
	{
		category: "Public sector",
		title: "NIMC learning platform",
		description:
			"A Moodle-based learning platform for the National Identity Management Commission.",
		points: [
			"Learners enter through NIMC single sign-on",
			"Registration, record updates and password recovery on the sign-in page",
			"Guest access to selected courses",
			"Moodle mobile app, cookie notice and data retention summary",
		],
		link: "lms-idlms.nimc.gov.ng",
		images: [
			{ src: nimcLanding, caption: "Landing page" },
			{ src: nimcLogin, caption: "Login page" },
		],
	},
	{
		category: "Research",
		title: "learn@inasp",
		description:
			"A Moodle platform building skills and confidence in the international research community.",
		points: [
			"Research writing, statistics, ethics and gender-responsive research",
			"Course catalogue, learning pathways and completion tracking",
			"Interfaces in English, Spanish, French, Portuguese and Vietnamese",
			"Linked to Rising Scholars mentoring and online community",
		],
		link: "learn.inasp.info",
		images: [
			{ src: inaspCourse, caption: "Course page" },
			{ src: inaspOverview, caption: "Course overview" },
		],
	},
	{
		category: "Professional development",
		title: "Kennedia LearnEdge",
		description:
			"Kennedia Consulting's platform for those advancing value creation for a better world.",
		points: [
			"Branded home page with a showcase of learning areas",
			"Featured area in not-for-profit and social impact",
			"Self-service account creation, sign-in and password recovery",
			"Custom login screen carrying the Kennedia identity",
		],
		link: "kennedialearnedge.com",
		images: [
			{ src: kennediaHome, caption: "Home page" },
			{ src: kennediaLogin, caption: "Login page" },
		],
	},
];
