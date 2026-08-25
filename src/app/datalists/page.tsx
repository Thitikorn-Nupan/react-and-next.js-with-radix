"use client"
import {Badge, Card, Code, DataList, Flex} from "@radix-ui/themes";
import Link from "next/link";
import {useState} from "react";
import {Student} from "@/entities/student";
import {Employee} from "@/entities/employee";

export default function Home(): JSX.Element {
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
        }
    ]);
    return (
        <div className={"container mx-auto mt-2"}>
            {students.length > 0 && (students.map((student, index) => (
                <Card key={student.id} className={"mt-2"}>
                    Student
                    <DataList.Root size={"1"}>
                        <DataList.Item align="center">
                            <DataList.Label minWidth="88px">Status</DataList.Label>
                            <DataList.Value>
                                <Badge color={student.state ? "jade" : "red"} variant="soft" radius="full">
                                    {student.state ? "Authorized" : "Unauthorized"}
                                </Badge>
                            </DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">ID</DataList.Label>
                            <DataList.Value>
                                <Flex align="center" gap="2">
                                    <Code variant="ghost">{student.id}</Code>
                                </Flex>
                            </DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">Fullname</DataList.Label>
                            <DataList.Value>{student.fullname}</DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">Email</DataList.Label>
                            <DataList.Value>
                                <Link href={student.email}>{student.email}</Link>
                            </DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">Age</DataList.Label>
                            <DataList.Value>{student.age}</DataList.Value>
                        </DataList.Item>
                    </DataList.Root>
                </Card>
            )))}
            {employees.length > 0 && (employees.map((employee, index) => (
                <Card key={employee.id} className={"mt-2"}>
                    Employee
                    <DataList.Root size={"3"}>
                        <DataList.Item align="center">
                            <DataList.Label minWidth="88px">Status</DataList.Label>
                            <DataList.Value>
                                <Badge color={employee.state ? "jade" : "red"} variant="soft" radius="full">
                                    {employee.state ? "Authorized" : "Unauthorized"}
                                </Badge>
                            </DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">ID</DataList.Label>
                            <DataList.Value>
                                <Flex align="center" gap="2">
                                    <Code variant="ghost">{employee.id}</Code>
                                </Flex>
                            </DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">Fullname</DataList.Label>
                            <DataList.Value>{employee.fullname}</DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">Email</DataList.Label>
                            <DataList.Value>
                                <Link href={employee.email}>{employee.email}</Link>
                            </DataList.Value>
                        </DataList.Item>
                        <DataList.Item>
                            <DataList.Label minWidth="88px">Age</DataList.Label>
                            <DataList.Value>{employee.age}</DataList.Value>
                        </DataList.Item>
                    </DataList.Root>
                </Card>
            )))}
        </div>
    )
}
