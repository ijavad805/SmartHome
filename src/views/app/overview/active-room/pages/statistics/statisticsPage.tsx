import { useState } from "react";
import classes from "./style.module.scss";
import { BaseCard, Legends, Screen, ShowWithAnimation, Text } from "components";
import GaugeChart from "react-gauge-chart";
import { useNavigate } from "react-router-dom";
import { Col, Divider, Row, Segmented, Space } from "antd";
import { ReportEmptyRoom } from "./reportEmptyRoom";
import { FilterSection } from "./filterSection";
import DeviceUsageChart from "../main/statistics/deviceUsageChart";
import { deviceUsageChartData } from "data/deviceUsageChartData";
import makeColor from "helper/makeColor";
import { AddCard } from "components/cards/add-card";
import { PlusOutlined } from "@ant-design/icons";
import { useResponsive } from "helper";
export const StatisticsPage = () => {
    const navigate = useNavigate();
    const { responsiveClasses } = useResponsive();

    return (
        <Screen
            title="Statistics"
            backBtn={{ onClick: () => navigate("/", { replace: true }) }}
            withDarkBg
            className={`${classes.statisticsPage} ${responsiveClasses(
                classes.tablet,
                classes.mobile
            )}`}>
            <div className={classes.header}>
                <div className={classes.side}>
                    <ShowWithAnimation delay={100}>
                        <Text preset="bigTitle" tx="Here's a quick snapshot" />
                    </ShowWithAnimation>
                    <ShowWithAnimation delay={200}>
                        <Text preset="bigTitle" tx="of your room" />
                    </ShowWithAnimation>
                </div>
                <div className={classes.side}>
                    <HeaderItem
                        id={0}
                        value={0.86}
                        title="Power Usage"
                        formatTextValue={val => val + " W"}
                    />
                    <HeaderItem
                        id={1}
                        value={0.25}
                        title="Temperature"
                        formatTextValue={val => val + " °C"}
                    />
                    <HeaderItem id={2} value={0.45} title="Humidity" />
                </div>
            </div>
            <Divider />
            <FilterSection />
            <Row>
                <Col span={12} sm={24} md={12}>
                    <ReportEmptyRoom />
                </Col>
                <Col span={12} sm={24} md={12}>
                    <BaseCard
                        animation={{ delay: 200 }}
                        sidebar={
                            <Space size={20} direction="vertical">
                                <Segmented
                                    options={[
                                        {
                                            label: "3 Months",
                                            value: "3m",
                                        },
                                        {
                                            label: "This Month",
                                            value: "1m",
                                        },
                                        {
                                            label: "This Week",
                                            value: "1w",
                                        },
                                    ]}
                                    className={classes.segmented}
                                    onChange={value => {
                                        const period = {
                                            startDate: "2024-01-01",
                                            endDate: "2024-03-01",
                                        };
                                    }}
                                />
                                <Legends
                                    legends={deviceUsageChartData.map(i => ({
                                        name: i.label,
                                        color: makeColor(
                                            deviceUsageChartData.findIndex(item => item.id === i.id)
                                        ),
                                    }))}
                                />
                            </Space>
                        }
                        className={classes.deviceUsageChart}
                        contentClassName={classes.content}>
                        <DeviceUsageChart />
                    </BaseCard>
                </Col>
                <Col span={12} sm={24} md={12}>
                    <ShowWithAnimation delay={300}>
                        <AddCard style={{ height: 300 }}>
                            <PlusOutlined />
                            <Text tx="ADD MORE CHART" />
                        </AddCard>
                    </ShowWithAnimation>
                </Col>
            </Row>
        </Screen>
    );
};

interface IPropsHeaderItem {
    value: number;
    id: number;
    title: string;
    formatTextValue?: (val: string) => string;
}
const HeaderItem: React.FC<IPropsHeaderItem> = props => {
    return (
        <ShowWithAnimation delay={props.id * 100} className={classes.headerItem}>
            <GaugeChart
                id={`chart-number-${props.id}`}
                nrOfLevels={20}
                percent={props.value}
                className={classes.gauge}
                colors={["#437b94", "#f78147"]}
                needleColor="#aaa"
                formatTextValue={props.formatTextValue}
                style={{ width: 250 }}
            />
            <Text className={classes.label} tx={props.title} />
        </ShowWithAnimation>
    );
};
