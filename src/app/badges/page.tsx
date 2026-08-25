import {Badge,Flex} from "@radix-ui/themes";

export default function Home() : JSX.Element {
  return (
      <div className={"container mx-auto mt-2"}>
          <Flex gap="5" align="center" >
              <Badge color="orange" radius="none">Bade 1</Badge>
              <Badge color="blue" radius="large">Bade 2</Badge>
              <Badge color="green" radius="full">Bade 3</Badge>
              <Badge color="indigo">Bade 4</Badge>
              <Badge color="cyan">Bade 5</Badge>
              <Badge color="orange">Bade 6</Badge>
              <Badge color="crimson">Bade 7</Badge>
          </Flex>
          <Flex gap="5" align="center" className={"mt-2"}>
              <Badge variant="solid" color="indigo">Bade8</Badge>
              <Badge variant="soft" color="indigo">Bade 9</Badge>
              <Badge variant="surface" color="indigo">Bade 10</Badge>
              <Badge variant="outline" color="indigo">Bade 11</Badge>
          </Flex>
          <Flex gap="5" align="center" className={"mt-2"}>
              <Badge color="gray" variant="solid">Bade 12</Badge>
              <Badge color="gray" variant="soft">Bade 13</Badge>
              <Badge color="gray" variant="surface">Bade 14</Badge>
              <Badge color="gray" variant="outline">Bade 15</Badge>
              <Badge color="gray" variant="solid" highContrast>Bade 16</Badge>
              <Badge color="gray" variant="soft" highContrast>Bade 17</Badge>
              <Badge color="gray" variant="surface" highContrast>Bade 18</Badge>
              <Badge color="gray" variant="outline" highContrast>Bade 19</Badge>
          </Flex>
      </div>
  )
}
