import { Card, CardHeader } from "@mui/material";

const SessionCard = ({ sessionId, sessionName }) => {
    const openSessionDetailHandler = (event) => {
        console.log(event);
    }

    return <Card sx={{ width: 250 }} onClick={() => console.log(sessionName)}>
        <CardHeader title={sessionName} />
        <p>Oynanılan Maç: 15</p>
        <p>Planlanan Maç: 2</p>
    </Card>
}

export default SessionCard;