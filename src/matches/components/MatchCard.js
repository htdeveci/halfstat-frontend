import { useNavigate } from "react-router";
import { Card, CardHeader, Container } from "@mui/material";

import classes from "./MatchCard.module.css";

const MatchCard = ({ matchId, matchCount, matchDate, matchLocation, isMatchPlayed }) => {
    const navigate = useNavigate();

    const openSessionDetailHandler = (matchId) => {
        navigate("/matchDetail/" + matchId);
    }

    return (
        <Card className={classes.Card} onClick={openSessionDetailHandler.bind(null, matchId)} elevation={5} >
            <CardHeader className={classes.CardHeader} title={"Maç No: " + matchCount} />
            <Container>
                <p>{matchDate}</p>
                <p>{matchLocation}</p>
                <p>Maç Oynandı mı: {isMatchPlayed ? 'Evet' : 'Hayır'}</p>
            </Container>
        </Card>
    );
}

export default MatchCard;