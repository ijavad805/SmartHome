import { Text } from "components/text";
import classes from "./style.module.scss";
import { Flex, Space } from "antd";

interface ILegend {
    name: string;
    color: string;
}

interface IProps {
    legends: ILegend[];
}
export const Legends: React.FC<IProps> = props => {
    return (
        <Space size={20} wrap className={classes.legends}>
            {props.legends.map(item => (
                <Legend name={item.name} color={item.color} />
            ))}
        </Space>
    );
};

const Legend: React.FC<ILegend> = props => {
    return (
        <div className={classes.legend}>
            <div className={classes.cub} style={{ background: props.color }} />
            <Text tx={props.name} />
        </div>
    );
};
