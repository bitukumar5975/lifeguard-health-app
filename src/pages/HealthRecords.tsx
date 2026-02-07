import { useState } from "react";
import {
  FileText,
  Heart,
  Activity,
  Droplets,
  TrendingUp,
  Upload,
  ArrowLeft,
  Calendar,
  Image,
  FileDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const bpData = [
  { month: "Jan", systolic: 120, diastolic: 80 },
  { month: "Feb", systolic: 118, diastolic: 78 },
  { month: "Mar", systolic: 125, diastolic: 82 },
  { month: "Apr", systolic: 122, diastolic: 80 },
  { month: "May", systolic: 119, diastolic: 79 },
  { month: "Jun", systolic: 121, diastolic: 81 },
];

const sugarData = [
  { month: "Jan", fasting: 95, pp: 140 },
  { month: "Feb", fasting: 100, pp: 145 },
  { month: "Mar", fasting: 92, pp: 135 },
  { month: "Apr", fasting: 98, pp: 138 },
  { month: "May", fasting: 105, pp: 150 },
  { month: "Jun", fasting: 110, pp: 148 },
];

const weightData = [
  { month: "Jan", weight: 74 },
  { month: "Feb", weight: 73.5 },
  { month: "Mar", weight: 73 },
  { month: "Apr", weight: 72.5 },
  { month: "May", weight: 72 },
  { month: "Jun", weight: 71.8 },
];

const healthTimeline = [
  {
    year: "2024",
    events: [
      { condition: "Mild Asthma", type: "Disease", date: "Mar 2024" },
      { condition: "Blood Test Report", type: "Report", date: "Jan 2024" },
    ],
  },
  {
    year: "2023",
    events: [
      { condition: "Appendectomy", type: "Surgery", date: "Nov 2023" },
      { condition: "Annual Checkup", type: "Report", date: "Jun 2023" },
    ],
  },
  {
    year: "2022",
    events: [
      { condition: "Dengue Fever", type: "Disease", date: "Aug 2022" },
      { condition: "Chest X-Ray", type: "Report", date: "Feb 2022" },
    ],
  },
];

type ChartTab = "bp" | "sugar" | "weight";

const HealthRecords = () => {
  const navigate = useNavigate();
  const [activeChart, setActiveChart] = useState<ChartTab>("bp");

  const chartTabs: { key: ChartTab; label: string; icon: typeof Heart }[] = [
    { key: "bp", label: "BP", icon: Heart },
    { key: "sugar", label: "Sugar", icon: Droplets },
    { key: "weight", label: "Weight", icon: TrendingUp },
  ];

  return (
    <div className="px-5 pt-6 pb-4 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-foreground">Health Records</h1>
          <p className="text-sm text-muted-foreground">Lifetime health history</p>
        </div>
        <Button size="sm" variant="outline-primary">
          <Upload className="w-4 h-4 mr-1" /> Upload
        </Button>
      </div>

      {/* Chart Section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-4 shadow-card border border-border mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Health Trends
          </h2>
          <div className="flex bg-muted rounded-lg p-0.5">
            {chartTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveChart(tab.key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeChart === tab.key
                    ? "gradient-primary text-primary-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            {activeChart === "bp" ? (
              <LineChart data={bpData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="systolic"
                  stroke="hsl(var(--emergency))"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Systolic"
                />
                <Line
                  type="monotone"
                  dataKey="diastolic"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Diastolic"
                />
              </LineChart>
            ) : activeChart === "sugar" ? (
              <LineChart data={sugarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="fasting"
                  stroke="hsl(var(--info))"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Fasting"
                />
                <Line
                  type="monotone"
                  dataKey="pp"
                  stroke="hsl(var(--warning))"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Post Prandial"
                />
              </LineChart>
            ) : (
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  name="Weight (kg)"
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Timeline */}
      <div>
        <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" /> Health Timeline
        </h2>

        <div className="space-y-5">
          {healthTimeline.map((yearGroup) => (
            <div key={yearGroup.year}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-bold gradient-primary text-primary-foreground px-3 py-1 rounded-full">
                  {yearGroup.year}
                </span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <div className="space-y-2 pl-2">
                {yearGroup.events.map((event, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-card rounded-xl p-3.5 shadow-card border border-border flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      {event.type === "Report" ? (
                        <FileText className="w-5 h-5 text-primary" />
                      ) : event.type === "Surgery" ? (
                        <Activity className="w-5 h-5 text-emergency" />
                      ) : (
                        <Heart className="w-5 h-5 text-warning" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {event.condition}
                      </p>
                      <p className="text-xs text-muted-foreground">{event.date}</p>
                    </div>
                    <StatusBadge
                      status={
                        event.type === "Report"
                          ? "completed"
                          : event.type === "Surgery"
                          ? "emergency"
                          : "pending"
                      }
                      label={event.type}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthRecords;
