import React, { useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
  Chip,
  useMediaQuery,
  Badge,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DevicesIcon from "@mui/icons-material/Devices";
import BarChartIcon from "@mui/icons-material/BarChart";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import SettingsIcon from "@mui/icons-material/Settings";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MemoryIcon from "@mui/icons-material/Memory";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

import Dashboard from "./components/Dashboard";
import DevicesPage from "./components/DevicesPage";
import AnalyticsPage from "./components/AnalyticsPage";
import AlertsPage from "./components/AlertsPage";

{/* MARKER-MAKE-KIT-INVOKED */}

const DRAWER_WIDTH = 240;
const DRAWER_COLLAPSED = 64;

type NavPage = "dashboard" | "devices" | "analytics" | "alerts";

const industrialDarkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#448aff" },
    secondary: { main: "#69f0ae" },
    error: { main: "#ff5252" },
    warning: { main: "#ffab40" },
    info: { main: "#448aff" },
    background: {
      default: "#0d1117",
      paper: "#131929",
    },
    text: {
      primary: "#e8eaf6",
      secondary: "rgba(232,234,246,0.55)",
    },
    divider: "rgba(255,255,255,0.07)",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif',
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#0d1117",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "none",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: "#0a0f1a",
          borderRight: "1px solid rgba(255,255,255,0.07)",
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
});

interface NavItem {
  id: NavPage;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <DashboardIcon /> },
  { id: "devices", label: "Devices", icon: <DevicesIcon /> },
  { id: "analytics", label: "Analytics", icon: <BarChartIcon /> },
  { id: "alerts", label: "Alerts", icon: <NotificationsNoneIcon />, badge: 3 },
];

const PAGE_TITLES: Record<NavPage, { title: string; subtitle: string }> = {
  dashboard: { title: "Operations Dashboard", subtitle: "Industrial IoT Monitoring — Real-time sensor telemetry" },
  devices: { title: "Device Management", subtitle: "Monitor and control all registered IoT equipment" },
  analytics: { title: "Analytics", subtitle: "Historical trends, KPIs and performance metrics" },
  alerts: { title: "Alerts & Notifications", subtitle: "Active alerts, warnings and system events" },
};

function PageContent({ page }: { page: NavPage }) {
  switch (page) {
    case "dashboard": return <Dashboard />;
    case "devices": return <DevicesPage />;
    case "analytics": return <AnalyticsPage />;
    case "alerts": return <AlertsPage />;
  }
}

function DrawerContent({
  activePage,
  onNavigate,
  collapsed,
}: {
  activePage: NavPage;
  onNavigate: (p: NavPage) => void;
  collapsed: boolean;
}) {
  return (
    <Box display="flex" flexDirection="column" height="100%">
      {/* Logo */}
      <Box
        sx={{
          px: collapsed ? 1 : 2.5,
          py: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          minHeight: 64,
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          justifyContent: collapsed ? "center" : "flex-start",
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 1.5,
            background: "linear-gradient(135deg, #448aff, #69f0ae)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <MemoryIcon sx={{ color: "#0d1117", fontSize: 20 }} />
        </Box>
        {!collapsed && (
          <Box>
            <Typography variant="subtitle2" sx={{ color: "#fff", lineHeight: 1 }}>
              IndustrIoT
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)", fontSize: "0.65rem" }}>
              Monitoring Platform
            </Typography>
          </Box>
        )}
      </Box>

      {/* Nav */}
      <List sx={{ pt: 1.5, flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <ListItem key={item.id} disablePadding sx={{ display: "block", px: 1, mb: 0.5 }}>
              <ListItemButton
                selected={isActive}
                onClick={() => onNavigate(item.id)}
                sx={{
                  borderRadius: 1.5,
                  minHeight: 44,
                  px: collapsed ? 1 : 1.5,
                  justifyContent: collapsed ? "center" : "initial",
                  "&.Mui-selected": {
                    background: "rgba(68,138,255,0.15)",
                    "& .MuiListItemIcon-root": { color: "#448aff" },
                  },
                  "&.Mui-selected:hover": { background: "rgba(68,138,255,0.2)" },
                  "&:hover": { background: "rgba(255,255,255,0.05)" },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed ? 0 : 1.5,
                    justifyContent: "center",
                    color: isActive ? "#448aff" : "rgba(255,255,255,0.4)",
                  }}
                >
                  {item.badge ? (
                    <Badge badgeContent={item.badge} color="error" variant="dot">
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </ListItemIcon>
                {!collapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: "0.875rem",
                      color: isActive ? "#448aff" : "rgba(255,255,255,0.6)",
                      fontWeight: isActive ? 600 : 400,
                    }}
                  />
                )}
                {!collapsed && item.badge && (
                  <Chip
                    label={item.badge}
                    size="small"
                    color="error"
                    sx={{ height: 18, fontSize: "0.65rem", ml: 0.5 }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.07)" }} />

      {/* Bottom nav */}
      <List sx={{ py: 1 }}>
        {[
          { label: "Settings", icon: <SettingsIcon /> },
          { label: "Profile", icon: <AccountCircleIcon /> },
        ].map((item) => (
          <ListItem key={item.label} disablePadding sx={{ display: "block", px: 1, mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 1.5,
                minHeight: 40,
                px: collapsed ? 1 : 1.5,
                justifyContent: collapsed ? "center" : "initial",
                "&:hover": { background: "rgba(255,255,255,0.05)" },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: collapsed ? 0 : 1.5,
                  color: "rgba(255,255,255,0.35)",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.4)" }}
                />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>("dashboard");
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isMobile = useMediaQuery(industrialDarkTheme.breakpoints.down("md"));
  const drawerWidth = isMobile ? DRAWER_WIDTH : desktopCollapsed ? DRAWER_COLLAPSED : DRAWER_WIDTH;

  const handleNavigate = (page: NavPage) => {
    setActivePage(page);
    if (isMobile) setMobileOpen(false);
  };

  const pageInfo = PAGE_TITLES[activePage];

  return (
    <ThemeProvider theme={industrialDarkTheme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#0d1117" }}>

        {/* ── Mobile: temporary overlay drawer ── */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box" },
          }}
        >
          <DrawerContent activePage={activePage} onNavigate={handleNavigate} collapsed={false} />
        </Drawer>

        {/* ── Desktop: permanent collapsible drawer ── */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            width: drawerWidth,
            flexShrink: 0,
            transition: "width 0.25s",
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              overflowX: "hidden",
              transition: "width 0.25s",
              boxSizing: "border-box",
            },
          }}
        >
          <DrawerContent activePage={activePage} onNavigate={handleNavigate} collapsed={desktopCollapsed} />
        </Drawer>

        {/* ── Main area ── */}
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            transition: "margin 0.25s",
          }}
        >
          {/* AppBar */}
          <AppBar position="sticky" sx={{ zIndex: (t) => t.zIndex.drawer - 1 }}>
            <Toolbar sx={{ gap: 1 }}>
              {/* Mobile hamburger */}
              <IconButton
                color="inherit"
                onClick={() => setMobileOpen(true)}
                sx={{ display: { xs: "flex", md: "none" }, color: "rgba(255,255,255,0.5)" }}
              >
                <MenuIcon />
              </IconButton>

              {/* Desktop collapse toggle */}
              <IconButton
                color="inherit"
                onClick={() => setDesktopCollapsed((v) => !v)}
                sx={{ display: { xs: "none", md: "flex" }, color: "rgba(255,255,255,0.5)" }}
              >
                {desktopCollapsed ? <MenuIcon /> : <ChevronLeftIcon />}
              </IconButton>

              {/* Page title — hidden on very small screens */}
              <Box sx={{ display: { xs: "none", sm: "block" } }}>
                <Typography variant="subtitle1" sx={{ color: "#fff", lineHeight: 1, fontWeight: 600 }}>
                  {pageInfo.title}
                </Typography>
                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.35)" }}>
                  {pageInfo.subtitle}
                </Typography>
              </Box>

              <Box flex={1} />

              {/* Live indicator */}
              <Box display="flex" alignItems="center" gap={0.75} sx={{ display: { xs: "none", sm: "flex" } }}>
                <FiberManualRecordIcon sx={{ color: "#69f0ae", fontSize: 10, animation: "pulse 2s infinite" }} />
                <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)", letterSpacing: 0.5 }}>
                  LIVE
                </Typography>
              </Box>

              <Chip
                label="Online"
                size="small"
                color="success"
                variant="outlined"
                sx={{ fontSize: "0.7rem", display: { xs: "none", sm: "flex" } }}
              />

              <IconButton
                size="small"
                sx={{ color: "rgba(255,255,255,0.4)" }}
                onClick={() => handleNavigate("alerts")}
              >
                <Badge badgeContent={3} color="error">
                  <NotificationsNoneIcon fontSize="small" />
                </Badge>
              </IconButton>
              <IconButton size="small" sx={{ color: "rgba(255,255,255,0.4)" }}>
                <AccountCircleIcon fontSize="small" />
              </IconButton>
            </Toolbar>
          </AppBar>

          {/* Page content */}
          <Box component="main" sx={{ flexGrow: 1, overflow: "auto", bgcolor: "#0d1117" }}>
            <PageContent page={activePage} />
          </Box>
        </Box>
      </Box>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </ThemeProvider>
  );
}
