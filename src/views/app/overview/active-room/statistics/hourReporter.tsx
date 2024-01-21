import { ResponsiveLine } from "@nivo/line";
import hourReporterData from "data/hourReporterData";
import { useState } from "react";

export const HourReporter = () => {
    return (
        <ResponsiveLine
            data={hourReporterData.usages}
            margin={{ top: 10, right: 0, bottom: 50, left: 0 }}
            xScale={{ type: "point" }}
            yScale={{
                type: "linear",
                min: "auto",
                max: "auto",
                reverse: false,
            }}
            axisTop={null}
            axisRight={null}
            curve="cardinal"
            enableGridX={false}
            enableGridY={false}
            colors={{
                scheme: "nivo",
            }}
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
        
                    const roomEmptyAreas = hourReporterData.roomEmpty.map((period) => {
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
