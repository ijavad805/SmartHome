const getRandomNumber = () => Math.floor(Math.random() * 101);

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
      color: "blue",
      data: [
        { x: "07:00", y: getRandomNumber() },
        { x: "08:00", y: getRandomNumber() },
        { x: "09:00", y: getRandomNumber() },
        { x: "10:00", y: getRandomNumber() },
        { x: "11:00", y: getRandomNumber() },
        { x: "12:00", y: getRandomNumber() },
        { x: "13:00", y: getRandomNumber() },
      ],
    },
    {
      id: "lights",
      color: "red",
      data: [
        { x: "07:00", y: getRandomNumber() },
        { x: "08:00", y: getRandomNumber() },
        { x: "09:00", y: getRandomNumber() },
        { x: "10:00", y: getRandomNumber() },
        { x: "11:00", y: getRandomNumber() },
        { x: "12:00", y: getRandomNumber() },
        { x: "13:00", y: getRandomNumber() },
      ],
    },
    {
      id: "camera",
      color: "green",
      data: [
        { x: "07:00", y: getRandomNumber() },
        { x: "08:00", y: getRandomNumber() },
        { x: "09:00", y: getRandomNumber() },
        { x: "10:00", y: getRandomNumber() },
        { x: "11:00", y: getRandomNumber() },
        { x: "12:00", y: getRandomNumber() },
        { x: "13:00", y: getRandomNumber() },
      ],
    },
    {
      id: "temperature",
      color: "orange",
      data: [
        { x: "07:00", y: getRandomNumber() },
        { x: "08:00", y: getRandomNumber() },
        { x: "09:00", y: getRandomNumber() },
        { x: "10:00", y: getRandomNumber() },
        { x: "11:00", y: getRandomNumber() },
        { x: "12:00", y: getRandomNumber() },
        { x: "13:00", y: getRandomNumber() },
      ],
    },
    {
      id: "outlets",
      color: "purple",
      data: [
        { x: "07:00", y: getRandomNumber() },
        { x: "08:00", y: getRandomNumber() },
        { x: "09:00", y: getRandomNumber() },
        { x: "10:00", y: getRandomNumber() },
        { x: "11:00", y: getRandomNumber() },
        { x: "12:00", y: getRandomNumber() },
        { x: "13:00", y: getRandomNumber() },
      ],
    },
  ],
};

export default hourReporterData;
