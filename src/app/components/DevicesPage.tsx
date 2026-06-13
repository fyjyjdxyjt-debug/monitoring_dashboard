import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Chip,
  Switch,
  IconButton,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  LinearProgress,
  Divider,
  Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RefreshIcon from "@mui/icons-material/Refresh";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import SpeedIcon from "@mui/icons-material/Speed";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { Device, DeviceStatus, generateInitialDevices, randomizeStatuses } from "../utils/mockData";

const STATUS_COLOR: Record<DeviceStatus, "success" | "warning" | "error"> = {
  Running: "success",
  Warning: "warning",
  Offline: "error",
};

const TEMP_COLOR = (t: number) =>
  t > 80 ? "#ff5252" : t > 65 ? "#ffab40" : "#69f0ae";

export default function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>(generateInitialDevices);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | DeviceStatus>("All");

  useEffect(() => {
    const id = setInterval(() => {
      setDevices((prev) => randomizeStatuses(prev));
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

  const filtered = devices.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || d.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    Running: devices.filter((d) => d.status === "Running").length,
    Warning: devices.filter((d) => d.status === "Warning").length,
    Offline: devices.filter((d) => d.status === "Offline").length,
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Summary Row */}
      <Grid container spacing={2} mb={3}>
        {(["Running", "Warning", "Offline"] as DeviceStatus[]).map((s) => (
          <Grid key={s} size={{ xs: 4 }}>
            <Card
              sx={{
                background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
                border: `1px solid rgba(255,255,255,0.07)`,
                borderRadius: 2,
                cursor: "pointer",
                outline: filterStatus === s ? "2px solid" : "none",
                outlineColor:
                  s === "Running" ? "#69f0ae" : s === "Warning" ? "#ffab40" : "#ff5252",
              }}
              onClick={() => setFilterStatus((prev) => (prev === s ? "All" : s))}
            >
              <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: 1 }}>
                  {s}
                </Typography>
                <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mt: 0.5 }}>
                  {counts[s]}
                </Typography>
                <Chip
                  label={s}
                  color={STATUS_COLOR[s]}
                  size="small"
                  variant="outlined"
                  sx={{ mt: 1, fontWeight: 600 }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Toolbar */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        <TextField
          placeholder="Search devices…"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "rgba(255,255,255,0.3)", fontSize: 18 }} />
              </InputAdornment>
            ),
          }}
          sx={{
            flex: 1,
            minWidth: 180,
            "& .MuiOutlinedInput-root": {
              background: "rgba(255,255,255,0.04)",
              "& fieldset": { borderColor: "rgba(255,255,255,0.1)" },
              "&:hover fieldset": { borderColor: "rgba(255,255,255,0.2)" },
            },
          }}
        />
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel sx={{ color: "rgba(255,255,255,0.4)" }}>Status Filter</InputLabel>
          <Select
            value={filterStatus}
            label="Status Filter"
            onChange={(e) => setFilterStatus(e.target.value as any)}
            sx={{
              background: "rgba(255,255,255,0.04)",
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.1)" },
            }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Running">Running</MenuItem>
            <MenuItem value="Warning">Warning</MenuItem>
            <MenuItem value="Offline">Offline</MenuItem>
          </Select>
        </FormControl>
        <Tooltip title="Refresh">
          <IconButton
            onClick={() => setDevices(randomizeStatuses(devices))}
            sx={{ color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 1.5 }}
          >
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Device Cards */}
      <Grid container spacing={2}>
        {filtered.map((device) => {
          const tempPct = Math.min((device.temperature / 100) * 100, 100);
          return (
            <Grid key={device.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                sx={{
                  background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 2,
                  height: "100%",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background:
                      device.status === "Running"
                        ? "#69f0ae"
                        : device.status === "Warning"
                        ? "#ffab40"
                        : "#ff5252",
                  },
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1.5}>
                    <Box>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                        {device.id}
                      </Typography>
                      <Typography variant="subtitle1" sx={{ color: "#e8eaf6", lineHeight: 1.3 }}>
                        {device.name}
                      </Typography>
                    </Box>
                    <Chip
                      label={device.status}
                      color={STATUS_COLOR[device.status]}
                      size="small"
                      variant="outlined"
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>

                  <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", mb: 2 }} />

                  {/* Metrics */}
                  <Box display="flex" gap={2} mb={2}>
                    <Box flex={1}>
                      <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                        <ThermostatIcon sx={{ fontSize: 14, color: TEMP_COLOR(device.temperature) }} />
                        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)" }}>
                          Temperature
                        </Typography>
                      </Box>
                      <Typography variant="h6" sx={{ color: TEMP_COLOR(device.temperature), fontWeight: 700, lineHeight: 1 }}>
                        {device.temperature.toFixed(1)}°C
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={tempPct}
                        sx={{
                          mt: 0.75,
                          height: 4,
                          borderRadius: 2,
                          bgcolor: "rgba(255,255,255,0.06)",
                          "& .MuiLinearProgress-bar": {
                            background: TEMP_COLOR(device.temperature),
                            borderRadius: 2,
                          },
                        }}
                      />
                    </Box>
                    <Box>
                      <Box display="flex" alignItems="center" gap={0.5} mb={0.5}>
                        <SpeedIcon sx={{ fontSize: 14, color: "rgba(255,255,255,0.3)" }} />
                        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)" }}>
                          Load
                        </Typography>
                      </Box>
                      <Typography variant="h6" sx={{ color: "#448aff", fontWeight: 700, lineHeight: 1 }}>
                        {device.enabled ? `${(60 + Math.random() * 35).toFixed(0)}%` : "—"}
                      </Typography>
                    </Box>
                  </Box>

                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <AccessTimeIcon sx={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }} />
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)" }}>
                        {device.lastUpdate}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)" }}>
                        {device.enabled ? "ON" : "OFF"}
                      </Typography>
                      <Switch
                        checked={device.enabled}
                        onChange={() => handleToggle(device.id)}
                        size="small"
                        color="success"
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
        {filtered.length === 0 && (
          <Grid size={{ xs: 12 }}>
            <Box textAlign="center" py={6} sx={{ color: "rgba(255,255,255,0.25)" }}>
              <Typography>No devices match your filter.</Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
