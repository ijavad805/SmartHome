import { ResponsiveLine } from "@nivo/line";
import { hourReporterData, hourReporterDataWholeDay } from "data/hourReporterData";
import { useResponsive } from "helper";
import { useState } from "react";

interface IProps {
    wholeDay?: boolean;
}
export const HourReporter: React.FC<IProps> = props => {
    const { isDesktop } = useResponsive();
    return (
        <ResponsiveLine
            data={props.wholeDay ? hourReporterDataWholeDay.usages : hourReporterData.usages}
            margin={{ top: 10, right: 0, bottom: 50, left: 0 }}
            xScale={{ type: "point" }}
            yScale={{
                type: "linear",
                min: "auto",
                max: "auto",
                reverse: false,
                stacked: true,
            }}
            axisTop={null}
            axisRight={null}
            axisBottom={{
                tickRotation: props.wholeDay ? 45 : isDesktop ? 15 : 45,
                tickSize: 0.7,
            }}
            curve="basis"
            enableGridX={false}
            enableGridY={false}
            colors={item => item.color}
            enablePoints={false}
            pointSize={10}
            pointColor={{ theme: "background" }}
            pointBorderWidth={2}
            pointBorderColor={{ from: "serieColor", modifiers: [] }}
            enablePointLabel={true}
            pointLabelYOffset={-4}
            isInteractive={true}
            defs={[
                {
                    colors: [
                        {
                            color: "inherit",
                            offset: 0,
                        },
                        {
                            color: "inherit",
                            offset: 100,
                            opacity: 0,
                        },
                    ],
                    id: "gradientA",
                    type: "linearGradient",
                },
            ]}
            fill={[
                {
                    id: "gradientA",
                    match: "*",
                },
            ]}
            theme={{
                tooltip: {
                    container: {
                        color: "white", // Set the label color to white
                    },
                },
                labels: {
                    text: {
                        color: "white",
                    },
                },
            }}
            layers={[
                "lines",
                "axes",
                "areas",
                "points",
                props => {
                    const { xScale } = props;

                    const roomEmptyAreas = hourReporterData.roomEmpty.map(period => {
                        const startX = (xScale as any)(period.start);
                        const endX = (xScale as any)(period.end);

                        return (
                            <rect
                                key={`room-empty-${startX}-${endX}`}
                                x={startX}
                                y={0}
                                width={endX - startX}
                                height={"80%"}
                                fill="var(--color-5)"
                                opacity={0.3}
                            />
                        );
                    });

                    return <g>{roomEmptyAreas}</g>;
                },
            ]}
        />
    );
};
