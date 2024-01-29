import { Col, Row } from "antd";
import classes from "./style.module.scss";
import { Statistics } from "./statistics";
import { Devices } from "./devices/devices";
import { Widgets } from "./widgets/widget";
import { Screen, Text } from "components";

export const ActiveRoomMainPage = () => {
    return (
        <Screen title="Bed Room 1" withDarkBg>
            <Row>
                <Col span={16} sm={24} xs={24} md={16}>
                    <Widgets />
                </Col>
                <Col span={8} sm={24} xs={24} md={8}>
                    <Statistics />
                </Col>
            </Row>
            <Text tx="Devices" preset="header" />
            <Row>
                <Col span={24}>
                    <Devices />
                </Col>
            </Row>
        </Screen>
    );
};
