import { Button } from "@mui/material";
import { useNavigate } from "react-router";

const NavBar = () => {
    const navigate = useNavigate();

    return (
        <>
            <Button variant='contained' onClick={() => navigate("/")}>Home</Button>
            <Button variant='contained' onClick={() => navigate("/sessions")}>Sessions</Button>
            <Button variant='contained' onClick={() => navigate("/match")}>Matches</Button>
            <Button variant='contained' onClick={() => navigate("/profile/12345")}>Profile</Button>
        </>
    );
}

export default NavBar;