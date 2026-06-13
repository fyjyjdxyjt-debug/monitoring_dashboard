import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { generateSensorReading, generateProductionData } from "../utils/mockData";

const CHART_PAPER = {
  background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 2,
  p: 3,
};

const STATUS_PIE = [
  { name: "Running", value: 5, color: "#69f0ae" },
  { name: "Warning", value: 2, color: "#ffab40" },
  { name: "Offline", value: 1, color: "#ff5252" },
];

const RADAR_DATA = [
  { metric: "Throughput", value: 88 },
  { metric: "Uptime", value: 92 },
  { metric: "Efficiency", value: 76 },
  { metric: "Safety", value: 95 },
  { metric: "Quality", value: 83 },
  { metric: "Capacity", value: 71 },
];

export default function AnalyticsPage() {
  const [sensorHistory, setSensorHistory] = useState(() =>
    Array.from({ length: 15 }, () => generateSensorReading())
  );
  const [production, setProduction] = useState(generateProductionData);
  const [weeklyData] = useState(() =>
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => ({
      day,
      efficiency: 70 + Math.floor(Math.random() * 25),
      output: 1400 + Math.floor(Math.random() * 600),
      downtime: Math.floor(Math.random() * 60),
    }))
  );

  useEffect(() => {
    const id = setInterval(() => {
      setSensorHistory((prev) => {
        const next = [...prev, generateSensorReading()];
        return next.slice(-20);
      });
      setProduction(generateProductionData());
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const avgTemp =
    sensorHistory.length > 0
      ? (sensorHistory.reduce((s, r) => s + r.temperature, 0) / sensorHistory.length).toFixed(1)
      : "—";
  const avgPressure =
    sensorHistory.length > 0
      ? (sensorHistory.reduce((s, r) => s + r.pressure, 0) / sensorHistory.length).toFixed(2)
      : "—";
  const totalOutput = production.reduce((s, p) => s + p.output, 0);

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Summary KPI row */}
      <Grid container spacing={2} mb={3}>
        {[
          { label: "Avg Temperature", value: `${avgTemp}°C`, color: "#ff6b6b" },
          { label: "Avg Pressure", value: `${avgPressure} bar`, color: "#448aff" },
          { label: "Today's Output", value: `${totalOutput.toLocaleString()} u`, color: "#69f0ae" },
          { label: "Fleet Uptime", value: "91.4%", color: "#ea80fc" },
        ].map((kpi) => (
          <Grid key={kpi.label} size={{ xs: 6, md: 3 }}>
            <Card
              sx={{
                background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 2,
                position: "relative",
                overflow: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0, left: 0, right: 0,
                  height: "3px",
                  background: kpi.color,
                },
              }}
            >
              <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>
                  {kpi.label}
                </Typography>
                <Typography variant="h5" sx={{ color: kpi.color, fontWeight: 700, mt: 0.5 }}>
                  {kpi.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={2.5} mb={2.5}>
        {/* Area chart — temperature trend */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={CHART_PAPER} elevation={0}>
            <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>Temperature Trend</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", display: "block", mb: 2 }}>
              Live rolling sensor feed — last 20 readings
            </Typography>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={sensorHistory} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <defs>
                  <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff6b6b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ff6b6b" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="pressGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#448aff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#448aff" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} interval="preserveStartEnd" />
                <YAxis yAxisId="temp" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} domain={[30, 110]} />
                <YAxis yAxisId="pressure" orientation="right" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} domain={[0, 6]} />
                <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8eaf6" }} />
                <Legend wrapperStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                <Area yAxisId="temp" type="monotone" dataKey="temperature" stroke="#ff6b6b" fill="url(#tempGrad)" strokeWidth={2} dot={false} name="Temp (°C)" isAnimationActive={false} />
                <Area yAxisId="pressure" type="monotone" dataKey="pressure" stroke="#448aff" fill="url(#pressGrad)" strokeWidth={2} dot={false} name="Pressure (bar)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Pie — fleet status */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ ...CHART_PAPER, height: "100%" }} elevation={0}>
            <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>Fleet Status</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", display: "block", mb: 2 }}>
              Device distribution
            </Typography>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={STATUS_PIE} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {STATUS_PIE.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8eaf6" }} />
              </PieChart>
            </ResponsiveContainer>
            <Box mt={1}>
              {STATUS_PIE.map((s) => (
                <Box key={s.name} display="flex" justifyContent="space-between" alignItems="center" py={0.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: s.color }} />
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>{s.name}</Typography>
                  </Box>
                  <Typography variant="caption" sx={{ color: "#fff", fontWeight: 600 }}>{s.value}</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={2.5}>
        {/* Weekly output bar */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper sx={CHART_PAPER} elevation={0}>
            <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>Weekly Production vs Efficiency</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", display: "block", mb: 2 }}>
              7-day overview
            </Typography>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 11 }} />
                <YAxis yAxisId="output" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
                <YAxis yAxisId="eff" orientation="right" domain={[0, 100]} tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
                <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8eaf6" }} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Legend wrapperStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                <Bar yAxisId="output" dataKey="output" fill="#448aff" radius={[4, 4, 0, 0]} name="Output (units)" maxBarSize={28} />
                <Line yAxisId="eff" type="monotone" dataKey="efficiency" stroke="#ea80fc" strokeWidth={2} dot={{ fill: "#ea80fc", r: 3 }} name="Efficiency (%)" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Radar */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Paper sx={CHART_PAPER} elevation={0}>
            <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>Performance Radar</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", display: "block", mb: 2 }}>
              Multi-dimensional KPI overview
            </Typography>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={RADAR_DATA} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} />
                <Radar name="KPI" dataKey="value" stroke="#69f0ae" fill="#69f0ae" fillOpacity={0.18} />
                <Tooltip contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8eaf6" }} />
              </RadarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
