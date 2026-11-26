import {
	Anchor,
	Badge,
	Container,
	Image,
	List,
	Modal,
	Paper,
	SimpleGrid,
	Stack,
	Text,
	Title,
} from "@mantine/core";
import { useState } from "react";
import classes from "./Lms.module.css";
import { LMS_PROJECTS } from "./lmsData";

const renderProjectCard = (project, onOpen) => {
	const [cover] = project.images;

	return (
		<Paper
			key={project.title}
			className={classes.projectCard}
			radius="md"
		>
			<button
				type="button"
				className={classes.thumbButton}
				onClick={onOpen}
				aria-label={`View screenshots of ${project.title}`}
			>
				<img
					src={cover.src}
					alt={`${project.title} — ${cover.caption}`}
					loading="lazy"
				/>
				<span className={classes.thumbCount}>
					{project.images.length === 1
						? "View screenshot"
						: `View ${project.images.length} screenshots`}
				</span>
			</button>

			<div className={classes.cardBody}>
				<Badge
					variant="light"
					radius="sm"
					w="fit-content"
				>
					{project.category}
				</Badge>
				<Title
					order={3}
					mt="sm"
					size="22px"
					className="headers"
					c="white"
				>
					{project.title}
				</Title>
				<Text
					size="sm"
					mt={6}
					lh={1.6}
				>
					{project.description}
				</Text>

				<List
					mt="md"
					mb="lg"
					size="sm"
					spacing={6}
					className={classes.points}
				>
					{project.points.map((point) => (
						<List.Item key={point}>{point}</List.Item>
					))}
				</List>

				<Anchor
					href={`https://${project.link}`}
					target="_blank"
					rel="noopener noreferrer"
					size="sm"
					className={classes.link}
				>
					{project.link} ↗
				</Anchor>
			</div>
		</Paper>
	);
};

const LmsPortfolio = () => {
	const [active, setActive] = useState(null);

	return (
		<div
			id="lms-portfolio"
			className={classes.portfolioWrapper}
		>
			<Container size={"responsive"}>
				<Text
					size="sm"
					fw={600}
					c="whitesmoke"
					className={classes.eyebrow}
				>
					OUR LMS PORTFOLIO
				</Text>
				<Container
					size={620}
					p={0}
					className="headers"
				>
					<Title
						className={classes.title}
						c="whitesmoke"
					>
						Learning platforms we have{" "}
						<span style={{ color: "#f7a73a" }}>designed and delivered</span>
					</Title>
				</Container>
				<Container
					size={560}
					p={0}
				>
					<Text
						size="sm"
						c="whitesmoke"
						className={classes.description}
					>
						Agriculture, financial inclusion, higher education, research,
						public service and professional development — here are some of
						the learning management systems we have worked on.
					</Text>
				</Container>

				<SimpleGrid
					mt={60}
					className={classes.projectGrid}
					cols={{ base: 1, sm: 2, lg: 3 }}
					spacing={{ base: "lg", md: 30 }}
					verticalSpacing={{ base: "lg", md: 30 }}
				>
					{LMS_PROJECTS.map((project) =>
						renderProjectCard(project, () => setActive(project))
					)}
				</SimpleGrid>
			</Container>

			<Modal
				opened={active !== null}
				onClose={() => setActive(null)}
				title={
					<Text
						fw={700}
						size="lg"
						className="headers"
					>
						{active?.title}
					</Text>
				}
				size="80rem"
				centered
			>
				<Stack gap="xl">
					{active?.images.map((image) => (
						<div key={image.caption}>
							<Image
								src={image.src}
								alt={`${active.title} — ${image.caption}`}
								className={classes.galleryImage}
							/>
							<Text
								size="sm"
								c="dimmed"
								mt={6}
							>
								{image.caption}
							</Text>
						</div>
					))}
				</Stack>
			</Modal>
		</div>
	);
};

export default LmsPortfolio;
