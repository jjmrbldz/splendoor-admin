import { Link } from "react-router-dom";

const UserLink = ({
  username,
  userId,
} : {
  username: string;
  userId: number;
}) => {

  return (
    <Link to={`/users/detail/${userId}`} className="custom-link">{username}</Link>
  )
}

export default UserLink;