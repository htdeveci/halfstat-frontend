import { Box, Container, Tab, Tabs } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

import classes from "./SessionDetail.module.css"
import UserCard from "../../shared/components/UserCard/UserCard";
import MatchesTab from "../../matches/components/MatchesTab";

const SessionDetail = () => {
    const params = useParams();

    useEffect(() => {
        fetchSessionInfo();
    }, []);

    const fetchSessionInfo = () => {
        // use params.sid
    }

    const DUMMY_SESSION = {
        SessionId: params.sid,
        SessionName: "Salı Günü Oturumu",
        SessionAdminId: 1
    }

    const [value, setValue] = useState(0);
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <Container>
            <Tabs value={value} onChange={handleChange}>
                <Tab label="Matches" value={0} />
                <Tab label="Players" value={1} />
                <Tab label="Settings" value={2} />
            </Tabs>

            <div className={classes.TabsContainer} hidden={value !== 0} >
                <MatchesTab />
            </div>

            <div className={classes.TabsContainer} hidden={value !== 1}>
                <p>asafa sd asd </p>
            </div>

            <div className={classes.TabsContainer} hidden={value !== 2}>
                <p>asafewq qwe qweas</p>
            </div>
        </Container>
    );
}

export default SessionDetail;