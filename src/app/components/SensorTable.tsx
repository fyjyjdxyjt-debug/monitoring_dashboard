import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Switch,
  Typography,
  Box,
} from "@mui/material";
import { Device, DeviceStatus } from "../utils/mockData";

interface SensorTableProps {
  devices: Device[];
  onToggle: (id: string) => void;
}

const statusConfig: Record<DeviceStatus, { color: "success" | "warning" | "error"; label: string }> = {
  Running: { color: "success", label: "Running" },
  Warning: { color: "warning", label: "Warning" },
  Offline: { color: "error", label: "Offline" },
};

export default function SensorTable({ devices, onToggle }: SensorTableProps) {
  return (
    <TableContainer
      sx={{
        background: "linear-gradient(135deg, #1a2035 0%, #1d2846 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: 2.5, pb: 0 }}>
        <Typography variant="h6" sx={{ color: "#fff", mb: 0.5 }}>
          Equipment Registry
        </Typography>
        <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)" }}>
          Real-time device status monitoring
        </Typography>
      </Box>
      <Table>
        <TableHead>
          <TableRow>
            {["ID", "Device Name", "Temp (°C)", "Status", "Last Update", "Control"].map((h) => (
              <TableCell
                key={h}
                sx={{
                  color: "rgba(255,255,255,0.45)",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  fontSize: "0.7rem",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  py: 2,
                }}
              >
                {h}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {devices.map((device) => {
            const cfg = statusConfig[device.status];
            return (
              <TableRow
                key={device.id}
                sx={{
                  "&:hover": { background: "rgba(255,255,255,0.03)" },
                  transition: "background 0.2s",
                }}
              >
                <TableCell
                  sx={{
                    color: "rgba(255,255,255,0.5)",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    fontFamily: "monospace",
                    fontSize: "0.8rem",
                  }}
                >
                  {device.id}
                </TableCell>
                <TableCell
                  sx={{
                    color: "#e8eaf6",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  {device.name}
                </TableCell>
                <TableCell
                  sx={{
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    color:
                      device.temperature > 80
                        ? "#ff5252"
                        : device.temperature > 65
                        ? "#ffab40"
                        : "#69f0ae",
                    fontWeight: 600,
                  }}
                >
                  {device.temperature.toFixed(1)}
                </TableCell>
                <TableCell sx={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <Chip
                    label={cfg.label}
                    color={cfg.color}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 600, minWidth: 72 }}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    color: "rgba(255,255,255,0.4)",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    fontSize: "0.8rem",
                    fontFamily: "monospace",
                  }}
                >
                  {device.lastUpdate}
                </TableCell>
                <TableCell sx={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <Switch
                    checked={device.enabled}
                    onChange={() => onToggle(device.id)}
                    size="small"
                    color="success"
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
