import { useState } from "react";
import { Rooms } from "./rooms";
import classes from "./style.module.scss";
import { ActiveRoomPage } from "./active-room/pages";
import { useResponsive } from "helper";

const Overview = () => {
    const [activeRoom, setActiveRoom] = useState<number>(0);
    const { responsiveClasses } = useResponsive();
    return (
        <div className={`${classes.overview} ${responsiveClasses(classes.tablet, classes.mobile)}`}>
            <Rooms onChangeRoom={(ind: number) => setActiveRoom(ind)} activeRoom={activeRoom} />
            <ActiveRoomPage key={activeRoom} />
        </div>
    );
};

export default Overview;
