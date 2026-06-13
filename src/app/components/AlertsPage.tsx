import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Card,
  CardContent,
  Chip,
  IconButton,
  Divider,
  Button,
  Tooltip,
  Badge,
} from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { generateInitialDevices, randomizeStatuses } from "../utils/mockData";

type AlertSeverity = "critical" | "warning" | "info" | "resolved";

interface AlertEntry {
  id: string;
  device: string;
  deviceId: string;
  message: string;
  severity: AlertSeverity;
  timestamp: Date;
  acknowledged: boolean;
}

const SEV_CONFIG: Record<AlertSeverity, { color: string; icon: React.ReactNode; label: string; chipColor: "error" | "warning" | "info" | "success" }> = {
  critical: { color: "#ff5252", icon: <ErrorOutlineIcon />, label: "Critical", chipColor: "error" },
  warning: { color: "#ffab40", icon: <WarningAmberIcon />, label: "Warning", chipColor: "warning" },
  info: { color: "#448aff", icon: <InfoOutlinedIcon />, label: "Info", chipColor: "info" },
  resolved: { color: "#69f0ae", icon: <CheckCircleOutlineIcon />, label: "Resolved", chipColor: "success" },
};

let alertCounter = 100;
function makeId() { return `ALT-${++alertCounter}`; }

function generateAlertsFromDevices(devices: ReturnType<typeof generateInitialDevices>): AlertEntry[] {
  const alerts: AlertEntry[] = [];
  devices.forEach((d) => {
    if (d.temperature > 80) {
      alerts.push({
        id: makeId(),
        device: d.name,
        deviceId: d.id,
        message: `Temperature critical: ${d.temperature.toFixed(1)}°C — exceeds 80°C threshold`,
        severity: "critical",
        timestamp: new Date(),
        acknowledged: false,
      });
    } else if (d.status === "Warning") {
      alerts.push({
        id: makeId(),
        device: d.name,
        deviceId: d.id,
        message: `Device in warning state — degraded performance detected`,
        severity: "warning",
        timestamp: new Date(),
        acknowledged: false,
      });
    } else if (d.status === "Offline") {
      alerts.push({
        id: makeId(),
        device: d.name,
        deviceId: d.id,
        message: `Device offline — connectivity or power failure`,
        severity: "info",
        timestamp: new Date(),
        acknowledged: false,
      });
    }
  });
  return alerts;
}

const SEED_ALERTS: AlertEntry[] = [
  {
    id: "ALT-001",
    device: "Compressor Unit A1",
    deviceId: "DEV-001",
    message: "Temperature critical: 87.3°C — exceeds 80°C threshold",
    severity: "critical",
    timestamp: new Date(Date.now() - 120000),
    acknowledged: false,
  },
  {
    id: "ALT-002",
    device: "Heat Exchanger B2",
    deviceId: "DEV-002",
    message: "Pressure fluctuation detected — 4.8 bar (nominal: 3.0–4.2 bar)",
    severity: "warning",
    timestamp: new Date(Date.now() - 310000),
    acknowledged: false,
  },
  {
    id: "ALT-003",
    device: "Cooling Tower E5",
    deviceId: "DEV-005",
    message: "Maintenance window due — scheduled service overdue by 3 days",
    severity: "info",
    timestamp: new Date(Date.now() - 900000),
    acknowledged: true,
  },
  {
    id: "ALT-004",
    device: "Filter Array H8",
    deviceId: "DEV-008",
    message: "Device restored to normal operation",
    severity: "resolved",
    timestamp: new Date(Date.now() - 1800000),
    acknowledged: true,
  },
];

function timeAgo(date: Date) {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  return `${Math.floor(mins / 60)}h ago`;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertEntry[]>(SEED_ALERTS);
  const [filter, setFilter] = useState<"all" | AlertSeverity>("all");

  useEffect(() => {
    const id = setInterval(() => {
      const devices = randomizeStatuses(generateInitialDevices());
      const newAlerts = generateAlertsFromDevices(devices).slice(0, 2);
      if (newAlerts.length > 0) {
        setAlerts((prev) => [...newAlerts, ...prev].slice(0, 50));
      }
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const acknowledge = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
  };

  const dismiss = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const clearAll = () => {
    setAlerts((prev) => prev.filter((a) => !a.acknowledged));
  };

  const filtered = filter === "all" ? alerts : alerts.filter((a) => a.severity === filter);

  const counts = {
    critical: alerts.filter((a) => a.severity === "critical" && !a.acknowledged).length,
    warning: alerts.filter((a) => a.severity === "warning" && !a.acknowledged).length,
    info: alerts.filter((a) => a.severity === "info" && !a.acknowledged).length,
    resolved: alerts.filter((a) => a.severity === "resolved").length,
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Summary cards */}
      <Grid container spacing={2} mb={3}>
        {(["critical", "warning", "info", "resolved"] as AlertSeverity[]).map((s) => {
          const cfg = SEV_CONFIG[s];
          return (
            <Grid key={s} size={{ xs: 6, md: 3 }}>
              <Card
                onClick={() => setFilter((prev) => (prev === s ? "all" : s))}
                sx={{
                  background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 2,
                  cursor: "pointer",
                  outline: filter === s ? `2px solid ${cfg.color}` : "none",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: "3px",
                    background: cfg.color,
                  },
                }}
              >
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>
                      {cfg.label}
                    </Typography>
                    <Box sx={{ color: cfg.color, display: "flex" }}>{cfg.icon}</Box>
                  </Box>
                  <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700 }}>
                    {counts[s]}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Toolbar */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1}>
        <Box display="flex" alignItems="center" gap={1}>
          <NotificationsActiveIcon sx={{ color: "#ff5252", fontSize: 20 }} />
          <Typography variant="h6" sx={{ color: "#fff" }}>
            Alert Feed
          </Typography>
          <Chip label={`${alerts.filter((a) => !a.acknowledged).length} unread`} size="small" color="error" sx={{ ml: 0.5 }} />
        </Box>
        <Box display="flex" gap={1} flexWrap="wrap">
          {(["all", "critical", "warning", "info", "resolved"] as const).map((f) => (
            <Chip
              key={f}
              label={f === "all" ? "All" : SEV_CONFIG[f].label}
              size="small"
              variant={filter === f ? "filled" : "outlined"}
              onClick={() => setFilter(f)}
              sx={{
                borderColor: f === "all" ? "rgba(255,255,255,0.2)" : SEV_CONFIG[f].color,
                color: f === "all" ? "#fff" : filter === f ? "#0d1117" : SEV_CONFIG[f].color,
                bgcolor: filter === f && f !== "all" ? SEV_CONFIG[f].color : undefined,
              }}
            />
          ))}
          <Button
            size="small"
            variant="outlined"
            onClick={clearAll}
            sx={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)", fontSize: "0.7rem" }}
          >
            Clear resolved
          </Button>
        </Box>
      </Box>

      {/* Alert list */}
      <Paper sx={{ background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 2, overflow: "hidden" }} elevation={0}>
        {filtered.length === 0 && (
          <Box textAlign="center" py={6} sx={{ color: "rgba(255,255,255,0.25)" }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography>No alerts in this category</Typography>
          </Box>
        )}
        {filtered.map((alert, idx) => {
          const cfg = SEV_CONFIG[alert.severity];
          return (
            <React.Fragment key={alert.id}>
              <Box
                sx={{
                  px: 3,
                  py: 2,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  opacity: alert.acknowledged ? 0.55 : 1,
                  bgcolor: alert.acknowledged ? "transparent" : `${cfg.color}08`,
                  transition: "all 0.2s",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.03)" },
                }}
              >
                {/* Severity icon */}
                <Box
                  sx={{
                    mt: 0.25,
                    color: cfg.color,
                    flexShrink: 0,
                    p: 0.75,
                    borderRadius: 1.5,
                    bgcolor: `${cfg.color}18`,
                    display: "flex",
                  }}
                >
                  {cfg.icon}
                </Box>

                {/* Content */}
                <Box flex={1} minWidth={0}>
                  <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
                    <Typography variant="subtitle2" sx={{ color: "#e8eaf6" }}>
                      {alert.device}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>
                      {alert.deviceId}
                    </Typography>
                    <Chip label={cfg.label} color={cfg.chipColor} size="small" variant="outlined" sx={{ fontWeight: 600, height: 18, fontSize: "0.65rem" }} />
                    {alert.acknowledged && (
                      <Chip label="ACK" size="small" variant="outlined" sx={{ height: 18, fontSize: "0.65rem", borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.35)" }} />
                    )}
                  </Box>
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.55)", mt: 0.25 }}>
                    {alert.message}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)", mt: 0.25, display: "block" }}>
                    {alert.id} · {timeAgo(alert.timestamp)}
                  </Typography>
                </Box>

                {/* Actions */}
                <Box display="flex" gap={0.5} flexShrink={0}>
                  {!alert.acknowledged && (
                    <Tooltip title="Acknowledge">
                      <IconButton size="small" onClick={() => acknowledge(alert.id)} sx={{ color: "#69f0ae", "&:hover": { bgcolor: "rgba(105,240,174,0.1)" } }}>
                        <CheckCircleOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  <Tooltip title="Dismiss">
                    <IconButton size="small" onClick={() => dismiss(alert.id)} sx={{ color: "rgba(255,255,255,0.25)", "&:hover": { color: "#ff5252", bgcolor: "rgba(255,82,82,0.1)" } }}>
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
              {idx < filtered.length - 1 && <Divider sx={{ borderColor: "rgba(255,255,255,0.05)" }} />}
            </React.Fragment>
          );
        })}
      </Paper>
    </Box>
  );
}
