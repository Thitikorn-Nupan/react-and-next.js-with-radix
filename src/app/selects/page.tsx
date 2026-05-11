"use client" // if you want to use events of button , have to use on client side
import {Flex, Select, Text} from "@radix-ui/themes";
import {useState} from "react";

export default function Home() {
    const [selectGroup1, setSelectGroup1] = useState<string>("apple");
    const [selectGroup2, setSelectGroup2] = useState<string>();
    const [demoSelect2] = useState<{
        label: string,
        selectItems: { value: string, label: string }[],
        isSeparator: boolean
    }[]>([
        {
            label: 'Select Group 2.1 Header', isSeparator: true, selectItems: [
                {label: 'Select Group 2.1.1', value: '2.1.1'},
                {label: 'Select Group 2.1.2', value: '2.1.2'},
                {label: 'Select Group 2.1.3', value: '2.1.3'},
            ]
        },
        {
            label: 'Select Group 2.2 Header', isSeparator: true, selectItems: [
                {label: 'Select Group 2.2.1', value: '2.2.1'},
                {label: 'Select Group 2.2.2', value: '2.2.2'},
                {label: 'Select Group 2.2.3', value: '2.2.3'},
            ]
        },
        {
            label: 'Select Group 2.3 Header', isSeparator: true, selectItems: [
                {label: 'Select Group 2.3.1', value: '2.3.1'},
                {label: 'Select Group 2.3.2', value: '2.3.2'},
                {label: 'Select Group 2.3.3', value: '2.3.3'},
            ]
        },
    ]);
    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <Text as="div" weight="bold">Select Group 1 is &#34;{selectGroup1}&#34;</Text>
                <Select.Root defaultValue="apple"
                             onValueChange={(valueOfSelectItem) => setSelectGroup1(valueOfSelectItem)}>
                    <Select.Trigger/>
                    <Select.Content>
                        <Select.Group>
                            <Select.Label>Fruits</Select.Label>
                            <Select.Item value="orange">Orange</Select.Item>
                            <Select.Item value="apple">Apple</Select.Item>
                            <Select.Item value="grape" disabled>Grape</Select.Item>
                        </Select.Group>
                        <Select.Separator/>
                        <Select.Group>
                            <Select.Label>Vegetables</Select.Label>
                            <Select.Item value="carrot">Carrot</Select.Item>
                            <Select.Item value="potato">Potato</Select.Item>
                        </Select.Group>
                    </Select.Content>
                </Select.Root>
            </Flex>
            <Flex gap="5" align="center" className={"mt-2"}>
                <Flex gap="3" align="center">
                    <Select.Root defaultValue="apple">
                        <Select.Trigger variant="surface" />
                        <Select.Content>
                            <Select.Item value="apple">Apple</Select.Item>
                            <Select.Item value="orange">Orange</Select.Item>
                        </Select.Content>
                    </Select.Root>

                    <Select.Root defaultValue="apple">
                        <Select.Trigger variant="classic" />
                        <Select.Content>
                            <Select.Item value="apple">Apple</Select.Item>
                            <Select.Item value="orange">Orange</Select.Item>
                        </Select.Content>
                    </Select.Root>

                    <Select.Root defaultValue="apple">
                        <Select.Trigger variant="soft" />
                        <Select.Content>
                            <Select.Item value="apple">Apple</Select.Item>
                            <Select.Item value="orange">Orange</Select.Item>
                        </Select.Content>
                    </Select.Root>
                </Flex>
            </Flex>
            <Flex gap="5" align="center" className={"mt-2"}>
                <Text as="div" weight="bold">Select Group 2 is &#34;{selectGroup2}&#34;</Text>
                {/* Default value map Select.Item value="2.3.3" but it shows by label */}
                <Select.Root defaultValue="2.3.3" size="2"  onValueChange={(valueOfSelectItem) => setSelectGroup2(valueOfSelectItem)} >
                    <Select.Trigger color="crimson" variant="soft" /> {/*Set position="popper" prop to position the select menu below the trigger. */}
                    <Select.Content color="crimson" position="popper">
                        {
                            demoSelect2.map((item, index) => (
                                <Select.Group key={index} >
                                    <Select.Label>{item.label}</Select.Label>
                                    {item.selectItems.map((innerItem, index) => (<Select.Item key={index} value={innerItem.value}>{innerItem.label}</Select.Item>))}
                                    {item.isSeparator && <Select.Separator/>}
                                </Select.Group>
                            ))
                        }
                    </Select.Content>
                </Select.Root>
            </Flex>
        </div>
    )
}
