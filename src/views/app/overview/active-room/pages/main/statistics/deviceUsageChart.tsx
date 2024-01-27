import { ResponsivePie } from "@nivo/pie";
import { deviceUsageChartData } from "data/deviceUsageChartData";
import makeColor from "helper/makeColor";

interface IProps {
    withLegends?: boolean;
}
const DeviceUsageChart: React.FC<IProps> = (props) => {
    return (
        <ResponsivePie
            data={deviceUsageChartData}
            margin={{ top: 10, right: 20, bottom: 30, left: 20 }}
            innerRadius={0.7}
            padAngle={1}
            cornerRadius={5}
            activeOuterRadiusOffset={8}
            borderWidth={1}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="#fff"
            arcLinkLabelsThickness={2}
            arcLinkLabelsColor={{ from: "color" }}
            arcLabelsSkipAngle={10}
            arcLabelsTextColor={"#000"}
            enableArcLinkLabels={false}
            colors={val => makeColor(deviceUsageChartData.findIndex(i => i.id === val.id))}
        />
    );
};

export default DeviceUsageChart;
