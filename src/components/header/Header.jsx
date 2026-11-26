import { Anchor, Container, Flex, Group, Image } from "@mantine/core";
import Logo from "../../assets/Origem-02-cropped.png";
import { ContactModal } from "../modal/ContactModal";

const Header = () => {
	return (
		<div style={{ backgroundColor: "#1A1A1A" }}>
			<Container
				p={0}
				size={"responsive"}
			>
				<Flex
					justify={"space-between"}
					h={80}
					align={"center"}
				>
					<Image
						src={Logo}
						alt="logo"
						h={"35px"}
					/>

					<Group gap="xl">
						<Anchor
							href="#lms"
							c="white"
							fw={500}
							visibleFrom="sm"
						>
							LMS Development
						</Anchor>
						<Anchor
							href="#lms-portfolio"
							c="white"
							fw={500}
							visibleFrom="sm"
						>
							Portfolio
						</Anchor>
						<ContactModal>Let&lsquo;s Talk</ContactModal>
					</Group>
				</Flex>
			</Container>
		</div>
	);
};

export default Header;
