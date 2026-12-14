"use client";
import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import { useTimeline } from "@/context/TimelineContext";

const COLORS = {
  Text: "#7E35E1",
  Call: "#244D3F",
  Video: "#37A163",
};

export default function Stats() {
  const { entries } = useTimeline();

  // count how many of each interaction type we have
  const data = [
    { name: "Text", value: entries.filter((e) => e.type === "text").length, fill: COLORS.Text },
    { name: "Call", value: entries.filter((e) => e.type === "call").length, fill: COLORS.Call },
    { name: "Video", value: entries.filter((e) => e.type === "video").length, fill: COLORS.Video },
  ];

  const hasData = entries.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-20">
      <h1 className="text-3xl md:text-5xl font-bold text-[#1F2937]">Friendship Analytics</h1>

      <div className="mt-6 bg-white rounded-lg shadow-sm p-6 md:p-8">
        <h2 className="text-xl font-medium text-[#244D3F]">By Interaction Type</h2>

        {hasData ? (
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="65%"
                  outerRadius="85%"
                  paddingAngle={5}
                  cornerRadius={8}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-[#64748B] py-24">No interactions yet.</p>
        )}

        {/* Legend */}
        <div className="mt-4 flex justify-center gap-6">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-1 text-sm text-[#718096]">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[item.name] }}></span>
              {item.name} ({item.value})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
