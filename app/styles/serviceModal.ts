// ─────────────────────────────────────────────────────────────────────────────
// styles/serviceModal.ts
// Styles for the ServiceModal (Complete Service Report form)
// ─────────────────────────────────────────────────────────────────────────────
import { StyleSheet } from "react-native";

export const serviceModalStyles = StyleSheet.create({
  // ── Modal Container ──
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(17, 24, 39, 0.7)",
    justifyContent: "flex-end",
  },
  backdropSm: {
    justifyContent: "center",
    padding: 16,
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "92%",
    flex: 1,
  },
  containerSm: {
    borderRadius: 16,
    maxWidth: 896,
    maxHeight: "90%",
    alignSelf: "center",
    width: "100%",
  },

  // ── Header ──
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#2563eb",
    gap: 12,
  },
  headerSm: {
    paddingHorizontal: 24,
  },
  headerTitles: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 22,
  },
  headerTitleSm: {
    fontSize: 20,
  },
  headerSub: {
    fontSize: 12,
    color: "#bfdbfe",
    marginTop: 2,
  },
  headerSubSm: {
    fontSize: 14,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },

  // ── Form Scroll ──
  formScroll: {
    flex: 1,
  },
  formContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    flex: 1,
  },
  formContentSm: {
    paddingHorizontal: 24,
  },

  // ── Two Column Grid ──
  grid: {
    gap: 20,
  },
  gridLg: {
    flexDirection: "row",
    gap: 20,
  },
  column: {
    flex: 1,
    gap: 20,
  },

  // ── Labels ──
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 8,
  },
  req: {
    color: "#ef4444",
  },

  // ── Info Banner ──
  infoBanner: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    gap: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoText: {
    fontSize: 12,
    color: "#6b7280",
  },

  // ── Inputs ──
  input: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontSize: 14,
    color: "#111827",
    backgroundColor: "#fff",
  },
  textarea: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontSize: 14,
    color: "#111827",
    minHeight: 80,
    backgroundColor: "#fff",
    textAlignVertical: "top",
    fontFamily: undefined,
  },

  // ── Checkbox Grid ──
  checkGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  checkCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    width: "47%",
  },
  checkCardActive: {
    borderColor: "#93c5fd",
    backgroundColor: "#eff6ff",
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkboxActive: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  checkLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },

  // ── Others Input ──
  othersInput: {
    marginTop: 10,
  },

  // ── Equipment Status Radio ──
  statusRow: {
    flexDirection: "row",
    gap: 12,
  },
  statusCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#fff",
  },
  statusCardActive: {
    borderColor: "#16a34a",
    backgroundColor: "#f0fdf4",
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioActive: {
    borderColor: "#2563eb",
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563eb",
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    flex: 1,
  },

  // ── Parts Replaced ──
  partsContainer: {
    gap: 12,
  },
  partsRow: {
    flexDirection: "row",
    gap: 8,
  },
  partsQty: {
    width: 64,
  },
  partsQtySm: {
    width: 80,
  },
  partsPart: {
    flex: 1,
  },
  partsSi: {
    width: 90,
  },
  partsSiSm: {
    width: 110,
  },
  addPartBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
  },
  addPartText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#2563eb",
  },

  // ── Photo Upload Areas ──
  uploadArea: {
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#2563eb",
    marginTop: 8,
  },
  uploadSubtext: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 4,
  },
  uploadStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },
  uploadStatusText: {
    fontSize: 12,
    color: "#16a34a",
  },

  // ── Preview Grid ──
  previewGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    gap: 8,
  },
  previewImage: {
    width: "31%",
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: "#f3f4f6",
  },

  // ── Section Divider ──
  sectionDivider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e5e7eb",
  },
  dividerText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
    letterSpacing: 0.5,
  },

  // ── Signature ──
  signatureContainer: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#fff",
  },
  signatureContainerSm: {
    padding: 20,
  },
  signatureCanvas: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  canvas: {
    width: "100%",
    height: 150,
  },
  signatureActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
  sigActionBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  sigActionText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  signaturePreview: {
    marginTop: 12,
  },
  signaturePreviewLabel: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 8,
  },
  signaturePreviewBox: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  signatureImage: {
    maxHeight: 48,
    resizeMode: "contain",
  },

  // ── Personnel Grid ──
  personnelGrid: {
    gap: 16,
  },
  personnelGridLg: {
    flexDirection: "row",
    gap: 16,
  },
  personnelCol: {
    flex: 1,
  },
  personnelCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
  },
  personnelName: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1f2937",
  },
  personnelRole: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  helperText: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 6,
  },

  // ── Footer ──
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
  },
  footerSm: {
    paddingHorizontal: 24,
  },
  footerInner: {
    flexDirection: "column",
    gap: 10,
  },
  footerInnerSm: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerLeft: {
    flexDirection: "row",
    gap: 8,
  },
  footerRight: {
    flexDirection: "row",
    gap: 8,
  },
  draftBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#fde68a",
    backgroundColor: "#fffbeb",
    borderRadius: 8,
    flex: 1,
  },
  draftBtnSm: {
    flex: 0,
  },
  draftBtnText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#92400e",
  },
  clearDraftBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    flex: 1,
  },
  clearDraftBtnSm: {
    flex: 0,
  },
  clearDraftText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  cancelBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#fff",
    borderRadius: 8,
    flex: 1,
  },
  cancelBtnSm: {
    flex: 0,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
  },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#16a34a",
    borderRadius: 8,
    flex: 1,
  },
  submitBtnSm: {
    flex: 0,
  },
  submitBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },

  // ── Draft Status Indicator ──
  draftStatus: {
    marginBottom: 8,
  },
});