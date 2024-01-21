import { RoomCard } from "components/cards";
import { roomsData } from "../overview/rooms";
import classes from "./style.module.scss";
import { useState } from "react";
import { ArrowLeftOutlined, LeftOutlined } from "@ant-design/icons";
import { DeviceCard } from "components/cards/device-card";
import {useNavigate} from "react-router-dom";

export const AddSchedule = () => {
    const [selectedRooms, setSelectedRooms] = useState<number[]>([]);
    const navigate = useNavigate();

    return (
        <div className={classes.addSchedule}>
            <div className={classes.header}>
                <div className={classes.backBtn} onClick={() => navigate("/")}>
                    <ArrowLeftOutlined />
                    <span>Back</span>
                </div>
            </div>
            <h2 className={classes.sectionTitle}>Please Select rooms</h2>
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
            <h2 className={classes.sectionTitle}>Please set up the devices:</h2>
            <div className={classes.devices}>
                <DeviceCard device="bulb" renderKey={0} active />
                <DeviceCard device="plug" renderKey={1} active />
                <DeviceCard device="speaker" renderKey={2} />
                <DeviceCard device="temp" renderKey={3} />
                <DeviceCard device="wifi" renderKey={4} />
                <DeviceCard device="camera" renderKey={5} />
                <DeviceCard device="airConditioner" renderKey={6} />
            </div>
        </div>
    );
};
