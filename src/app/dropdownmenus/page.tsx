"use client"
import {Button, DropdownMenu, Flex, Grid} from "@radix-ui/themes";
import {useState} from "react";

export default function Home() : JSX.Element {
    const [dropdownMenu2, setDropdownMenu2] = useState<{ label: string, shortcut: string, isSeparator: boolean}[]>([
        {
            label: "Edit",
            shortcut: "E",
            isSeparator: false,
        },
        {
            label: "Delete",
            shortcut: "⌘ D", // in Labtop as windows ⌘ is Fn
            isSeparator: false,
        },
        {
            label: "Clone",
            shortcut: "⌘ C",
            isSeparator: true,
        }
    ]);
    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger>
                        <Button variant="soft" size="1">
                            Options 1 <DropdownMenu.TriggerIcon/>
                        </Button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content size="1">
                        <DropdownMenu.Item shortcut="⌘ E" onSelect={(event : any) => console.log(event)}>Edit</DropdownMenu.Item>
                        <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
                        <DropdownMenu.Item shortcut="D" color="red">Delete</DropdownMenu.Item>
                        <DropdownMenu.Separator/>
                        <DropdownMenu.Item shortcut="A" >Archive</DropdownMenu.Item>
                        {/** *** */}
                        <DropdownMenu.Sub>
                            <DropdownMenu.SubTrigger>More Options 1</DropdownMenu.SubTrigger>
                            <DropdownMenu.SubContent>
                                <DropdownMenu.Item>Move to project…</DropdownMenu.Item>
                                <DropdownMenu.Item>Move to folder…</DropdownMenu.Item>
                                <DropdownMenu.Separator />
                                <DropdownMenu.Item>Advanced options…</DropdownMenu.Item>
                            </DropdownMenu.SubContent>
                        </DropdownMenu.Sub>
                    </DropdownMenu.Content>
                </DropdownMenu.Root>
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger>
                        <Button variant="soft" color="crimson" size="2">
                            Options 2
                            <DropdownMenu.TriggerIcon/>
                        </Button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content variant="soft" color="crimson" size="2" >
                        {dropdownMenu2.map((dropdown, index) => (
                            <div key={index}>
                                {dropdown.isSeparator && <DropdownMenu.Separator/>}
                                <DropdownMenu.Item shortcut={dropdown.shortcut}>{dropdown.label}</DropdownMenu.Item>
                            </div>
                        ))}
                    </DropdownMenu.Content>
                </DropdownMenu.Root>
                <Grid columns="2" gap="3" display="inline-grid">
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger>
                            <Button color="gray">
                                Options 3.1
                                <DropdownMenu.TriggerIcon />
                            </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Content color="gray">
                            <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
                            <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
                            <DropdownMenu.Separator />
                            <DropdownMenu.Item shortcut="⌘ N">Archive</DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Root>

                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger>
                            <Button color="gray" highContrast>
                                Options 3.2
                                <DropdownMenu.TriggerIcon />
                            </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Content color="gray" highContrast>
                            <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
                            <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
                            <DropdownMenu.Separator />
                            <DropdownMenu.Item shortcut="⌘ N">Archive</DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Root>

                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger>
                            <Button color="gray" variant="soft">
                                Options 3.3
                                <DropdownMenu.TriggerIcon />
                            </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Content color="gray" variant="soft">
                            <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
                            <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
                            <DropdownMenu.Separator />
                            <DropdownMenu.Item shortcut="⌘ N">Archive</DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Root>
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger>
                            <Button color="gray" variant="soft" highContrast>
                                Options 3.4
                                <DropdownMenu.TriggerIcon />
                            </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Content color="gray" variant="soft" highContrast>
                            <DropdownMenu.Item shortcut="⌘ E">Edit</DropdownMenu.Item>
                            <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
                            <DropdownMenu.Separator />
                            <DropdownMenu.Item shortcut="⌘ N">Archive</DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Root>
                </Grid>
            </Flex>
        </div>
    )
}
