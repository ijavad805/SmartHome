import { RoomCard } from "components/cards";
import { roomsData } from "../overview/rooms";
import classes from "./style.module.scss";
import { useState } from "react";
import { ArrowLeftOutlined, ArrowRightOutlined, LeftOutlined } from "@ant-design/icons";
import { DeviceCard } from "components/cards/device-card";
import { useNavigate } from "react-router-dom";
import { Screen, Text } from "components";
import { Button, DatePicker, Divider, Drawer, Form, Input } from "antd";
import { WeekDayInputs } from "components/week-day-input";
import { useResponsive } from "helper";

export const AddSchedule = () => {
    const [selectedRooms, setSelectedRooms] = useState<number[]>([]);
    const [visible, setVisible] = useState(false);
    const navigate = useNavigate();
    const { responsiveClasses } = useResponsive();

    return (
        <Screen
            title="Add Schedule"
            backBtn={{ onClick: () => navigate("/") }}
            className={`${classes.addSchedule} ${responsiveClasses(
                classes.tablet,
                classes.mobile
            )}`}>
            <Text
                tx="Implementing an efficient scheduling system for spaces and devices"
                preset="bigTitle"
                className={classes.sectionTitle}
            />
            <div className={classes.rooms}>
                {roomsData.map((room, index) => (
                    <div
                        className={`${classes.item} ${
                            selectedRooms.findIndex(i => i === index) !== -1 ? classes.active : ""
                        }`}
                        onClick={() => {
                            if (selectedRooms.findIndex(i => i === index) === -1) {
                                setSelectedRooms([...selectedRooms, index]);
                            } else {
                                setSelectedRooms(selectedRooms.filter(i => i !== index));
                            }
                        }}>
                        <RoomCard
                            key={index}
                            image={room.image}
                            name={room.name}
                            active={selectedRooms.findIndex(i => i === index) !== -1}
                        />
                    </div>
                ))}
            </div>
            <Divider />
            <Text
                className={classes.sectionTitle}
                tx={"Please set up the devices"}
                preset="bigTitle"
            />
            <div className={classes.devices}>
                <DeviceCard device="bulb" renderKey={0} active />
                <DeviceCard device="plug" renderKey={1} active />
                <DeviceCard device="speaker" renderKey={2} />
                <DeviceCard device="temp" renderKey={3} />
                <DeviceCard device="wifi" renderKey={4} />
                <DeviceCard device="camera" renderKey={5} />
                <DeviceCard device="airConditioner" renderKey={6} />
                <div className={classes.nextBtn} onClick={() => setVisible(true)}>
                    <Text tx="Click for next step" />
                    <ArrowRightOutlined />
                </div>
            </div>

            <Drawer
                open={visible}
                onClose={() => setVisible(false)}
                title={"ADD NEW SCHEDULE"}
                footer={
                    <Button type={"primary"} onClick={() => setVisible(false)}>
                        ADD SCHEDULE
                    </Button>
                }>
                <Form layout="vertical">
                    <Form.Item label={"Schedule Name"} name={"name"}>
                        <Input />
                    </Form.Item>
                    <Form.Item label={"Days"} name={"days"}>
                        <WeekDayInputs />
                    </Form.Item>
                    <Form.Item label={"Start Date"} name={"startDate"}>
                        <DatePicker.TimePicker />
                    </Form.Item>
                    <Form.Item label={"End Date"} name={"endDate"}>
                        <DatePicker.TimePicker />
                    </Form.Item>
                </Form>
            </Drawer>
        </Screen>
    );
};
