export type DeviceStatus = "Running" | "Warning" | "Offline";

export interface Device {
  id: string;
  name: string;
  status: DeviceStatus;
  lastUpdate: string;
  enabled: boolean;
  temperature: number;
}

export interface SensorReading {
  time: string;
  temperature: number;
  pressure: number;
}

export interface ProductionEntry {
  hour: string;
  output: number;
}

const DEVICE_NAMES = [
  "Compressor Unit A1",
  "Heat Exchanger B2",
  "Pump Station C3",
  "Turbine Generator D4",
  "Cooling Tower E5",
  "Reactor Vessel F6",
  "Conveyor System G7",
  "Filter Array H8",
];

const STATUSES: DeviceStatus[] = ["Running", "Warning", "Offline"];

export function generateInitialDevices(): Device[] {
  return DEVICE_NAMES.map((name, i) => ({
    id: `DEV-${String(i + 1).padStart(3, "0")}`,
    name,
    status: i < 5 ? "Running" : i === 5 ? "Warning" : "Offline",
    lastUpdate: new Date().toLocaleTimeString(),
    enabled: i < 6,
    temperature: 45 + Math.random() * 40,
  }));
}

export function randomizeStatuses(devices: Device[]): Device[] {
  return devices.map((d) => {
    const roll = Math.random();
    const newStatus: DeviceStatus =
      roll < 0.6 ? "Running" : roll < 0.85 ? "Warning" : "Offline";
    return {
      ...d,
      status: d.enabled ? newStatus : "Offline",
      lastUpdate: new Date().toLocaleTimeString(),
      temperature: 40 + Math.random() * 55,
    };
  });
}

export function generateSensorReading(): SensorReading {
  return {
    time: new Date().toLocaleTimeString(),
    temperature: 55 + Math.random() * 40,
    pressure: 2.5 + Math.random() * 2,
  };
}

export function generateProductionData(): ProductionEntry[] {
  return Array.from({ length: 12 }, (_, i) => ({
    hour: `${String(i + 8).padStart(2, "0")}:00`,
    output: 180 + Math.floor(Math.random() * 120),
  }));
}

export function computeKpis(devices: Device[]) {
  const total = devices.length;
  const active = devices.filter((d) => d.status === "Running").length;
  const maxTemp = Math.max(...devices.map((d) => d.temperature));
  const efficiency =
    devices.length > 0
      ? Math.round((active / total) * 100 * (0.85 + Math.random() * 0.15))
      : 0;
  return { total, active, maxTemp, efficiency };
}
