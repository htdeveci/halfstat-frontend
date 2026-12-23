import classes from "./Sessions.module.css";
import SessionCard from "../components/SessionCard";

const Sessions = () => {
    return (
        <div className={classes.Container}>
            <SessionCard sessionName="asaf" />
            <SessionCard sessionName="asaf 2" />
            <SessionCard sessionName="asaf 3" />
            <SessionCard sessionName="asaf 4" />
            <SessionCard sessionName="asaf 5" />
            <SessionCard sessionName="asaf 6" />
        </div>
    )
}

export default Sessions;