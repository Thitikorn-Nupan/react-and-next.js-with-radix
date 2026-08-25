"use client" // if you want to use events of button , have to use on client side
import {Box, Checkbox, CheckboxCards, CheckboxGroup, Flex ,Text} from "@radix-ui/themes";
import {useState} from "react";

export default function Home(): JSX.Element {
    const [state, setState] = useState<boolean>(false);

    const handleCheckbox1OnClick = () => {
        console.log('Checkbox 1 OnClick');
    }
    const handleCheckbox2OnClick = (event : any) : void => {
        console.log('Checkbox 2 onCheckedChange' ,event);
        setState(event);
    }
    const handleCheckboxGroup1OnValueChange = (values: string[]) : void => {
        console.log('Checkbox Group 1 OnClick and checkbox values ', values); // ['3', '1'] , ...
    }

    return (
        <div className={"container mx-auto mt-2"}>
            <Flex align="center" gap="5">
                <Checkbox onClick={handleCheckbox1OnClick} />  Checkbox 1
                {/* To add a change listener to a Radix UI Checkbox in Next.js, you should use the onCheckedChange prop instead of the native onChange */}
                <Checkbox size="1" variant="surface" onCheckedChange={handleCheckbox2OnClick}  defaultChecked />  Checkbox 2 state as {state ? "checked" : "unchecked"}
                <Checkbox size="2" variant="classic" defaultChecked />  Checkbox 3
                <Checkbox size="3" variant="soft" defaultChecked /> Checkbox 4
            </Flex>
            <Flex align="center" gap="5">
                <Checkbox color="indigo" defaultChecked /> Checkbox 5
                <Checkbox color="cyan" defaultChecked /> Checkbox 6
                <Checkbox color="orange" defaultChecked /> Checkbox 7
                <Checkbox color="crimson" defaultChecked /> Checkbox 8
            </Flex>
            <Flex align="center" gap="5">
                <Checkbox color="indigo" defaultChecked highContrast /> Checkbox 9
                <Checkbox color="cyan" defaultChecked highContrast /> Checkbox 10
                <Checkbox color="orange" defaultChecked highContrast /> Checkbox 11
                <Checkbox color="crimson" defaultChecked highContrast /> Checkbox 12
                <Checkbox color="gray" defaultChecked highContrast /> Checkbox 13
            </Flex>
            <Flex align="center" gap="5">
                <Box maxWidth="300px">
                    <Text as="label" size="3">
                        <Flex as="span" gap="2">
                            <Checkbox defaultChecked="indeterminate" /> Checkbox 14 I understand that these documents are
                            confidential and cannot be shared with a third party.
                        </Flex>
                    </Text>
                </Box>
            </Flex>
            {/* To add an "on change" listener to a Radix Checkbox Group, you use the onValueChange prop on the <CheckboxGroup.Root> component. This prop provides an array of the currently selected values whenever a checkbox in the group is toggled. */}
            <CheckboxGroup.Root defaultValue={["1"]} name="example" onValueChange={handleCheckboxGroup1OnValueChange}>
                <CheckboxGroup.Item value="1">Checkbox 1 Group 1 </CheckboxGroup.Item>
                <CheckboxGroup.Item value="2">Checkbox 2 Group 1 </CheckboxGroup.Item>
                <CheckboxGroup.Item value="3">Checkbox 3 Group 1 </CheckboxGroup.Item>
            </CheckboxGroup.Root>
            <CheckboxGroup.Root defaultValue={["1","2"]} size={"2"} variant="soft" >
                <CheckboxGroup.Item  value="1">Checkbox 1 Group 2 </CheckboxGroup.Item>
                <CheckboxGroup.Item value="2">Checkbox 2 Group 2 </CheckboxGroup.Item>
                <CheckboxGroup.Item value="3">Checkbox 3 Group 2 </CheckboxGroup.Item>
            </CheckboxGroup.Root>
            <CheckboxGroup.Root color="orange" defaultValue={["1","2"]} size={"3"} >
                <CheckboxGroup.Item  value="1">Checkbox 1 Group 3 </CheckboxGroup.Item>
                <CheckboxGroup.Item value="2">Checkbox 2 Group 3 </CheckboxGroup.Item>
                <CheckboxGroup.Item value="3">Checkbox 3 Group 3 </CheckboxGroup.Item>
            </CheckboxGroup.Root>
            <Flex align="center" gap="5" className={"mt-2"}>
                <CheckboxCards.Root defaultValue={["1"]} size="1" onValueChange={(values : string[]) => console.log(values)}> {/* ['1', '2', '3'] */}
                    <CheckboxCards.Item value="1">Checkbox Card 1 Group 4</CheckboxCards.Item>
                    <CheckboxCards.Item value="2">Checkbox Card 2 Group 4</CheckboxCards.Item>
                    <CheckboxCards.Item value="3">Checkbox Card 3 Group 4</CheckboxCards.Item>
                </CheckboxCards.Root>
                <CheckboxCards.Root defaultValue={["1"]} size="2" color="cyan">
                    <CheckboxCards.Item value="1">Checkbox Card 1 Group 5</CheckboxCards.Item>
                </CheckboxCards.Root>
                <CheckboxCards.Root defaultValue={["1"]} size="3" color="crimson">
                    <CheckboxCards.Item value="1">Checkbox Card 1 Group 6</CheckboxCards.Item>
                </CheckboxCards.Root>
            </Flex>

        </div>
    )
}
