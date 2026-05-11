"use client" // if you want to use events of button , have to use on client side
import {Flex, Table} from "@radix-ui/themes";

export default function Home() {
    function CustomTableComponent({datas , size   } : {datas : {id : number,fullname : string,email:string,group : string}[] , size : "1" | "2" | "3"}) {
        return (
            <Table.Root size={size} variant="surface" >
                <Table.Header>
                    <Table.Row>
                        {["Full name", "Email"].map((item,index) => (
                            <Table.ColumnHeaderCell key={index}>{item}</Table.ColumnHeaderCell>
                        ))}
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {datas.map((item,index) => (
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
            <Flex gap="5"  justify="center" className={'mt-4'}>
                <Table.Root >
                    <Table.Header>
                        <Table.Row align="center">
                            <Table.ColumnHeaderCell>Full name</Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>Email</Table.ColumnHeaderCell>
                            <Table.ColumnHeaderCell>Group</Table.ColumnHeaderCell>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        <Table.Row align="center">
                            <Table.RowHeaderCell>Danilo Sousa</Table.RowHeaderCell>
                            <Table.Cell>danilo@example.com</Table.Cell>
                            <Table.Cell>Developer</Table.Cell>
                        </Table.Row>
                        <Table.Row>
                            <Table.RowHeaderCell>Zahra Ambessa</Table.RowHeaderCell>
                            <Table.Cell>zahra@example.com</Table.Cell>
                            <Table.Cell>Admin</Table.Cell>
                        </Table.Row>
                        <Table.Row>
                            <Table.RowHeaderCell>Jasper Eriksson</Table.RowHeaderCell>
                            <Table.Cell>jasper@example.com</Table.Cell>
                            <Table.Cell>Developer</Table.Cell>
                        </Table.Row>
                    </Table.Body>
                </Table.Root>
                <Table.Root  variant="surface" size="3">
                    <Table.Header>
                        <Table.Row align="center">
                            {["Full name", "Email", "Group"].map((name, index) => (
                                <Table.ColumnHeaderCell key={index}>{name}</Table.ColumnHeaderCell>
                            ))}
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {[{id : 1,fullname : 'Danilo Sousa',email:'danilo@example.com',group : 'Developer'} ,{id : 2,fullname : 'Zahra Ambessa',email:'zahra@example.com',group : 'Admin'} ,{id : 3,fullname : 'Jasper Eriksson',email:'jasper@example.com',group : 'Developer'} ].map((item, index) => (
                            <Table.Row  key={index} align="center">
                                <Table.RowHeaderCell>{item.fullname}</Table.RowHeaderCell>
                                <Table.Cell>{item.email}</Table.Cell>
                                <Table.Cell>{item.group}</Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table.Root>
            </Flex>
            <Flex direction="column" gap="5" justify="center" className={'mt-4'}>
                <CustomTableComponent datas={[{id : 1,fullname : 'Danilo Sousa',email:'danilo@example.com',group : 'Developer'} ,{id : 2,fullname : 'Zahra Ambessa',email:'zahra@example.com',group : 'Admin'} ,{id : 3,fullname : 'Jasper Eriksson',email:'jasper@example.com',group : 'Developer'} ]} size={"1"}/>
                <CustomTableComponent datas={[{id : 1,fullname : 'Max Sousa',email:'max@example.com',group : 'Developer'} ,{id : 2,fullname : 'Zahra Ambessa',email:'zahra@example.com',group : 'Admin'} ,{id : 3,fullname : 'Jasper Eriksson',email:'jasper@example.com',group : 'Developer'} ]} size={"2"}/>
                <CustomTableComponent datas={[{id : 1,fullname : 'Slunt Sousa',email:'slunt@example.com',group : 'Developer'} ,{id : 2,fullname : 'Zahra Ambessa',email:'zahra@example.com',group : 'Admin'} ,{id : 3,fullname : 'Jasper Eriksson',email:'jasper@example.com',group : 'Developer'} ]} size={"3"}/>
            </Flex>
        </div>
    )
}
