// ─────────────────────────────────────────────────────────────────────────────
// styles/card.ts
// Styles for the MachineCard component
// ─────────────────────────────────────────────────────────────────────────────
import { StyleSheet } from "react-native";

export const cardStyles = StyleSheet.create({
  wrap: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  imgWrap:        { height: 140, backgroundColor: "#f3f4f6", position: "relative" },
  imgPlaceholder: { flex: 1, alignItems: "center", justifyContent: "center" },

  badge: {
    position: "absolute",
    top: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  dot:      { width: 7, height: 7, borderRadius: 4 },
  badgeText:{ fontSize: 11, fontWeight: "700" },

  body:  { padding: 12 },
  name:  { fontSize: 14, fontWeight: "700", color: "#111827", lineHeight: 20 },
  serial:{ fontSize: 11, color: "#9ca3af", marginTop: 2 },

  grid:      { flexDirection: "row", flexWrap: "wrap", marginTop: 10, gap: 4 },
  cell:      { width: "48%", marginBottom: 6 },
  cellLabel: { fontSize: 9, fontWeight: "700", color: "#9ca3af", letterSpacing: 1, textTransform: "uppercase" },
  cellValue: { fontSize: 12, fontWeight: "500", color: "#374151", marginTop: 2, lineHeight: 16 },

  footer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    backgroundColor: "#fafafa",
  },
  serviceBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#16a34a",
    borderRadius: 10,
    height: 38,
    shadowColor: "#16a34a",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  serviceBtnText: { color: "#fff", fontSize: 13, fontWeight: "700" },
});