"use client"
import {Avatar, Box, Flex, Heading, HoverCard, Strong, Text,Card} from "@radix-ui/themes";
import Link from "next/link";
import {Button} from "@radix-ui/themes";
import {useState} from "react";

export default function Home() : JSX.Element {
    const [size, setSize] = useState<number>(1);
    const convertNumberToFormat = (value: number) : "1"| "2"| "3"| "4" | undefined  => {
        switch (value) {
            case 1:
               return  "1"
            case 2:
                return "2"
            case 3:
                return "3"
            case 4:
                return "4"
            default:
                break;
        }
    }
    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <Button size={convertNumberToFormat(size)} color="indigo" variant="soft">Botton Size {size}</Button>
                <HoverCard.Root>
                    <HoverCard.Trigger>
                        <Link href="#" onClick={() => setSize(1)}>Set Size 1</Link>
                    </HoverCard.Trigger>
                    {/* after hover on HoverCard.Trigger then show HoverCard.Content */}
                    <HoverCard.Content size="1" maxWidth="240px">
                        <Text as="div" size="1" trim="both">
                            <Strong>Typography</Strong> is the art and technique of arranging type
                            to make written language legible, readable and appealing when displayed.
                        </Text>
                    </HoverCard.Content>
                </HoverCard.Root>
                <HoverCard.Root>
                    <HoverCard.Trigger>
                        <Link href="#" onClick={() => setSize(2)}>Set Size 2</Link>
                    </HoverCard.Trigger>
                    <HoverCard.Content size="2" maxWidth="280px">
                        <Text as="div" size="2" trim="both">
                            <Strong>Typography</Strong> is the art and technique of arranging type
                            to make written language legible, readable and appealing when displayed.
                        </Text>
                    </HoverCard.Content>
                </HoverCard.Root>
                <HoverCard.Root>
                    <HoverCard.Trigger>
                        <Link href="#" onClick={() => setSize(3)}>Set Size 3</Link>
                    </HoverCard.Trigger>
                    <HoverCard.Content size="3" maxWidth="320px">
                        <Text as="div" size="3" trim="both">
                            <Strong>Typography</Strong> is the art and technique of arranging type
                            to make written language legible, readable and appealing when displayed.
                        </Text>
                    </HoverCard.Content>
                </HoverCard.Root>
            </Flex>
            <Flex gap="5" align="center">
                <Text>
                    Follow {" "}
                    <HoverCard.Root>
                        <HoverCard.Trigger>
                            <Link href="https://twitter.com/radix_ui" target="_blank" >
                                @radix_ui
                            </Link>
                        </HoverCard.Trigger>
                        {/* after hover on HoverCard.Trigger then show HoverCard.Content */}
                        <HoverCard.Content maxWidth="300px">
                            <Flex gap="4">
                                <Avatar size="3" fallback="R" radius="full" src="https://pbs.twimg.com/profile_images/1337055608613253126/r_eiMp2H_400x400.png"/>
                                <Box>
                                    <Heading size="3" as="h3">Radix</Heading>
                                    <Text as="div" size="2" color="gray" mb="2" >@radix_ui</Text>
                                    <Text as="div" size="2">
                                        React components, icons, and colors for building high-quality,
                                        accessible UI.
                                    </Text>
                                </Box>
                            </Flex>
                        </HoverCard.Content>
                    </HoverCard.Root>
                    {" "} For updates.
                </Text>
            </Flex>
            <Flex gap="5" align="center">
                <Box width="350px" className={"mt-2"}>
                    <Card size={convertNumberToFormat(size)}>
                        <Flex gap="3" align="center">
                            <Avatar size="3" radius="full" fallback="T" color="indigo"/>
                            <Box>
                                <Text as="div" size="2" weight="bold">Teodros Girmay</Text>
                                <Text as="div" size="2" color="gray">Engineering</Text>
                            </Box>
                        </Flex>
                    </Card>
                </Box>
                <HoverCard.Root>
                    <HoverCard.Trigger>
                        <Link href="#" onClick={() => setSize(1)}>Set Size 1</Link>
                    </HoverCard.Trigger>
                    {/* after hover on HoverCard.Trigger then show HoverCard.Content */}
                    <HoverCard.Content size="1" maxWidth="240px">
                        <Text as="div" size="1" trim="both">
                            <Strong>Typography</Strong> is the art and technique of arranging type
                            to make written language legible, readable and appealing when displayed.
                        </Text>
                    </HoverCard.Content>
                </HoverCard.Root>
                <HoverCard.Root>
                    <HoverCard.Trigger>
                        <Link href="#" onClick={() => setSize(2)}>Set Size 2</Link>
                    </HoverCard.Trigger>
                    <HoverCard.Content size="2" maxWidth="280px">
                        <Text as="div" size="2" trim="both">
                            <Strong>Typography</Strong> is the art and technique of arranging type
                            to make written language legible, readable and appealing when displayed.
                        </Text>
                    </HoverCard.Content>
                </HoverCard.Root>
                <HoverCard.Root>
                    <HoverCard.Trigger>
                        <Link href="#" onClick={() => setSize(3)}>Set Size 3</Link>
                    </HoverCard.Trigger>
                    <HoverCard.Content size="3" maxWidth="320px">
                        <Text as="div" size="3" trim="both">
                            <Strong>Typography</Strong> is the art and technique of arranging type
                            to make written language legible, readable and appealing when displayed.
                        </Text>
                    </HoverCard.Content>
                </HoverCard.Root>
            </Flex>
        </div>
    )
}
