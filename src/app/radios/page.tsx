"use client" // if you want to use events of button , have to use on client side
import {Flex, Grid, Radio, Text} from "@radix-ui/themes";
import {useState} from "react";

export default function Home() {
    const [radiosSelected1, setRadiosSelected1] = useState<string>();
    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <Text as="div" weight="bold">Radio1 Select is &#34;{radiosSelected1}&#34;</Text>
                <Flex asChild gap="2">
                    <Text as="label" size="1">
                        <Radio name="example" value="default" size="1" onChange={(event) => {
                            console.log(event.currentTarget)
                            setRadiosSelected1(event.currentTarget.value)
                        }} defaultChecked/>
                        Default
                    </Text>
                </Flex>
                <Flex asChild gap="2">
                    <Text as="label" size="2">
                        <Radio name="example" value="comfortable" size="2" variant="soft" color="orange"
                               onChange={(event) => {
                                   setRadiosSelected1(event.currentTarget.value)
                               }}/>
                        Comfortable
                    </Text>
                </Flex>
                <Flex asChild gap="2">
                    <Text as="label" size="3">
                        <Radio name="example" value="compact" size="3" variant="soft" onChange={(event) => {
                            setRadiosSelected1(event.currentTarget.value)
                        }}/>
                        Compact
                    </Text>
                </Flex>
            </Flex>
            <Flex gap="5" align="center">
                <Grid columns="5" display="inline-grid" gap="2">
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="indigo" value={"indigo"}/>
                            Radio 1
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="cyan" value={"cyan"}/>
                            Radio 2
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="orange" value={"orange"}/>
                            Radio 3
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="crimson" value={"crimson"}/>
                            Radio 4
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="gray" value={"gray"}/>
                            Radio 5
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="indigo" highContrast value={"indigo"}/>
                            Radio 6
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="cyan" highContrast value={"cyan"}/>
                            Radio 7
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="orange" highContrast value={"orange"}/>
                            Radio 8
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="orange" highContrast value={"orange"}/>
                            Radio 9
                        </Text>
                    </Flex>
                    <Flex asChild gap="2">
                        <Text as="label" size="2">
                            <Radio  name="example" variant="soft" color="crimson" highContrast value={"crimson"}/>
                            Radio 10
                        </Text>
                    </Flex>
                </Grid>
            </Flex>
        </div>
    )
}
