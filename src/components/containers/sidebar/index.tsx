import { IScheduleItem } from "models/IScheduleItem";
import classes from "./style.module.scss";
import { Steps } from "antd";
import { LogoutOutlined, ScheduleOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useResponsive } from "helper";
interface IProps {
    schedules: IScheduleItem[];
}
export const Sidebar: React.FC<IProps> = ({ schedules }) => {
    const navigate = useNavigate();
    const { responsiveClasses, isDesktop } = useResponsive();

    return (
        <div className={`${classes.sidebar} ${responsiveClasses(classes.tablet, classes.mobile)}`}>
            <div className={classes.profile}>
                <div className={classes.userImage}>D</div>
                <div className={classes.name}>
                    David
                    {isDesktop && <b>, Welcome Back</b>}
                </div>
            </div>
            <div className={classes.content}>
                {isDesktop ? (
                    <>
                        <Steps
                            current={1}
                            items={schedules.map(item => ({
                                title: item.name,
                                description: `Activity ${item.activity}%`,
                                status: $status[item.status] as "finish" | "process" | "wait",
                            }))}
                            direction="vertical"
                            progressDot
                        />
                        <div className={classes.nextSchedule}>Next schedule coming in 3H</div>
                        <div className={classes.addBtn} onClick={() => navigate("/add-schedule")}>
                            <div className={classes.btnContainer}>
                                <ScheduleOutlined />
                                ADD SCHEDULE
                            </div>
                        </div>
                    </>
                ) : (
                    <div className={classes.addBtn} onClick={() => navigate("/add-schedule")}>
                        <div className={classes.btnContainer}>
                            <ScheduleOutlined />
                            ALL SCHEDULES
                        </div>
                    </div>
                )}
            </div>
            <div className={classes.footer}>
                <div className={classes.item}>
                    <LogoutOutlined />
                </div>
            </div>
        </div>
    );
};

const $status = ["finish", "process", "wait"];
