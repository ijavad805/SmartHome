import classes from "./style.module.scss";
import { BaseCard, Legends, Text } from "components";
import { useState } from "react";
import { HourReporter } from "../main/statistics/hourReporter";
import { FilterSection } from "./filterSection";
import { Space } from "antd";
import { hourReporterData } from "data/hourReporterData";
import makeColor from "helper/makeColor";

export const ReportEmptyRoom = () => {
    const [filter, setFilter] = useState();

    return (
        <BaseCard
            animation={{ delay: 100 }}
            sidebar={
                <Space size={30} direction="vertical">
                    <Legends
                        legends={hourReporterData.usages.map((i, index) => ({
                            name: i.id,
                            color: i.color,
                        }))}
                    />

                    <div className={classes.emptySpaceLegend}>
                        <div className={classes.cub} />
                        <Text tx="No one detected in the room" />
                    </div>
                </Space>
            }
            contentClassName={classes.content}
            className={classes.card}>
            <HourReporter wholeDay />
        </BaseCard>
    );
};
