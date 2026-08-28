import type { ImageMetadata } from "astro";
import drinksWebp from "../assets/projects/Drinks.webp";
import mateUser from "../assets/ilz/mateUser.jpeg";
import mateAdmEdit from "../assets/ilz/mateAdmEdit.jpeg";
import expAdmEdit from "../assets/ilz/expAdmEdit.jpeg";
import expeAdm from "../assets/ilz/expeAdm.jpeg";
import servAdm from "../assets/ilz/servAdm.jpeg";
import mateAdm from "../assets/ilz/mateAdm.jpeg";

export interface ExperienceEntry {
	date: string;
	title: string;
	description: string;
	link?: string;
	slug?: string;
	category?: string;
	industry?: string;
	year?: string;
	deliverables?: string[];
	imagesDescription?: string[];
	linkImages?: ImageMetadata[];
}

export const EXPERIENCE: ExperienceEntry[] = [
	{
		date: "At present",
		title: "Microservices CFDI 4.0 Invoicing Platform",
		description:
			"Developed an electronic invoicing (CFDI) system for Telmedia S.A. de C.V. built in compliance with Mexico's SAT (Servicio de Administración Tributaria) CFDI 4.0 specification, covering invoice generation, stamping (timbrado), and validation through a certified PAC (Proveedor Autorizado de Certificación).",
		link: "#",
	},
	{
		date: "February - June 2022",
		title: "Company Website – Vue.js with Role-Based Content Management",
		description:
			"A multi-page web application built with Vue.js, Vue Router, Bootstrap, and Pinia, designed to showcase a company's services, identity, and contact information. The project addressed the client's need to independently update content across the site's different views without relying on a developer. To solve this, two user roles were implemented: an Admin role, allowing the client to log in and edit each section's content directly, and a User role for public visitors browsing the site.",
		slug: "company-website",
		category: "Company website",
		industry: "Corporate services",
		year: "2022",
		deliverables: [
			"Vue.js application",
			"Role-based CMS",
			"Admin content editing",
			"Public multi-page site",
		],
		imagesDescription: [
			'"Materials Sales" view — User role. Displays company services for visitors interested in learning more.',
			'"Materials Sales" view — Admin role, edit mode. Allows editing titles, subtitles, and card colors used to display information.',
			'"Materials Sales" view — Admin role.',
			'"Work Experience" view — Admin role.',
			'"Work Experience" view — Admin role, edit mode.',
			'"Services" view — Admin role.',
		],
		linkImages: [
			mateUser,
			mateAdmEdit,
			mateAdm,
			expeAdm,
			expAdmEdit,
			servAdm,
		],
		link: "/experience/company-website",
	},
];

export function getExperienceBySlug(slug: string) {
	return EXPERIENCE.find((item) => item.slug === slug);
}
