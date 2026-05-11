"use client" // if you want to use events of button , have to use on client side
import {Box, Flex, Table, Tabs, Text} from "@radix-ui/themes";
import {useState} from "react";

export default function Home() {
    const [mockDatas] = useState<{ id: number, fullname: string, email: string, group: string }[]>([{
        id: 1,
        fullname: 'Danilo Sousa',
        email: 'danilo@example.com',
        group: 'Developer'
    }, {id: 2, fullname: 'Zahra Ambessa', email: 'zahra@example.com', group: 'Admin'}, {
        id: 3,
        fullname: 'Jasper Eriksson',
        email: 'jasper@example.com',
        group: 'Developer'
    }])

    function CustomTableComponent({datas, size}: {
        datas: { id: number, fullname: string, email: string, group: string }[],
        size: "1" | "2" | "3"
    }) {
        return (
            <Table.Root size={size} variant="surface">
                <Table.Header>
                    <Table.Row>
                        {["Full name", "Email"].map((item, index) => (
                            <Table.ColumnHeaderCell key={index}>{item}</Table.ColumnHeaderCell>
                        ))}
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {datas.map((item, index) => (
                        <Table.Row key={index}>
                            <Table.RowHeaderCell>{item.fullname}</Table.RowHeaderCell>
                            <Table.Cell>{item.email}</Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Root>
        )
    }

    return (
        <div className={"container mx-auto mt-2"}>
            <Flex direction="column" gap="5" justify="center" className={'mt-4'}>
                <Tabs.Root defaultValue="account">
                    <Tabs.List size="1">
                        <Tabs.Trigger value="account">Account</Tabs.Trigger>
                        <Tabs.Trigger value="documents">Documents</Tabs.Trigger>
                        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
                    </Tabs.List>
                    <Box pt="3">
                        <Tabs.Content value="account">
                            <Text size="2">Make changes to your account.</Text>
                        </Tabs.Content>
                        <Tabs.Content value="documents">
                            <Text size="2">Access and update your documents.</Text>
                        </Tabs.Content>
                        <Tabs.Content value="settings">
                            <Text size="2">Edit your profile or update contact information.</Text>
                        </Tabs.Content>
                    </Box>
                </Tabs.Root>
                <Tabs.Root defaultValue="account">
                    <Tabs.List size="2">
                        <Tabs.Trigger value="account">Account</Tabs.Trigger>
                        <Tabs.Trigger value="documents">Documents</Tabs.Trigger>
                        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
                    </Tabs.List>
                    <Box pt="3">
                        <Tabs.Content value="account">
                            <Text size="2">Make changes to your account.</Text>
                        </Tabs.Content>
                        <Tabs.Content value="documents">
                            <Text size="2">Access and update your documents.</Text>
                        </Tabs.Content>
                        <Tabs.Content value="settings">
                            <Text size="2">Edit your profile or update contact information.</Text>
                        </Tabs.Content>
                    </Box>
                </Tabs.Root>
            </Flex>
            <Flex direction="column" gap="5" justify="center" className={'mt-4'}>
                <Tabs.Root defaultValue="account">
                    <Tabs.List color="crimson">
                        <Tabs.Trigger value="account">Account</Tabs.Trigger>
                        <Tabs.Trigger value="documents">Documents</Tabs.Trigger>
                        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
                    </Tabs.List>
                    <Box pt="3">
                        <Tabs.Content value="account">
                            <Text size="2">Make changes to your account.</Text>
                        </Tabs.Content>
                        <Tabs.Content value="documents">
                            <Text size="2">Access and update your documents.</Text>
                        </Tabs.Content>
                        <Tabs.Content value="settings">
                            <Text size="2">Edit your profile or update contact information.</Text>
                        </Tabs.Content>
                    </Box>
                </Tabs.Root>
            </Flex>
            <Flex direction="column" gap="5" justify="center" className={'mt-4'}>
                <Tabs.Root defaultValue="tb1"> {/* defaultValue="tb1" map Tabs.Content value="tb1" */}
                    <Tabs.List color="cyan" highContrast>
                        <Tabs.Trigger value="tb1">Table Size 1</Tabs.Trigger>
                        <Tabs.Trigger value="tb2">Table Size 2</Tabs.Trigger>
                        <Tabs.Trigger value="tb3">Table Size 3</Tabs.Trigger>
                    </Tabs.List>
                    <Box pt="3">
                        <Tabs.Content value="tb1">
                            <CustomTableComponent datas={mockDatas} size={"1"}/>
                        </Tabs.Content>
                        <Tabs.Content value="tb2">
                            <CustomTableComponent datas={mockDatas} size={"2"}/>
                        </Tabs.Content>
                        <Tabs.Content value="tb3">
                            <CustomTableComponent datas={mockDatas} size={"3"}/>
                        </Tabs.Content>
                    </Box>
                </Tabs.Root>
            </Flex>
        </div>
    )
}
