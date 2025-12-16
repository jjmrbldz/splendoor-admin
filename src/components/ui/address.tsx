import { RequestedCareConcerningCare, User } from "@/types";


const UserAddress = ({record}:{record: User | RequestedCareConcerningCare}) => record.addressLine1 ? (
  `
  ${record.addressLine1}, ${record.addressLine2 ? `${record.addressLine2},` : ""} ${record.city}, ${record.stateCode || "CA"}, ${record.zipCode} 

  `
) : "-";
export default UserAddress;