import { User } from "@/types";


const UserAddress = ({record}:{record: User}) => (
  `
  ${record.addressLine1}, ${record.addressLine2 && `${record.addressLine2},`} ${record.city}, ${record.stateCode}, ${record.zipCode} 

  `
);
export default UserAddress;