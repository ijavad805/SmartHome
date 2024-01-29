import { Sidebar } from "components";
import { EnumScheduleStatus } from "models/EnumScheduleStatus";
import classes from "./style.module.scss";
import { RouterProvider, createBrowserRouter, useRoutes } from "react-router-dom";
import Overview from "./overview";
import { AddSchedule } from "./add-schedule";
import { useResponsive } from "helper";

const router = [
    {
        path: "/*",
        element: <Overview />,
    },
    {
        path: "/add-schedule",
        element: <AddSchedule />,
    },
];
export const AppView = () => {
    const element = useRoutes(router);
    const { isMobile, responsiveClasses } = useResponsive();

    return (
        <div
            className={`${classes.appLayout} ${responsiveClasses(classes.tablet, classes.mobile)}`}>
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
            {element}
        </div>
    );
};
