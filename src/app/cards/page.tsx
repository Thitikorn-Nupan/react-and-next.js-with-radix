import {Avatar, Box, Card, Flex, Text} from "@radix-ui/themes";

export default function Home() : JSX.Element {
    return (
        <div className={"container mx-auto mt-2"}>
            <Box maxWidth="240px">
                <Card>
                    <Flex gap="3" align="center">
                        <Avatar
                            size="3"
                            src="https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?&w=64&h=64&dpr=2&q=70&crop=focalpoint&fp-x=0.67&fp-y=0.5&fp-z=1.4&fit=crop"
                            radius="full"
                            fallback="T"
                        />
                        <Box>
                            <Text as="div" size="2" weight="bold">Teodros Girmay</Text>
                            <Text as="div" size="2" color="gray">Engineering</Text>
                        </Box>
                    </Flex>
                </Card>
            </Box>

            <Box maxWidth="350px" className={"mt-2"}>
                <Card asChild>
                    <a href="#">
                        <Text as="div" size="2" weight="bold">Quick start</Text>
                        <Text as="div" color="gray" size="2">Start building your next project in minutes</Text>
                    </a>
                </Card>
            </Box>

            <Box width="350px" className={"mt-2"}>
                <Card size="1">
                    <Flex gap="3" align="center">
                        <Avatar size="3" radius="full" fallback="T" color="indigo"/>
                        <Box>
                            <Text as="div" size="2" weight="bold">Teodros Girmay</Text>
                            <Text as="div" size="2" color="gray">Engineering</Text>
                        </Box>
                    </Flex>
                </Card>
            </Box>

            <Box width="400px" className={"mt-2"}>
                <Card size="2">
                    <Flex gap="4" align="center">
                        <Avatar size="4" radius="full" fallback="T" color="indigo"/>
                        <Box>
                            <Text as="div" size="2" weight="bold">Teodros Girmay</Text>
                            <Text as="div" size="2" color="gray">Engineering</Text>
                        </Box>
                    </Flex>
                </Card>
            </Box>

            <Box width="500px" className={"mt-2"}>
                <Card size="3">
                    <Flex gap="4" align="center">
                        <Avatar size="5" radius="full" fallback="T" color="indigo"/>
                        <Box>
                            <Text as="div" size="2" weight="bold">Teodros Girmay</Text>
                            <Text as="div" size="2" color="gray">Engineering</Text>
                        </Box>
                    </Flex>
                </Card>
            </Box>

            <Card variant="surface" className={"mt-2"}>
                <Text as="div" size="2" weight="bold">Quick start</Text>
                <Text as="div" color="gray" size="2">Start building your next project in minutes</Text>
            </Card>

            <Card variant="classic" className={"mt-2"}>
                <Text as="div" size="2" weight="bold">Quick start</Text>
                <Text as="div" color="gray" size="2">Start building your next project in minutes</Text>
            </Card>
        </div>
    )
}
