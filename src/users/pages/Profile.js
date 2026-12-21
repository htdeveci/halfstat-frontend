import { useParams } from "react-router";
import UserCard from "../../shared/components/userCard/UserCard";

const Profile = () => {
    const params = useParams();

    return <>
        <UserCard userId={params.uid} />
    </>
}

export default Profile;