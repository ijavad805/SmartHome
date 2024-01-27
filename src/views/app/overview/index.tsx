import { useState } from "react";
import { Rooms } from "./rooms";
import classes from "./style.module.scss";
import { ActiveRoomPage } from "./active-room/pages";

const Overview = () => {
    const [activeRoom, setActiveRoom] = useState<number>(0);
    return (
        <div className={classes.overview}>
            <Rooms onChangeRoom={(ind: number) => setActiveRoom(ind)} activeRoom={activeRoom} />
            <ActiveRoomPage key={activeRoom} />
        </div>
    );
};

export default Overview;
