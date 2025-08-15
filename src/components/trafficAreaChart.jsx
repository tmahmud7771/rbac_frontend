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
import {
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const DEFAULT_DATA = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
];

const DEFAULT_CONFIG = {
  desktop: { label: "Desktop", color: "hsl(222.2 84% 55%)" },
  mobile: { label: "Mobile", color: "hsl(210 40% 50%)" },
};

export default function TrafficAreaChart({
  title = "Traffic",
  description = "Last 5 days",
  data = DEFAULT_DATA,
  config = DEFAULT_CONFIG,
  className,
  height = "h-64", // Allow customizable height
  maxWidth = "max-w-4xl", // Add max width constraint
}) {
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
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 10,
              bottom: 10,
            }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => {
                // Format date for better mobile display
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip content={<ChartTooltipContent config={config} />} />
            <Area
              dataKey="desktop"
              type="natural"
              fill="var(--color-desktop)"
              stroke="var(--color-desktop)"
              fillOpacity={0.2}
              strokeWidth={2}
              name="desktop"
            />
            <Area
              dataKey="mobile"
              type="natural"
              fill="var(--color-mobile)"
              stroke="var(--color-mobile)"
              fillOpacity={0.2}
              strokeWidth={2}
              name="mobile"
            />
            <ChartLegend
              content={<ChartLegendContent />}
              wrapperStyle={{ paddingTop: "20px" }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
