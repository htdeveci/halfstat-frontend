import { Card, Grid } from "@mui/material";
import { useEffect } from "react";
import { useParams } from "react-router";
import MatchCard from "./MatchCard";

const DUMMY_MATCHES = [{
    matchId: 0,
    matchCount: 1,
    matchDate: '12-05-2026',
    matchLocation: 'Ankara Atatürk Anadolu Lisesi',
    isMatchPlayed: true
}, {
    matchId: 1,
    matchCount: 2,
    matchDate: '12-06-2026',
    matchLocation: 'Ankara Atatürk Anadolu Lisesi',
    isMatchPlayed: true
}, {
    matchId: 2,
    matchCount: 3,
    matchDate: '20-05-2026',
    matchLocation: 'Ankara Atatürk Anadolu Lisesi',
    isMatchPlayed: true
}, {
    matchId: 3,
    matchCount: 4,
    matchDate: '28-09-2026',
    matchLocation: 'Ankara Atatürk Anadolu Lisesi',
    isMatchPlayed: true
}, {
    matchId: 4,
    matchCount: 5,
    matchDate: '10-02-2026',
    matchLocation: 'Ankara Atatürk Anadolu Lisesi',
    isMatchPlayed: true
}];

const MatchesTab = () => {
    const params = useParams();

    useEffect(() => {
        fetchMatchesInfo();
    }, []);

    const fetchMatchesInfo = () => {
        // use params.sid sessionId
    }

    return (
        <Grid container spacing={4}>
            {DUMMY_MATCHES.map((match) => {
                return <Grid size={4}>
                    <MatchCard
                        key={match.matchId}
                        matchId={match.matchId}
                        matchCount={match.matchCount}
                        matchDate={match.matchDate}
                        matchLocation={match.matchLocation}
                        isMatchPlayed={match.isMatchPlayed} />
                </Grid>
            })}
        </Grid>
    );
}

export default MatchesTab;