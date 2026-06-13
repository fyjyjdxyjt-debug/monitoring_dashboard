import React from "react";
import { Card, CardContent, Typography, Box, SvgIconProps } from "@mui/material";

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: React.ElementType<SvgIconProps>;
  color: string;
  trend?: string;
}

export default function StatCard({ title, value, unit, icon: Icon, color, trend }: StatCardProps) {
  return (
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
          background: color,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography
              variant="caption"
              sx={{ color: "rgba(255,255,255,0.5)", letterSpacing: 1, textTransform: "uppercase" }}
            >
              {title}
            </Typography>
            <Box display="flex" alignItems="baseline" gap={0.5} mt={0.5}>
              <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, lineHeight: 1 }}>
                {typeof value === "number" ? value.toFixed(typeof value === "number" && value % 1 !== 0 ? 1 : 0) : value}
              </Typography>
              {unit && (
                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.5)" }}>
                  {unit}
                </Typography>
              )}
            </Box>
            {trend && (
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)", mt: 0.5, display: "block" }}>
                {trend}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              background: `${color}22`,
              border: `1px solid ${color}44`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon sx={{ color, fontSize: 28 }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
