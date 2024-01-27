import makeColor from "helper/makeColor";

const getRandomNumber = () => Math.floor(Math.random() * 2);

const hourDataMaker = (start: number, end: number) => {
    const tmp = [];
    for (let index = start; index < end; index++) {
        tmp.push({ x: `${index >= 10 ? index : `0${index}`}:00`, y: getRandomNumber() });
    }

    return tmp;
};
const hourReporterData = {
    roomEmpty: [
        {
            start: "10:00",
            end: "12:00",
        },
        {
            start: "07:00",
            end: "08:00",
        },
    ],
    usages: [
        {
            id: "wifi",
            color: makeColor(1),
            data: hourDataMaker(7, 15),
        },
        {
            id: "lights",
            color: makeColor(2),
            data: hourDataMaker(7, 15),
        },
        {
            id: "camera",
            color: makeColor(3),
            data: hourDataMaker(7, 15),
        },
        {
            id: "temperature",
            color: makeColor(4),
            data: hourDataMaker(7, 15),
        },
        {
            id: "outlets",
            color: makeColor(5),
            data: hourDataMaker(7, 15),
        },
    ],
};
const hourReporterDataWholeDay = {
    roomEmpty: [
        {
            start: "10:00",
            end: "12:00",
        },
        {
            start: "07:00",
            end: "08:00",
        },
    ],
    usages: [
        {
            id: "wifi",
            color: makeColor(1),
            data: hourDataMaker(0, 24),
        },
        {
            id: "lights",
            color: makeColor(2),
            data: hourDataMaker(0, 24),
        },
        {
            id: "camera",
            color: makeColor(3),
            data: hourDataMaker(0, 24),
        },
        {
            id: "temperature",
            color: makeColor(4),
            data: hourDataMaker(0, 24),
        },
        {
            id: "outlets",
            color: makeColor(5),
            data: hourDataMaker(0, 24),
        },
    ],
};
export { hourReporterData, hourReporterDataWholeDay };
