import React from "react";
import { ResponsiveBar } from "@nivo/bar";
import { weeklyUsageData } from "data/weeklyUsageData";
import { useResponsive } from "helper";

const WeeklyUsage = () => {
    const { isDesktop } = useResponsive();
    return (
        <ResponsiveBar
            data={weeklyUsageData}
            keys={["usage"]}
            indexBy="day"
            margin={{ top: 10, right: 0, bottom: 50, left: 0 }}
            padding={0.3}
            indexScale={{ type: "band", round: true }}
            colors={() => "#0f2936"}
            borderColor={{
                from: "color",
                modifiers: [["darker", 1.6]],
            }}
            axisTop={null}
            axisRight={null}
            enableGridY={false}
            labelSkipWidth={12}
            labelSkipHeight={12}
            axisBottom={{
                tickRotation: isDesktop ? 0 : 90,
                tickSize: 0.3,
            }}
            barComponent={props => {
                const { bar } = props;
                return (
                    <g>
                        {/* Dot at the bottom */}
                        <circle
                            cx={bar.x + bar.width / 2}
                            cy={bar.y + bar.height - 10}
                            r={5}
                            fill="#0f2936"
                        />
                        {/* Bar - Main background */}
                        <rect
                            x={bar.x}
                            y={0}
                            width={bar.width}
                            height={bar.y + bar.height - 20}
                            fill="#0f2936"
                            stroke="#0f2936"
                            rx={8} // Adjust this value for the horizontal radius
                            ry={8} // Adjust this value for the vertical radius
                        />
                        {/* Bar - Overlay */}
                        <rect
                            x={bar.x}
                            y={bar.y}
                            width={bar.width}
                            height={bar.height - 20}
                            fill="rgb(100, 210, 217)"
                            stroke="#0f2936"
                            rx={8} // Adjust this value for the horizontal radius
                            ry={8} // Adjust this value for the vertical radius
                        />
                        {/* Label */}
                    </g>
                );
            }}
            labelTextColor={{
                from: "color",
                modifiers: [["brighter", 0.8]],
            }}
            barAriaLabel={e => e.id + ": " + e.formattedValue + " in country: " + e.indexValue}
        />
    );
};

export default WeeklyUsage;
