import { Sidebar } from "components";
import { EnumScheduleStatus } from "models/EnumScheduleStatus";
import classes from "./style.module.scss";
import { Rooms } from "./rooms";
import { ActiveRoom } from "./active-room";
import { useState } from "react";

export const AppView = () => {
    const [activeRoom, setActiveRoom] = useState<number>(0);

    return (
        <div className={classes.appLayout}>
            <Sidebar
                schedules={[
                    {
                        name: "Morning",
                        activity: 10,
                        startTime: "07:00",
                        status: EnumScheduleStatus.Finish,
                    },
                    {
                        name: "Noon",
                        activity: 20,
                        startTime: "11:30",
                        status: EnumScheduleStatus.Active,
                    },
                    {
                        name: "Afternoon",
                        activity: 36,
                        startTime: "16:30",
                        status: EnumScheduleStatus.NotStart,
                    },
                    {
                        name: "Night",
                        activity: 68,
                        startTime: "19:30",
                        status: EnumScheduleStatus.NotStart,
                    },
                    {
                        name: "Sleep",
                        activity: 10,
                        startTime: "23:00",
                        status: EnumScheduleStatus.NotStart,
                    },
                ]}
            />
            <Rooms onChangeRoom={(ind: number) => setActiveRoom(ind)} activeRoom={activeRoom}/>
            <ActiveRoom key={activeRoom}/>
        </div>
    );
};
