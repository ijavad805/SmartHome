import { BaseCard } from "components/cards";
import classes from "./style.module.scss";
import DeviceUsageChart from "./deviceUsageChart";
import WeeklyUsage from "./weeklyUsage";
import { HourReporter } from "./hourReporter";

export const Statistics = () => {
    return (
        <div className={classes.containerStatistics}>
            <BaseCard className={classes.statistics} animation={{ delay: 0 }}>
                <div className={classes.title}>Device Usage Today</div>
                <DeviceUsageChart />
            </BaseCard>
            <BaseCard
                className={`${classes.statistics} ${classes.customColor}`}
                animation={{ delay: 100 }}>
                <div className={classes.title}>Weekly Usage</div>
                <WeeklyUsage />
            </BaseCard>
            <BaseCard
                className={`${classes.statistics} ${classes.customColor}`}
                animation={{ delay: 200 }}>
                <div className={classes.title}>Room Status</div>
                <HourReporter />
            </BaseCard>
            <BaseCard
                className={`${classes.statistics} ${classes.customColor}`}
                animation={{ delay: 300 }}>
                <div className={classes.seeMore}>See More</div>
            </BaseCard>
        </div>
    );
};

export default Statistics;
