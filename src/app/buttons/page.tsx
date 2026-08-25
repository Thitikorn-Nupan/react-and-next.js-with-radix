"use client" // if you want to use events of button , have to use on client side
import {Button, Flex, IconButton, Spinner} from "@radix-ui/themes";
import {useEffect, useState} from "react";
import {
    BoxIcon,
    CardStackPlusIcon,
    CropIcon,
    HobbyKnifeIcon,
    MagnifyingGlassIcon, SpeakerQuietIcon, SwitchIcon, TrackPreviousIcon, WidthIcon,
    ZoomOutIcon
} from "@radix-ui/react-icons";

export default function Home() : JSX.Element {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 1000);
    },[loading])

    const handleButton1OnClick = ()  : void => {
        console.log('Button 1 OnClick');
    }
    const handleButton2OnClick = (): void => {
        console.log('Button 2 OnClick');
    }
    const handleButton3OnClick = () : void => {
        console.log('Button 3 OnClick');
    }

    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <Button size="1" radius="none" variant="soft" onClick={handleButton1OnClick}>Botton 1 radius as none</Button>
                <Button size="2" radius="large" variant="soft" onClick={handleButton2OnClick}>Botton 2 radius as large</Button>
                <Button size="3" radius="full" variant="soft" onClick={handleButton3OnClick}>Botton 3 radius as full</Button>
                <Button size="2" color="indigo" variant="soft">Botton 3.1</Button>
                <Button size="2" color="cyan" variant="soft">Botton 3.2</Button>
                <Button size="2" color="orange" variant="soft">Botton 3.3</Button>
                <Button size="2" color="crimson" variant="soft">Botton 3.4</Button>
            </Flex>
            <Flex gap="5" align="center" className={"mt-2"}>
                <Button size="2" variant="solid">Botton 5</Button>
                <Button size="2" variant="soft">Botton 6</Button>
                <Button size="2" variant="surface">Botton 7</Button>
                <Button size="2" variant="outline">Botton 8</Button>
                <Button size="2" variant="ghost">Botton 9</Button>
            </Flex>
            <Flex gap="5" align="center" className={"mt-2"}>
                <Button loading variant="classic">
                    Botton 10 loading as true
                </Button>
                <Button loading variant="solid">
                    Botton 11 loading as true
                </Button>
                <Button loading variant="soft">
                    Botton 12 loading as true
                </Button>
                <Button loading variant="surface">
                    Botton 13 loading as true
                </Button>
                <Button loading={loading} onClick={() => setLoading(true)} variant="outline">
                    Botton 14 loading as dynamic
                </Button>
            </Flex>
            <Flex gap="5" align="center" className={"mt-2"}>
                <Button disabled variant="classic">
                    <Spinner loading></Spinner>
                    Botton 15 loading by spinner as true
                </Button>
                <Button disabled variant="solid">
                    <Spinner loading>
                    </Spinner>
                    Botton 16 loading by spinner as true
                </Button>
                <Button disabled variant="soft">
                    <Spinner loading>
                    </Spinner>
                    Botton 17 loading by spinner as true
                </Button>
                <Button disabled variant="surface">
                    <Spinner loading>
                    </Spinner>
                    Botton 18 loading by spinner as true
                </Button>
                <Button disabled={loading} onClick={() => setLoading(true)}  variant="outline">
                    <Spinner loading={loading} >
                    </Spinner>
                    Botton 19 loading by spinner as dynamic
                </Button>
            </Flex>
            <Flex direction="column" gap="3">
                <Flex gap="5" align="center" className={"mt-2"}>
                    <IconButton color="gray" variant="classic">
                        {/* install first , npm i @radix-ui/react-icons */}
                        <MagnifyingGlassIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="solid">
                        <HobbyKnifeIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="soft">
                        <BoxIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="surface">
                        <CardStackPlusIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="outline">
                        <CropIcon width="18" height="18" />
                    </IconButton>
                </Flex>
                <Flex gap="5" align="center" className={"mt-2"}>
                    <IconButton color="gray" variant="classic" highContrast>
                        <SpeakerQuietIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="solid" highContrast>
                        <SwitchIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="soft" highContrast>
                        <TrackPreviousIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="surface" highContrast>
                        <WidthIcon width="18" height="18" />
                    </IconButton>
                    <IconButton color="gray" variant="outline" highContrast>
                        <ZoomOutIcon width="18" height="18" />
                    </IconButton>
                </Flex>
            </Flex>
        </div>
    )
}
