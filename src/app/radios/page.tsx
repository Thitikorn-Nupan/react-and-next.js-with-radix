"use client" // if you want to use events of button , have to use on client side
import {Box, Flex, Grid, Radio, RadioCards, RadioGroup, Text} from "@radix-ui/themes";
import {useState} from "react";

export default function Home() {
    const [radiosSelected1, setRadiosSelected1] = useState<string>();
    const [radioGroup1] = useState<{name : string, value : string,label : string}[]>([
        {name : "radioGroup",value:"radioGroup1",label : "Radio 1"},
        {name : "radioGroup",value:"radioGroup2",label : "Radio 2"},
        {name : "radioGroup",value:"radioGroup3",label : "Radio 3"},
        {name : "radioGroup",value:"radioGroup4",label : "Radio 4"},
        {name : "radioGroup",value:"",label : "None"},
    ]);
    const [radioGroup1Select, setRadioGroup1Select] = useState<string>();
    const [radioGroupComponent1Select, setRadioGroupComponent1Select] = useState<string>();
    const [radioCardSelect, setRadioCardSelect] = useState<string>();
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
                            <Radio  name="example" variant="soft" color="indigo" value={"indigo"} disabled/> {/* disabled is meant you can click*/}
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
            <Flex gap="5" align="center">
                <Text as="div" weight="bold">Radio Group 1 Select is &#34;{radioGroup1Select}&#34;</Text>
                <Grid columns="5" display="inline-grid" gap="2" className={"mt-2"}>
                    {radioGroup1.map((item, index) => (
                        <Flex key={index} asChild gap="2">
                            <Text as="label" size="2">
                                <Radio  name={item.name} variant="soft" color="indigo" value={item.value} onChange={(event) => setRadioGroup1Select(event.currentTarget.value)}/>
                                {item.label}
                            </Text>
                        </Flex>
                    ))}
                </Grid>
            </Flex>
            <Flex gap="5" align="center" className={"mt-2"}>
                <Text as="div" weight="bold">Radio Group Component 1 Select is &#34;{radioGroupComponent1Select}&#34;</Text>
                <RadioGroup.Root defaultValue="1" name="example"  variant="soft" color="crimson">
                    <RadioGroup.Item value="radioGroupComponent1" onClick={(event) => {
                        console.log(event.currentTarget.value)
                        setRadioGroupComponent1Select(event.currentTarget.value)
                    }}>Radio Group Component 1.1</RadioGroup.Item>
                    <RadioGroup.Item value="radioGroupComponent2" onClick={(event) => setRadioGroupComponent1Select(event.currentTarget.value)}>Radio Group Component 1.2</RadioGroup.Item>
                    <RadioGroup.Item value="radioGroupComponent3" onClick={(event) => setRadioGroupComponent1Select(event.currentTarget.value)}>Radio Group Component 1.3</RadioGroup.Item>
                </RadioGroup.Root>
            </Flex>
            {/* Recommend use onValueChange  instead onClick */}
            <Flex gap="5" align="center" className={"mt-2"}>
                <Text as="div" weight="bold">Radio Group Component Copy 1 Select is &#34;{radioGroupComponent1Select}&#34;</Text>
                <RadioGroup.Root defaultValue="1" name="example"  variant="soft" color="sky" onValueChange={(valueOfItem) => setRadioGroupComponent1Select(valueOfItem)}>
                    <RadioGroup.Item value="radioGroupComponent1">Radio Group Component 1.1 Copy</RadioGroup.Item>
                    <RadioGroup.Item value="radioGroupComponent2">Radio Group Component 1.2 Copy</RadioGroup.Item>
                    <RadioGroup.Item value="radioGroupComponent3" >Radio Group Component 1.3 Copy</RadioGroup.Item>
                </RadioGroup.Root>
            </Flex>
            {/* Recommend use onValueChange  instead onClick */}
            <Flex gap="5" align="center" className={"mt-2"}>
                <Text as="div" weight="bold">Radio Card Select is &#34;{radioCardSelect}&#34;</Text>
                <Box maxWidth="600px">
                    {/* Default value map RadioCards.Item value="8CORE-32GB" */}
                    <RadioCards.Root size="3" color="cyan" defaultValue="8CORE-32GB" columns={{ initial: "1", sm: "3" }} onValueChange={(valueOfItem) => setRadioCardSelect(valueOfItem)}>
                        <RadioCards.Item value="8CORE-32GB" >
                            <Flex direction="column" width="100%">
                                <Text weight="bold">8-core CPU</Text>
                                <Text>32 GB RAM</Text>
                            </Flex>
                        </RadioCards.Item>
                        <RadioCards.Item value="6CORE-24GB">
                            <Flex direction="column" width="100%">
                                <Text weight="bold">6-core CPU</Text>
                                <Text>24 GB RAM</Text>
                            </Flex>
                        </RadioCards.Item>
                        <RadioCards.Item value="4CORE-16GB">
                            <Flex direction="column" width="100%">
                                <Text weight="bold">4-core CPU</Text>
                                <Text>16 GB RAM</Text>
                            </Flex>
                        </RadioCards.Item>
                    </RadioCards.Root>
                </Box>
            </Flex>
        </div>
    )
}
