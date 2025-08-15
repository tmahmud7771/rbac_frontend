"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";

const DEFAULT_DATA = [
  { name: "Desktop", value: 45, fill: "hsl(222.2 84% 55%)" },
  { name: "Mobile", value: 35, fill: "hsl(210 40% 50%)" },
  { name: "Tablet", value: 20, fill: "hsl(142.1 76.2% 36.3%)" },
];

const DEFAULT_CONFIG = {
  desktop: { label: "Desktop", color: "hsl(222.2 84% 55%)" },
  mobile: { label: "Mobile", color: "hsl(210 40% 50%)" },
  tablet: { label: "Tablet", color: "hsl(142.1 76.2% 36.3%)" },
};

export default function TrafficPieChart({
  title = "Traffic Distribution",
  description = "By device type",
  data = DEFAULT_DATA,
  config = DEFAULT_CONFIG,
  className,
  height = "h-64",
  maxWidth = "max-w-lg",
  showPercentage = true,
}) {
  // Calculate total for percentage
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className={`w-full ${maxWidth} ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg sm:text-xl">{title}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        <ChartContainer config={config} className={`${height} w-full`}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartTooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0];
                  const percentage = showPercentage
                    ? `(${((data.value / total) * 100).toFixed(1)}%)`
                    : "";

                  return (
                    <div className="bg-background border rounded-lg shadow-md p-2">
                      <p className="text-sm font-medium">
                        {data.name}: {data.value} {percentage}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <ChartLegend
              content={({ payload }) => (
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {payload.map((entry, index) => {
                    const percentage = showPercentage
                      ? ` (${((entry.payload.value / total) * 100).toFixed(
                          1
                        )}%)`
                      : "";

                    return (
                      <div key={index} className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-sm text-muted-foreground">
                          {entry.value}
                          {percentage}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
