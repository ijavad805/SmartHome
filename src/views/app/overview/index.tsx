import { useState } from "react";
import { ActiveRoom } from "./active-room";
import { Rooms } from "./rooms";
import classes from "./style.module.scss";

const Overview = () => {
    const [activeRoom, setActiveRoom] = useState<number>(0);
    return (
        <div className={classes.overview}>
            <Rooms onChangeRoom={(ind: number) => setActiveRoom(ind)} activeRoom={activeRoom} />
            <ActiveRoom key={activeRoom} />
        </div>
    );
};

export default Overview;
