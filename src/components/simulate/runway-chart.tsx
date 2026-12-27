"use client";

import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { RunwayPoint } from "@/lib/kavach-math";

export function RunwayChart({
  data,
  incomeStopped,
}: {
  data: RunwayPoint[];
  incomeStopped: boolean;
}) {
  return (
    <div className="w-full h-[270px] sm:h-[310px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 12, left: -12, bottom: 4 }}>
          <defs>
            <linearGradient id="sageWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A9C1AE" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#A9C1AE" stopOpacity={0.08} />
            </linearGradient>
            <linearGradient id="blushWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EBCFC6" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#EBCFC6" stopOpacity={0.12} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#E4DCCD" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            axisLine={{ stroke: "#E4DCCD" }}
            tickLine={false}
            tick={{ fill: "#52625A", fontSize: 12 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#52625A", fontSize: 12 }}
            tickFormatter={(v) => `₹${v}L`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#FDFBF8",
              border: "1px solid #E4DCCD",
              borderRadius: "14px",
              boxShadow: "0 8px 24px rgba(35,48,43,0.06)",
              color: "#23302B",
              fontSize: "13px",
            }}
            formatter={(value: number, name: string) => [
              `₹${value} lakh`,
              name === "withKavach" ? "With starter cover" : "Savings alone",
            ]}
            labelFormatter={(label) => (label === "Now" ? "Starting point" : `Month ${label.replace("m", "")}`)}
          />
          <Area
            type="monotone"
            dataKey="withKavach"
            stroke="#466350"
            strokeWidth={2}
            fill="url(#sageWash)"
            name="withKavach"
            isAnimationActive={true}
            animationDuration={650}
          />
          <Area
            type="monotone"
            dataKey="withoutCover"
            stroke={incomeStopped ? "#B87A6A" : "#8FA7BB"}
            strokeWidth={2}
            fill="url(#blushWash)"
            name="withoutCover"
            isAnimationActive={true}
            animationDuration={650}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
