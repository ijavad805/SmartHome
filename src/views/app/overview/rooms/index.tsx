import { RoomCard } from "components/cards";
import classes from "./style.module.scss";
import bed_room_img from "assets/images/bed_room.webp";
import bed_room_img2 from "assets/images/bed_room_2.webp";
import bed_room_img3 from "assets/images/bed_room3.webp";
import home_img from "assets/images/home.webp";
import living_room_img from "assets/images/living_room.webp";
import { useEffect, useRef, useState } from "react";
import { AddCard } from "components/cards/add-card";
import { PlusOutlined } from "@ant-design/icons";
import { useResponsive } from "helper";
import { useParallax } from "helper/useParallex";

export const roomsData = [
    { image: <img src={home_img} alt="home" />, activity: 44, light: 56, name: "Home", tmp: 18 },
    {
        image: <img src={living_room_img} alt="living room" />,
        activity: 30,
        light: 30,
        name: "Living Room",
        tmp: 18,
    },
    {
        image: <img src={bed_room_img} alt="bed room 1" />,
        activity: 2,
        light: 5,
        name: "Bed Room 1",
        tmp: 7,
    },
    {
        image: <img src={bed_room_img2} alt="bed room 2" />,
        activity: 2,
        light: 5,
        name: "Bed Room 2",
        tmp: 7,
    },
    {
        image: <img src={bed_room_img3} alt="bed room 3" />,
        activity: 10,
        light: 16,
        name: "Bed Room 3",
        tmp: 20,
    },
];
interface IProps {
    activeRoom: number;
    onChangeRoom: (ind: number) => void;
}
export const Rooms: React.FC<IProps> = props => {
    const mainDivRef = useRef<HTMLDivElement>(null);
    const addRef = useRef<HTMLDivElement>(null);
    const { responsiveClasses, isDesktop,isMobile } = useResponsive();
    useParallax({
        end: 70,
        start: 280,
        endLine: 200,
        ref: mainDivRef,
        style(progress, n) {
            return {
                height: `${n}px`,
            };
        },
    });
    useParallax({
        end: 50,
        start: 280,
        endLine: 200,
        ref: addRef,
        style(progress, n) {
            return {
                height: `${n}px`,
                "font-size": progress > 0.3 ? `10px` : "16px",
                "flex-direction": progress > 0.5 ? `row` : "column"
            };
        },
    });
    return (
        <div
            className={`${classes.rooms} ${responsiveClasses(classes.tablet, classes.mobile)}`}
            ref={mainDivRef}>
            {roomsData.map((room, index) => (
                <div
                    onClick={() => {
                        props.onChangeRoom(index);
                        if (mainDivRef.current && !isMobile) {
                            mainDivRef.current.scrollTo({
                                behavior: "smooth",
                                top: !isDesktop ? 0 : index * (314 + 20),
                                left: isDesktop ? 0 : index * (162 + 20),
                            });
                        }
                    }}
                    className={classes.item}>
                    <RoomCard
                        key={index}
                        image={room.image}
                        activity={room.activity}
                        light={room.light}
                        name={room.name}
                        tmp={room.tmp}
                        active={props.activeRoom === index}
                    />

                    <div
                        className={`${classes.activator} ${
                            props.activeRoom === index ? classes.active : ""
                        }`}
                    />
                </div>
            ))}
            <AddCard className={`${classes.addRoom}`} ref={addRef}>
                <PlusOutlined />
                <div className={classes.text}>ADD SPACE</div>
            </AddCard>
        </div>
    );
};
