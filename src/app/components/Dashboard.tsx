import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import SpeedIcon from "@mui/icons-material/Speed";

import StatCard from "./StatCard";
import SensorTable from "./SensorTable";
import {
  Device,
  SensorReading,
  ProductionEntry,
  generateInitialDevices,
  randomizeStatuses,
  generateSensorReading,
  generateProductionData,
  computeKpis,
} from "../utils/mockData";

const CHART_STYLE = {
  background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 2,
  p: 3,
};

export default function Dashboard() {
  const [devices, setDevices] = useState<Device[]>(generateInitialDevices);
  const [sensorHistory, setSensorHistory] = useState<SensorReading[]>([]);
  const [production, setProduction] = useState<ProductionEntry[]>(generateProductionData);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");

  // Sensor readings every 2 seconds
  useEffect(() => {
    const tick = () => {
      const reading = generateSensorReading();
      setSensorHistory((prev) => {
        const next = [...prev, reading];
        return next.length > 20 ? next.slice(-20) : next;
      });
      // Update production data occasionally
      setProduction(generateProductionData());
    };
    tick();
    const id = setInterval(tick, 2000);
    return () => clearInterval(id);
  }, []);

  // Status randomization every 5 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setDevices((prev) => {
        const updated = randomizeStatuses(prev);
        const critical = updated.find((d) => d.temperature > 80);
        if (critical) {
          setSnackMsg(`⚠ Critical temperature threshold exceeded on ${critical.name} (${critical.temperature.toFixed(1)}°C)!`);
          setSnackOpen(true);
        }
        return updated;
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, enabled: !d.enabled, status: !d.enabled ? "Running" : "Offline" }
          : d
      )
    );
  }, []);

  const kpis = computeKpis(devices);

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* KPI Cards */}
      <Grid container spacing={2.5} mb={3}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Total Equipment"
            value={kpis.total}
            icon={PrecisionManufacturingIcon}
            color="#448aff"
            trend="All registered devices"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Active Units"
            value={kpis.active}
            icon={CheckCircleOutlineIcon}
            color="#69f0ae"
            trend={`${kpis.total - kpis.active} inactive`}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="Critical Temperature"
            value={kpis.maxTemp}
            unit="°C"
            icon={ThermostatIcon}
            color={kpis.maxTemp > 80 ? "#ff5252" : "#ffab40"}
            trend={kpis.maxTemp > 80 ? "⚠ Above threshold" : "Within safe range"}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <StatCard
            title="System Efficiency"
            value={kpis.efficiency}
            unit="%"
            icon={SpeedIcon}
            color="#ea80fc"
            trend="Computed from active ratio"
          />
        </Grid>
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={2.5} mb={3}>
        {/* Line Chart */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper sx={CHART_STYLE} elevation={0}>
            <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>
              Sensor Telemetry
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", display: "block", mb: 2 }}>
              Temperature & Pressure — live feed (last 20 readings)
            </Typography>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={sensorHistory} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="time" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} interval="preserveStartEnd" />
                <YAxis yAxisId="temp" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} domain={[30, 110]} />
                <YAxis yAxisId="pressure" orientation="right" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} domain={[0, 6]} />
                <Tooltip
                  contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8eaf6" }}
                  labelStyle={{ color: "rgba(255,255,255,0.5)" }}
                />
                <Legend wrapperStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }} />
                <Line yAxisId="temp" type="monotone" dataKey="temperature" stroke="#ff6b6b" strokeWidth={2} dot={false} name="Temp (°C)" isAnimationActive={false} />
                <Line yAxisId="pressure" type="monotone" dataKey="pressure" stroke="#448aff" strokeWidth={2} dot={false} name="Pressure (bar)" isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Bar Chart */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper sx={CHART_STYLE} elevation={0}>
            <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>
              Hourly Production Output
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", display: "block", mb: 2 }}>
              Units produced per hour
            </Typography>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={production} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="hour" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} domain={[0, 350]} />
                <Tooltip
                  contentStyle={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#e8eaf6" }}
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                />
                <Bar dataKey="output" fill="#69f0ae" radius={[4, 4, 0, 0]} name="Output (units)" maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Equipment Table */}
      <SensorTable devices={devices} onToggle={handleToggle} />

      {/* Critical Temperature Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={5000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackOpen(false)}
          severity="error"
          variant="filled"
          sx={{ minWidth: 320 }}
        >
          {snackMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
