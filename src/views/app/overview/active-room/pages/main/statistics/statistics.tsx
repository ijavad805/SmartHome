import { BaseCard } from "components/cards";
import classes from "./style.module.scss";
import DeviceUsageChart from "./deviceUsageChart";
import WeeklyUsage from "./weeklyUsage";
import { HourReporter } from "./hourReporter";
import { useNavigate } from "react-router-dom";
import { ShowWithAnimation } from "components";
import { RightCircleOutlined } from "@ant-design/icons";
import { useResponsive } from "helper";

export const Statistics = () => {
    const navigator = useNavigate();
    const { responsiveClasses } = useResponsive();

    return (
        <div
            className={`${classes.containerStatistics} ${responsiveClasses(
                classes.tablet,
                classes.mobile
            )}`}>
            <BaseCard
                contentClassName={classes.content}
                className={classes.statistics}
                animation={{ delay: 0 }}>
                <div className={classes.title}>Device Usage Today</div>
                <DeviceUsageChart />
            </BaseCard>
            <BaseCard
                contentClassName={classes.content}
                className={`${classes.statistics} ${classes.customColor}`}
                animation={{ delay: 100 }}>
                <div className={classes.title}>Weekly Usage</div>
                <WeeklyUsage />
            </BaseCard>
            <BaseCard
                contentClassName={classes.content}
                className={`${classes.statistics} ${classes.customColor}`}
                animation={{ delay: 200 }}>
                <div className={classes.title}>Room Status</div>
                <HourReporter />
            </BaseCard>
            <ShowWithAnimation
                className={`${classes.seeMore}`}
                onClick={() => navigator("/statistics", { replace: true })}
                delay={300}>
                <div>See More</div>
                <RightCircleOutlined />
            </ShowWithAnimation>
        </div>
    );
};

export default Statistics;
