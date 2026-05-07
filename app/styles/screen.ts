// ─────────────────────────────────────────────────────────────────────────────
// styles/screen.ts
// Styles for the main ServiceReportScreen layout
// ─────────────────────────────────────────────────────────────────────────────
import { StyleSheet } from "react-native";

export const screenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },

  // ── Page header ──
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.3,
  },
  pageSub: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },

  // ── Pending button ──
  pendingBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fffbeb",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#fde68a",
    gap: 6,
  },
  pendingBtnIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#fef3c7",
    alignItems: "center",
    justifyContent: "center",
  },
  pendingBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#d97706",
  },
  pendingBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#ef4444",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  pendingBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  // ── Stat pills ──
  pillsRow: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    flexDirection: "row",
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 1,
  },
  pillActive: {
    backgroundColor: "#eff6ff",
    borderColor: "#93c5fd",
  },
  pillDot:   { width: 8, height: 8, borderRadius: 4 },
  pillLabel: { fontSize: 12, color: "#4b5563", fontWeight: "500" },
  pillCount: { fontSize: 13, color: "#111827", fontWeight: "700" },

  // ── Filter card ──
  filterCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 12,
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
    zIndex: 10,
  },
  filterRow: {
    flexDirection: "row",
    gap: 10,
  },
  filterInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    backgroundColor: "#fff",
  },
  filterInputText: { flex: 1, fontSize: 12 },
  dropdown: {
    position: "absolute",
    top: 58,
    left: 12,
    right: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 20,
    overflow: "hidden",
  },
  dropdownItem:       { paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  dropdownItemActive: { backgroundColor: "#eff6ff" },
  dropdownText:       { fontSize: 13, color: "#374151" },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    backgroundColor: "#fff",
  },
  searchInput: { flex: 1, fontSize: 13, color: "#111827" },

  // ── Active filter chips ──
  activeFilters:      { flexDirection: "row", alignItems: "center", flexWrap: "wrap", paddingHorizontal: 16, marginBottom: 8, gap: 8 },
  activeFiltersLabel: { fontSize: 11, color: "#6b7280" },
  filterChip:         { flexDirection: "row", alignItems: "center", backgroundColor: "#f3f4f6", borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, gap: 6, maxWidth: 160 },
  filterChipText:     { fontSize: 11, color: "#374151", flex: 1 },
  clearAllText:       { fontSize: 11, color: "#2563eb", fontWeight: "500" },

  // ── Results / cards ──
  resultsHeader: { paddingHorizontal: 16, marginBottom: 8 },
  resultsCount:  { fontSize: 12, color: "#6b7280" },
  cardsWrap:     { paddingHorizontal: 16, gap: 12 },

  // ── Empty state ──
  empty:     { alignItems: "center", paddingVertical: 60, paddingHorizontal: 32 },
  emptyIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: "#f9fafb", borderWidth: 1, borderColor: "#e5e7eb", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  emptyTitle:{ fontSize: 16, fontWeight: "700", color: "#111827", marginBottom: 4 },
  emptySub:  { fontSize: 13, color: "#6b7280", textAlign: "center" },
});