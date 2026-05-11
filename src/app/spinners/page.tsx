"use client" // if you want to use events of button , have to use on client side
import {Flex, Spinner, Switch} from "@radix-ui/themes";
import {useEffect, useState} from "react";

export default function Home() {
    const [isLoading, setIsLoading] = useState<boolean>();
    useEffect(() => {
        console.log('load')
    },[isLoading])
    return (
        <div className={"container mx-auto mt-2"}>
            <Flex gap="5" align="center">
                <Spinner size="1" />
                <Spinner size="2" />
                <Spinner size="3" />
            </Flex>
            <Flex gap="5" align="center">
                <Spinner loading={isLoading} size="1"></Spinner>
                <Switch onCheckedChange={(isCheckChange) => setIsLoading(isCheckChange)} /> {/* use onCheckedChange instead onChange */}
            </Flex>
        </div>
    )
}
