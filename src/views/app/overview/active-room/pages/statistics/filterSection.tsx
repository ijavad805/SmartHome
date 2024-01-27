import { Flex, Segmented, Space } from "antd";
import classes from "./style.module.scss";
import { useState } from "react";
import { ActiveDevices } from "./active-devices";

interface IFilter {
    period: {
        startDate: string;
        endDate: string;
    };
}
interface IProps {
    value: IFilter;
}
export const FilterSection = () => {
    const [filter, setFilter] = useState<IFilter>();
    return (
        <Space size={10} className={classes.filterSection}>
            <ActiveDevices />
        </Space>
    );
};
