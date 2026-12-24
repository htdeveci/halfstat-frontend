import { useNavigate } from "react-router";
import { Card, CardHeader, Container } from "@mui/material";

import classes from "./SessionCard.module.css";

const SessionCard = ({ sessionId, sessionName, matchesPlayed, matchesPlanned, memberCount }) => {
    const navigate = useNavigate();

    const openSessionDetailHandler = (sessionId) => {
        navigate("/sessionDetail/" + sessionId);
    }

    return (
        <Card className={classes.Card} onClick={openSessionDetailHandler.bind(null, sessionId)} elevation={5} >
            <CardHeader className={classes.CardHeader} title={sessionName} />
            <Container>
                <p>Oynanılan Maç: {matchesPlayed}</p>
                <p>Planlanan Maç: {matchesPlanned}</p>
                <p>Kayıtlı Üye: {memberCount}</p>
            </Container>
        </Card>
    );
}

export default SessionCard;