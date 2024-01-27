import classes from "./style.module.scss";

interface IProps {
    tx: string;
    preset?: keyof typeof $presets;
    className?: string;
}

export const Text: React.FC<IProps> = props => {
    return (
        <div
            className={`${$presets[props.preset ? props.preset : "default"].join(" ")} ${
                props.className
            }`}>
            {props.tx}
        </div>
    );
};

const $presets = {
    default: [classes.text],
    bigTitle: [classes.text, classes.xxl],
    header: [classes.text, classes.xl],
    subHeader: [classes.text, classes.l],
    label: [classes.text, classes.bold],
};
export default Text;
