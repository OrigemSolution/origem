import { Container, Paper, SimpleGrid, Text, Title } from "@mantine/core";
import classes from "./Lms.module.css";
import { LMS_SERVICES } from "./lmsData";

const LmsServices = () => {
	return (
		<Container
			id="lms"
			className={classes.servicesWrapper}
		>
			<Container
				size={560}
				p={0}
			>
				<Text
					size="sm"
					fw={600}
					className={classes.eyebrow}
				>
					LMS DEVELOPMENT
				</Text>
			</Container>
			<Container
				size={620}
				p={0}
				className="headers"
			>
				<Title className={classes.title}>
					We build{" "}
					<span style={{ color: "#f7a73a" }}>Learning Management Systems</span>{" "}
					for education, public service, development and business
				</Title>
			</Container>
			<Container
				size={560}
				p={0}
			>
				<Text
					size="sm"
					className={classes.description}
				>
					From universities and government agencies to NGOs and
					enterprises, we launch, redesign and support e-learning platforms
					that learners enjoy and administrators can run with confidence.
				</Text>
			</Container>

			<SimpleGrid
				mt={60}
				cols={{ base: 1, sm: 2, md: 4 }}
				spacing={{ base: "lg", md: 24 }}
			>
				{LMS_SERVICES.map((service, index) => (
					<Paper
						key={service.title}
						className={classes.serviceCard}
						p="lg"
						radius="sm"
					>
						<Text
							className={`headers ${classes.serviceNumber}`}
							fw={700}
						>
							0{index + 1}
						</Text>
						<Text
							mt="md"
							mb={7}
							fw={700}
							className="headers"
						>
							{service.title}
						</Text>
						<Text
							size="sm"
							lh={1.6}
						>
							{service.description}
						</Text>
					</Paper>
				))}
			</SimpleGrid>
		</Container>
	);
};

export default LmsServices;
