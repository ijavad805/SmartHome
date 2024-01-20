const makeColor = (key: number) => {
    let red = 100;
    let green = 230 - key * 20;
    let blue = 217;

    if (green < 0) {
        green += 230;
    }

    return `rgb(${red},${green},${blue})`;
};
export default makeColor;
