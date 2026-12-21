import { Avatar, Card, CardContent, TextField } from "@mui/material";
import { useEffect, useState } from "react";

const UserCard = ({ userId }) => {
    useEffect(() => {

        // use userId
        fetchUserInfo();
    }, []);

    const [avatar, setAvatar] = useState();
    const [fullName, setFullName] = useState();
    const [birthday, setBirthday] = useState();
    const [mainPosition, setMainPosition] = useState();

    const fetchUserInfo = () => {
        setAvatar("https://pixabay.com/images/download/openclipart-vectors-avatar-1295429_1920.png/");
        setFullName("Hasan Taha Deveci");
        setBirthday("02/12/1993");
        setMainPosition("Defans");
    }

    return <>
        <Card variant="outlined" sx={{ width: 350, borderRadius: 2 }} >
            <CardContent sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                <Avatar src={avatar} sx={{ height: 150, width: 150 }} />
                <h1>{fullName}</h1>
                <h4>{birthday}</h4>
                <h4>{mainPosition}</h4>
            </CardContent>
        </Card>
    </>
}

export default UserCard;