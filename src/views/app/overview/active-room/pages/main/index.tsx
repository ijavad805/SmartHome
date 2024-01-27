import { Col, Row } from "antd";
import classes from "./style.module.scss";
import { Statistics } from "./statistics";
import { Devices } from "./devices/devices";
import { Widgets } from "./widgets/widget";
import { Screen } from "components";

export const ActiveRoomMainPage = () => {
    return (
        <Screen title="Bed Room 1" withDarkBg>
            <Row>
                <Col span={16}>
                    <Widgets />
                </Col>
                <Col span={8}>
                    <Statistics />
                </Col>
            </Row>
            <h2>Devices</h2>
            <Row>
                <Col span={24}>
                    <Devices />
                </Col>
            </Row>
        </Screen>
    );
};
