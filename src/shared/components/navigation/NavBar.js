import { AppBar, Button, Toolbar } from "@mui/material";
import { useNavigate } from "react-router";

const NavBar = () => {
    const navigate = useNavigate();

    const navigationHandler = (url) => {
        navigate(url);
    }

    return (
        <>
            <AppBar position="static" sx={{ alignItems: "end" }}>
                <Toolbar>
                    <Button color="inherit" onClick={navigationHandler.bind(null, "/")}>Home</Button>
                    <Button color="inherit" onClick={navigationHandler.bind(null, "/sessions")}>Sessions</Button>
                    <Button color="inherit" onClick={navigationHandler.bind(null, "/match")}>Matches</Button>
                    <Button color="inherit" onClick={navigationHandler.bind(null, "/profile/12345")}>Profile</Button>
                </Toolbar>
            </AppBar>
        </>
    );
}

export default NavBar;