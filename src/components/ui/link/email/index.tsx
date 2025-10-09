import { Anchor } from "@mantine/core";

const Email = ({email}:{email:string}) => (<Anchor fz={"sm"} href={`mailto:${email}`} underline={"hover"}>{email}</Anchor>);
export default Email;