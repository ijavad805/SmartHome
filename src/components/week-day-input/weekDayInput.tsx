import { Button, Flex, Space } from "antd";
import classes from "./style.module.scss";

interface IProps {
    value?: number[];
    onChange?: (val: number[]) => void;
}
const days = ["Mon", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
export const WeekDayInputs: React.FC<IProps> = ({ value = [], ...props }) => {
    console.log(value);

    return (
        <Space size={10} wrap>
            {days.map((day, index) => (
                <WeekDayItem
                    active={value.includes(index)}
                    onClick={() => {
                        if (value.includes(index)) {
                            props.onChange && props.onChange(value.filter(i => i !== index));
                        } else {
                            props.onChange && props.onChange([...value, index]);
                        }
                    }}
                    name={day}
                />
            ))}
        </Space>
    );
};

interface IItemProps {
    name: string;
    active: boolean;
    onClick: () => void;
}
const WeekDayItem: React.FC<IItemProps> = props => {
    return <Button type={props.active ? "primary" : "dashed"} onClick={props.onClick}>{props.name}</Button>;
};
