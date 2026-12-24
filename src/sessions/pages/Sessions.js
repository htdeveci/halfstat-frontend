import { Box, Button, Container, Divider, Grid, Modal } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';

import classes from "./Sessions.module.css";
import SessionCard from "../components/SessionCard";
import { useState } from "react";

const DUMMY_SESSIONS = [{
    sessionId: 1,
    sessionName: "Halısaha 1",
    matchesPlayed: 10,
    matchesPlanned: 1,
    memberCount: 28
}, {
    sessionId: 2,
    sessionName: "Halısaha 2",
    matchesPlayed: 5,
    matchesPlanned: 0,
    memberCount: 10
}, {
    sessionId: 3,
    sessionName: "Halısaha 3",
    matchesPlayed: 48,
    matchesPlanned: 2,
    memberCount: 17
}
]

const Sessions = () => {
    const [showAddSessionModal, setShowAddSessionModal] = useState(false);

    const addSessionHandler = () => {
        setShowAddSessionModal(true);
    }

    const closeAddSessionModalHandler = () => {
        setShowAddSessionModal(false);
    }

    return (
        <Container className={classes.Container}>
            <Box sx={{ width: '100%', position: 'relative' }}>
                <Modal open={showAddSessionModal} onClose={closeAddSessionModalHandler}>
                    <Box className={classes.AddSessionModal}>
                        Asaf
                    </Box>
                </Modal>

                <Button variant="contained" className={classes.AddSessionButton} sx={{ position: 'absolute' }} startIcon={<AddIcon />} onClick={addSessionHandler}>
                    Add Session
                </Button>

                <h3>Active Sessions</h3>
                <Divider />
                <Grid container className={classes.SessionBox} spacing={4}>
                    {DUMMY_SESSIONS.map((session) => {
                        return <Grid size={4}>
                            <SessionCard
                                key={session.sessionId}
                                sessionId={session.sessionId}
                                sessionName={session.sessionName}
                                matchesPlayed={session.matchesPlayed}
                                matchesPlanned={session.matchesPlanned}
                                memberCount={session.memberCount} />
                        </Grid>
                    })}
                </Grid>
            </Box>

            <Box>
                <h3>Passive Sessions</h3>
                <Divider />
                <Grid container className={classes.SessionBox} spacing={4}>
                    {DUMMY_SESSIONS.map((session) => {
                        return <Grid size={4}>
                            <SessionCard
                                sessionId={session.sessionId}
                                sessionName={session.sessionName}
                                matchesPlayed={session.matchesPlayed}
                                matchesPlanned={session.matchesPlanned}
                                memberCount={session.memberCount} />
                        </Grid>
                    })}
                </Grid>
            </Box>
        </Container>
    )
}

export default Sessions;