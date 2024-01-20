import { Col, Row } from "antd";
import classes from "./style.module.scss";
import { Statistics } from "./statistics";
import { Devices } from "./devices/devices";
import { Widgets } from "./widgets/widget";

interface IProps {}
export const ActiveRoom = () => {
    return (
        <div className={classes.activeRoom}>
            <div className={classes.container}>
                <div className={classes.header}>
                    <h2>Bed Room 1</h2>
                </div>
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
            </div>
        </div>
    );
};
