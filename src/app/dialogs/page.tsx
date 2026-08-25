"use client"
import {Button, Dialog, Flex, Inset, Table, Text, Badge} from "@radix-ui/themes";
import {useState} from "react";
import {Student} from "@/entities/student";
import {Employee} from "@/entities/employee";

export default function Home() : JSX.Element {
    const [students] = useState<Student[]>([
        {
            id: 1,
            fullname: "alex slider",
            email: "alex@hotmail.com",
            password: "asd5423-sa*sa",
            age: 25,
            state: false
        },
        {
            id: 2,
            fullname: "ken ryder",
            email: "ken@hotmail.com",
            password: "acc1423-sa*sa",
            age: 23,
            state: true
        },
        {
            id: 3,
            fullname: "max quiter",
            email: "max@hotmail.com",
            password: "bcc1423-sa*sa",
            age: 23,
            state: true
        }
    ]);
    const [studentsSet] = useState<{ id: number, students: Student[] }[]>([
        {
            id: 1, students: [
                {
                    id: 100,
                    fullname: "alex slider",
                    email: "alex@hotmail.com",
                    password: "asd5423-sa*sa",
                    age: 25,
                    state: false
                },
                {
                    id: 101,
                    fullname: "ken ryder",
                    email: "ken@hotmail.com",
                    password: "acc1423-sa*sa",
                    age: 23,
                    state: true
                },
            ]
        },
        {
            id: 2, students: [
                {
                    id: 200,
                    fullname: "alex slider",
                    email: "alex@hotmail.com",
                    password: "asd5423-sa*sa",
                    age: 25,
                    state: false
                },
                {
                    id: 201,
                    fullname: "ken ryder",
                    email: "ken@hotmail.com",
                    password: "acc1423-sa*sa",
                    age: 23,
                    state: true
                },
            ]
        },
        {
            id: 3, students: [
                {
                    id: 300,
                    fullname: "alex slider",
                    email: "alex@hotmail.com",
                    password: "asd5423-sa*sa",
                    age: 25,
                    state: false
                },
                {
                    id: 301,
                    fullname: "ken ryder",
                    email: "ken@hotmail.com",
                    password: "acc1423-sa*sa",
                    age: 23,
                    state: true
                },
            ]
        }
    ]);
    const [studentsSetById,setStudentsSetById] = useState<{ id: number, students: Student[] }>();

    const [employees] = useState<Employee[]>([
        {
            id: 101,
            fullname: "alex slider",
            email: "alex@hotmail.com",
            password: "asd5423-sa*sa",
            age: 25,
            state: false
        },
        {
            id: 102,
            fullname: "ken ryder",
            email: "ken@hotmail.com",
            password: "acc1423-sa*sa",
            age: 23,
            state: true
        },
        {
            id: 103,
            fullname: "max quiter",
            email: "max@hotmail.com",
            password: "bcc1423-sa*sa",
            age: 23,
            state: true
        },
        {
            id: 104,
            fullname: "jhony quiter",
            email: "jhony@hotmail.com",
            password: "bcc0423-sa*sa",
            age: 23,
            state: true
        }
    ]);

    const columnsNameStudent = () : string[] => {
        return Object.keys(students[0])
    }
    const columnsNameEmployee = () : string[] => {
        return Object.keys(employees[0])
    }
    const handleSetStudentsById = (id : number) : void => {
        studentsSet.map((studentSet) => {
            if (studentSet.id === id) {
                setStudentsSetById({id : id,students : studentSet.students})
            }
        })
    }

    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <Dialog.Root>
                    <Dialog.Trigger>
                        <Button variant="soft">Button Dialog 1 Size 1</Button>
                    </Dialog.Trigger>
                    <Dialog.Content size="1" maxWidth="300px"> {/* after  Dialog.Trigger -> Button clicked Dialog.Content will show */}
                        <Dialog.Title>Dialog of Button 1</Dialog.Title>
                        <Text as="p" trim="both" size="1">
                            The quick brown fox jumps over the lazy dog.
                        </Text>
                    </Dialog.Content>
                </Dialog.Root>
                <Dialog.Root>
                    <Dialog.Trigger>
                        <Button variant="classic">Button Dialog 2 Size 2</Button>
                    </Dialog.Trigger>
                    <Dialog.Content size="2" maxWidth="400px">
                        <Dialog.Title>Dialog of Button 2</Dialog.Title>
                        <Text trim="end" size="2">
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                        </Text>
                    </Dialog.Content>
                </Dialog.Root>
                <Dialog.Root>
                    <Dialog.Trigger>
                        <Button variant="solid">Button Dialog 3 Size 3</Button>
                    </Dialog.Trigger>
                    <Dialog.Content size="3" maxWidth="500px">
                        <Dialog.Title>Dialog of Button 3</Dialog.Title>
                        <Text as="p" trim="normal" size="3">
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                        </Text>
                    </Dialog.Content>
                </Dialog.Root>
                <Dialog.Root>
                    <Dialog.Trigger>
                        <Button variant="outline">Button Dialog 4 Size 4</Button>
                    </Dialog.Trigger>
                    <Dialog.Content size="4">
                        <Dialog.Title>Dialog of Button 4</Dialog.Title>
                        <Text as="p" trim="start" size="4">
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy dog.
                            The quick brown fox jumps over the lazy dog.
                        </Text>
                    </Dialog.Content>
                </Dialog.Root>
            </Flex>
            {
                students.length > 0 &&
                <Flex gap="5" align="center" className={"mt-2"}>
                    <Dialog.Root>
                        <Dialog.Trigger>
                            <Button variant="soft">Button Dialog 4 Show Students Table</Button>
                        </Dialog.Trigger>
                        <Dialog.Content size="1"
                                        maxWidth="700px"> {/* after  Dialog.Trigger -> Button clicked Dialog.Content will show */}
                            <Dialog.Title>Students Table</Dialog.Title>
                            <Dialog.Description>Total Records is {students.length}</Dialog.Description>
                            <Inset side="x" my="5">
                                <Table.Root className="pl-4 pr-4">
                                    <Table.Header>
                                        <Table.Row>
                                            {columnsNameStudent().map((columnName, index) => (
                                                <Table.ColumnHeaderCell
                                                    key={index}>{columnName}</Table.ColumnHeaderCell>
                                            ))}
                                        </Table.Row>
                                    </Table.Header>
                                    <Table.Body>
                                        {students.map((student, index) => (
                                            <Table.Row key={index}>
                                                <Table.Cell>{student.id}</Table.Cell>
                                                <Table.Cell>{student.fullname}</Table.Cell>
                                                <Table.Cell>{student.email}</Table.Cell>
                                                <Table.Cell>{student.password}</Table.Cell>
                                                <Table.Cell>{student.age}</Table.Cell>
                                                <Table.Cell>
                                                    <Badge color={student.state ? "jade" : "red"} variant="soft" radius="full">
                                                        {student.state ? "Authorized" : "Unauthorized"}
                                                    </Badge>
                                                </Table.Cell>
                                            </Table.Row>
                                        ))}
                                    </Table.Body>
                                </Table.Root>
                            </Inset>
                        </Dialog.Content>
                    </Dialog.Root>
                </Flex>
            }
            {
                studentsSetById && studentsSetById.students.length > 0 &&
                <Flex gap="5" align="center" className={"mt-2"}>
                    <Dialog.Root>
                        <Dialog.Trigger>
                            <Button variant="surface" color="crimson" onClick={() => handleSetStudentsById(2)}>Button Dialog 4.1 Show Students Set Table</Button>
                        </Dialog.Trigger>
                        <Dialog.Content size="1" maxWidth="700px"> {/* after  Dialog.Trigger -> Button clicked Dialog.Content will show */}
                            <Dialog.Title>Students Set Id {studentsSetById.id} Table</Dialog.Title>
                            <Dialog.Description>Total Records is {studentsSetById?.students.length}</Dialog.Description>
                            <Inset side="x" my="5">
                                <Table.Root className="pl-4 pr-4">
                                    <Table.Header>
                                        <Table.Row>
                                            {columnsNameStudent().map((columnName, index) => (
                                                <Table.ColumnHeaderCell
                                                    key={index}>{columnName}</Table.ColumnHeaderCell>
                                            ))}
                                        </Table.Row>
                                    </Table.Header>
                                    <Table.Body>
                                        {studentsSetById?.students.map((student, index) => (
                                            <Table.Row key={index}>
                                                {/*<Table.RowHeaderCell>Danilo Sousa</Table.RowHeaderCell>*/}
                                                <Table.Cell>{student.id}</Table.Cell>
                                                <Table.Cell>{student.fullname}</Table.Cell>
                                                <Table.Cell>{student.email}</Table.Cell>
                                                <Table.Cell>{student.password}</Table.Cell>
                                                <Table.Cell>{student.age}</Table.Cell>
                                                <Table.Cell>
                                                    <Badge color={student.state ? "jade" : "red"} variant="soft"
                                                           radius="full">
                                                        {student.state ? "Authorized" : "Unauthorized"}
                                                    </Badge>
                                                </Table.Cell>
                                            </Table.Row>
                                        ))}
                                    </Table.Body>
                                </Table.Root>
                            </Inset>
                        </Dialog.Content>
                    </Dialog.Root>
                </Flex>
            }
            {
                employees.length > 0 &&
                <Flex gap="5" align="center" className={"mt-2"}>
                    <Dialog.Root>
                        <Dialog.Trigger>
                            <Button variant="surface" color="gold">Button Dialog 5 Show Employee Table</Button>
                        </Dialog.Trigger>
                        <Dialog.Content size="1"
                                        maxWidth="700px"> {/* after  Dialog.Trigger -> Button clicked Dialog.Content will show */}
                            <Dialog.Title>Employees Table</Dialog.Title>
                            <Dialog.Description>Total Records is {employees.length}</Dialog.Description>
                            <Inset side="x" my="5">
                                <Table.Root className="pl-4 pr-4">
                                    <Table.Header>
                                        <Table.Row>
                                            {columnsNameEmployee().map((columnName, index) => (
                                                <Table.ColumnHeaderCell
                                                    key={index}>{columnName}</Table.ColumnHeaderCell>
                                            ))}
                                        </Table.Row>
                                    </Table.Header>
                                    <Table.Body>
                                        {employees.map((employee, index) => (
                                            <Table.Row key={index}>
                                                {/*<Table.RowHeaderCell>Danilo Sousa</Table.RowHeaderCell>*/}
                                                <Table.Cell>{employee.id}</Table.Cell>
                                                <Table.Cell>{employee.fullname}</Table.Cell>
                                                <Table.Cell>{employee.email}</Table.Cell>
                                                <Table.Cell>{employee.password}</Table.Cell>
                                                <Table.Cell>{employee.age}</Table.Cell>
                                                <Table.Cell>
                                                    <Badge color={employee.state ? "jade" : "red"} variant="soft"
                                                           radius="full">
                                                        {employee.state ? "Authorized" : "Unauthorized"}
                                                    </Badge>
                                                </Table.Cell>
                                            </Table.Row>
                                        ))}

                                    </Table.Body>
                                </Table.Root>
                            </Inset>
                            <Flex gap="3" justify="end">
                                <Dialog.Close>
                                    <Button variant="surface" color="gold">
                                        Close
                                    </Button>
                                </Dialog.Close>
                            </Flex>
                        </Dialog.Content>
                    </Dialog.Root>
                </Flex>
            }
        </div>
    )
}
