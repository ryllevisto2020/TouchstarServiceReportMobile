// ─────────────────────────────────────────────────────────────────────────────
// app/service-report.tsx
// Main Service Report Screen - Machine service management interface
// ─────────────────────────────────────────────────────────────────────────────
import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Modal,
  useWindowDimensions,
  FlatList,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { screenStyles } from "./styles/screen";
import { cardStyles } from "./styles/card";
import { serviceModalStyles as sms } from "./styles/serviceModal";

// ── Types ──
interface Machine {
  id: string;
  name: string;
  serialNumber: string;
  image?: string;
  status: "operational" | "maintenance" | "offline";
  nextService?: string;
  lastService?: string;
  operatingHours?: number;
}

interface PartItem {
  id: string;
  qty: number;
  particulars: string;
  siDrNo: string;
}

interface PendingService {
  id: string;
  machineId: string;
  machineName: string;
  serialNumber: string;
  model: string;
  location: string;
  clientName: string;
  createdAt: string;
  lastUpdated: string;
  status: "draft";
  serviceType: string[];
  identification: string;
  rootCause: string;
  actionTaken: string;
  equipmentStatus: string;
  recommendations: string;
  approvedBy: string;
  medtechSignature: string | null;
  parts: { qty: number; particulars: string; siDrNo: string }[];
}

interface ServiceReport {
  machineId: string;
  serviceDate: string;
  serviceType: string[];
  othersType?: string;
  identification: string;
  rootCause: string;
  actionTaken: string;
  equipmentStatus: "Operational" | "Not Operational";
  recommendations: string;
  partsReplaced: PartItem[];
  beforeImages: string[];
  afterImages: string[];
  serviceImages: string[];
  calibrationImages: string[];
  signature?: string;
  approvedBy: string;
  serviceEngineer: string;
  serviceEngineerDepartment: string;
}

interface FilterState {
  search: string;
  status: string | null;
  location: string | null;
}

// ── Sample Data ──
const SAMPLE_MACHINES: Machine[] = [
  {
    id: "1",
    name: "CNC Milling Machine",
    serialNumber: "CNC-2023-001",
    status: "operational",
    nextService: "2024-12-15",
    lastService: "2024-09-20",
    operatingHours: 2340,
  },
  {
    id: "2",
    name: "Hydraulic Press - 50T",
    serialNumber: "HP-2022-089",
    status: "maintenance",
    nextService: "2024-11-30",
    lastService: "2024-08-10",
    operatingHours: 5100,
  },
  {
    id: "3",
    name: "Industrial Robot Arm",
    serialNumber: "IRA-2024-012",
    status: "operational",
    nextService: "2025-01-20",
    lastService: "2024-10-05",
    operatingHours: 890,
  },
  {
    id: "4",
    name: "Conveyor Belt System",
    serialNumber: "CBS-2021-445",
    status: "offline",
    nextService: "2024-11-01",
    lastService: "2024-07-15",
    operatingHours: 8900,
  },
  {
    id: "5",
    name: "Laser Cutting Machine",
    serialNumber: "LCM-2023-078",
    status: "operational",
    nextService: "2024-12-28",
    lastService: "2024-09-30",
    operatingHours: 1560,
  },
  {
    id: "6",
    name: "Injection Molding Unit",
    serialNumber: "IMU-2022-234",
    status: "maintenance",
    nextService: "2024-11-15",
    lastService: "2024-08-22",
    operatingHours: 4200,
  },
];

const SAMPLE_PENDING_SERVICES: PendingService[] = [
  {
    id: "pending_001",
    machineId: "1",
    machineName: "Siemens X-Ray Machine",
    serialNumber: "XR-2024-001",
    model: "Siemens Multix",
    location: "Manila General Hospital",
    clientName: "Manila General Hospital",
    createdAt: "2024-01-15T09:30:00",
    lastUpdated: "2024-01-15T14:20:00",
    status: "draft",
    serviceType: ["PMS", "Calibration"],
    identification: "Unit showing intermittent display issues",
    rootCause: "Loose connection on main board",
    actionTaken: "Reseated connectors and updated firmware",
    equipmentStatus: "Operational",
    recommendations: "Schedule quarterly maintenance",
    approvedBy: "Dr. Juan Santos",
    medtechSignature: null,
    parts: [{ qty: 1, particulars: "Display Cable", siDrNo: "SI-2024-001" }],
  },
  {
    id: "pending_002",
    machineId: "2",
    machineName: "Philips Ultrasound",
    serialNumber: "US-2024-045",
    model: "Philips EPIQ 7",
    location: "Cebu Medical Center",
    clientName: "Cebu Medical Center",
    createdAt: "2024-01-16T10:15:00",
    lastUpdated: "2024-01-16T11:45:00",
    status: "draft",
    serviceType: ["Troubleshooting"],
    identification: "Probe not detected by system",
    rootCause: "Faulty probe connector",
    actionTaken: "Replaced probe connector assembly",
    equipmentStatus: "Operational",
    recommendations: "Monitor probe performance weekly",
    approvedBy: "Dr. Maria Reyes",
    medtechSignature: null,
    parts: [{ qty: 1, particulars: "Probe Connector", siDrNo: "DR-2024-089" }],
  },
  {
    id: "pending_003",
    machineId: "3",
    machineName: "GE Ventilator",
    serialNumber: "VENT-2024-123",
    model: "GE CARESCAPE R860",
    location: "Davao Doctors Hospital",
    clientName: "Davao Doctors Hospital",
    createdAt: "2024-01-16T13:00:00",
    lastUpdated: "2024-01-16T15:30:00",
    status: "draft",
    serviceType: ["Maintenance", "Calibration"],
    identification: "Oxygen sensor calibration drift",
    rootCause: "Sensor aging",
    actionTaken: "Replaced oxygen sensor and recalibrated",
    equipmentStatus: "Operational",
    recommendations: "Replace sensor every 6 months",
    approvedBy: "Dr. Antonio Cruz",
    medtechSignature: null,
    parts: [
      { qty: 1, particulars: "Oxygen Sensor", siDrNo: "SI-2024-056" },
      { qty: 2, particulars: "Filter Kit", siDrNo: "SI-2024-056" },
    ],
  },
  {
    id: "pending_004",
    machineId: "4",
    machineName: "Mindray Patient Monitor",
    serialNumber: "PM-2024-789",
    model: "Mindray uMEC12",
    location: "St. Lukes Medical Center",
    clientName: "St. Lukes Medical Center",
    createdAt: "2024-01-17T08:45:00",
    lastUpdated: "2024-01-17T10:20:00",
    status: "draft",
    serviceType: ["Installation"],
    identification: "New unit installation and setup",
    rootCause: "Initial deployment",
    actionTaken: "Installed, configured network, and tested all parameters",
    equipmentStatus: "Operational",
    recommendations: "Train staff on proper usage",
    approvedBy: "Dr. Robert Lim",
    medtechSignature: null,
    parts: [],
  },
  {
    id: "pending_005",
    machineId: "5",
    machineName: "B Braun Dialysis Machine",
    serialNumber: "DIA-2024-234",
    model: "B Braun Dialog+",
    location: "National Kidney Institute",
    clientName: "National Kidney Institute",
    createdAt: "2024-01-17T14:30:00",
    lastUpdated: "2024-01-17T16:15:00",
    status: "draft",
    serviceType: ["Troubleshooting", "PMS"],
    identification: "Flow rate error during dialysis",
    rootCause: "Clogged filter in fluid path",
    actionTaken: "Cleaned filter system and replaced tubing",
    equipmentStatus: "Operational",
    recommendations: "Replace filter every 3 months",
    approvedBy: "Dr. Cristina Fernandez",
    medtechSignature: null,
    parts: [
      { qty: 1, particulars: "Filter Assembly", siDrNo: "DR-2024-112" },
      { qty: 2, particulars: "Tubing Set", siDrNo: "DR-2024-112" },
    ],
  },
  {
    id: "pending_006",
    machineId: "6",
    machineName: "Drager Anesthesia Machine",
    serialNumber: "AN-2024-567",
    model: "Drager Perseus A500",
    location: "Philippine Heart Center",
    clientName: "Philippine Heart Center",
    createdAt: "2024-01-18T09:00:00",
    lastUpdated: "2024-01-18T11:30:00",
    status: "draft",
    serviceType: ["Calibration"],
    identification: "Vaporizer output inaccurate",
    rootCause: "Calibration out of spec",
    actionTaken: "Recalibrated vaporizer and tested",
    equipmentStatus: "Operational",
    recommendations: "Annual calibration required",
    approvedBy: "Dr. Manuel Santos",
    medtechSignature: null,
    parts: [],
  },
];

const STATUS_OPTIONS = [
  { label: "All", value: null },
  { label: "Operational", value: "operational" },
  { label: "Maintenance", value: "maintenance" },
  { label: "Offline", value: "offline" },
];

const SERVICE_TYPES = [
  "PMS",
  "Troubleshooting",
  "Installation",
  "Warranty",
  "Calibration",
  "Others",
];

const emptyReportForm: ServiceReport = {
  machineId: "",
  serviceDate: new Date().toISOString().split("T")[0],
  serviceType: [],
  othersType: "",
  identification: "",
  rootCause: "",
  actionTaken: "",
  equipmentStatus: "Operational",
  recommendations: "",
  partsReplaced: [],
  beforeImages: [],
  afterImages: [],
  serviceImages: [],
  calibrationImages: [],
  signature: "",
  approvedBy: "",
  serviceEngineer: "John Doe",
  serviceEngineerDepartment: "Engineering",
};

// ── Helper Functions ──
const formatDate = (dateString: string): string => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
};

// ── Component ──
export default function ServiceReportScreen() {
  const { width } = useWindowDimensions();
  const isSm = width >= 640;
  const isLg = width >= 1024;

  // ── State ──
  const [machines] = useState<Machine[]>(SAMPLE_MACHINES);
  const [loading] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showPendingModal, setShowPendingModal] = useState(false);
  const [pendingServices, setPendingServices] = useState<PendingService[]>(
    SAMPLE_PENDING_SERVICES
  );
  const [showOthersInput, setShowOthersInput] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    status: null,
    location: null,
  });
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");

  const [reportForm, setReportForm] = useState<ServiceReport>(emptyReportForm);

  // ── Computed: Unique locations ──
  const uniqueLocations = useMemo(() => {
    const locations = new Set<string>();
    pendingServices.forEach((s) => {
      if (s.location) locations.add(s.location);
      if (s.clientName) locations.add(s.clientName);
    });
    const sampleLocations = [
      "Manila General Hospital",
      "Cebu Medical Center",
      "Davao Doctors Hospital",
      "St. Lukes Medical Center",
      "National Kidney Institute",
      "Philippine Heart Center",
    ];
    sampleLocations.forEach((l) => locations.add(l));
    return Array.from(locations).sort();
  }, [pendingServices]);

  const filteredLocations = useMemo(() => {
    if (!locationSearch.trim()) return uniqueLocations;
    return uniqueLocations.filter((loc) =>
      loc.toLowerCase().includes(locationSearch.toLowerCase())
    );
  }, [uniqueLocations, locationSearch]);

  // ── Handlers ──
  const handleFilterChange = useCallback(
    (key: keyof FilterState, value: any) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleMachineSelect = useCallback((machine: Machine) => {
    setSelectedMachine(machine);
    setReportForm((prev) => ({ ...prev, machineId: machine.id }));
    setShowModal(true);
  }, []);

  const handleServiceTypeToggle = useCallback((type: string) => {
    setReportForm((prev) => {
      const newTypes = prev.serviceType.includes(type)
        ? prev.serviceType.filter((t) => t !== type)
        : [...prev.serviceType, type];
      setShowOthersInput(newTypes.includes("Others"));
      return { ...prev, serviceType: newTypes };
    });
  }, []);

  const handleAddPart = useCallback(() => {
    setReportForm((prev) => ({
      ...prev,
      partsReplaced: [
        ...prev.partsReplaced,
        {
          id: Date.now().toString(),
          qty: 1,
          particulars: "",
          siDrNo: "",
        },
      ],
    }));
  }, []);

  const handlePartChange = useCallback(
    (id: string, field: keyof PartItem, value: any) => {
      setReportForm((prev) => ({
        ...prev,
        partsReplaced: prev.partsReplaced.map((part) =>
          part.id === id ? { ...part, [field]: value } : part
        ),
      }));
    },
    []
  );

  const handleRemovePart = useCallback((id: string) => {
    setReportForm((prev) => ({
      ...prev,
      partsReplaced: prev.partsReplaced.filter((part) => part.id !== id),
    }));
  }, []);

  const handleSubmit = useCallback(() => {
    console.log("Submitting:", reportForm);
    setShowModal(false);
    setReportForm(emptyReportForm);
  }, [reportForm]);

  const handleSaveDraft = useCallback(() => {
    const newDraft: PendingService = {
      id: `draft_${Date.now()}`,
      machineId: reportForm.machineId,
      machineName: selectedMachine?.name || "Unknown Machine",
      serialNumber: selectedMachine?.serialNumber || "N/A",
      model: "N/A",
      location: "N/A",
      clientName: "N/A",
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      status: "draft",
      serviceType: reportForm.serviceType,
      identification: reportForm.identification,
      rootCause: reportForm.rootCause,
      actionTaken: reportForm.actionTaken,
      equipmentStatus: reportForm.equipmentStatus,
      recommendations: reportForm.recommendations,
      approvedBy: reportForm.approvedBy,
      medtechSignature: reportForm.signature || null,
      parts: reportForm.partsReplaced.map((p) => ({
        qty: p.qty,
        particulars: p.particulars,
        siDrNo: p.siDrNo,
      })),
    };

    setPendingServices((prev) => [newDraft, ...prev]);
    Alert.alert("Draft Saved!", "Your service report has been saved to pending list.");
  }, [reportForm, selectedMachine]);

  const handleDeletePending = useCallback((serviceId: string) => {
    Alert.alert("Delete Draft?", "This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setPendingServices((prev) => prev.filter((s) => s.id !== serviceId));
        },
      },
    ]);
  }, []);

  const handleEditPending = useCallback(
    (service: PendingService) => {
      setReportForm({
        ...emptyReportForm,
        machineId: service.machineId,
        serviceType: service.serviceType,
        identification: service.identification,
        rootCause: service.rootCause,
        actionTaken: service.actionTaken,
        equipmentStatus: service.equipmentStatus as
          | "Operational"
          | "Not Operational",
        recommendations: service.recommendations,
        approvedBy: service.approvedBy,
        signature: service.medtechSignature || "",
        partsReplaced: service.parts.map((p) => ({
          id: `${Date.now()}_${Math.random()}`,
          qty: p.qty,
          particulars: p.particulars,
          siDrNo: p.siDrNo,
        })),
      });
      setShowOthersInput(service.serviceType.includes("Others"));
      setShowPendingModal(false);
      setSelectedMachine(
        machines.find((m) => m.id === service.machineId) || null
      );
      setShowModal(true);
    },
    [machines]
  );

  const handleSubmitPending = useCallback(
    (service: PendingService) => {
      handleEditPending(service);
      setTimeout(() => {
        handleSubmit();
      }, 500);
    },
    [handleEditPending, handleSubmit]
  );

  const handleViewDetails = useCallback((service: PendingService) => {
    const detailsParts = [
      `Machine: ${service.machineName}`,
      `S/N: ${service.serialNumber} | ${service.model}`,
      `Client: ${service.clientName}`,
      `Location: ${service.location}`,
      `\nService Type: ${service.serviceType.join(", ")}`,
      `\nIdentification: ${service.identification || "N/A"}`,
      `Root Cause: ${service.rootCause || "N/A"}`,
      `Action Taken: ${service.actionTaken || "N/A"}`,
      `Status: ${service.equipmentStatus}`,
      ...(service.parts.length > 0
        ? [
            `\nParts Replaced:`,
            ...service.parts.map(
              (p) => `  ${p.qty}x ${p.particulars} (${p.siDrNo})`
            ),
          ]
        : []),
      `\nCreated: ${formatDate(service.createdAt)}`,
      `Last Updated: ${formatDate(service.lastUpdated)}`,
    ];

    Alert.alert("Service Draft Details", detailsParts.join("\n"), [
      { text: "Close", style: "cancel" },
      { text: "Edit", onPress: () => handleEditPending(service) },
    ]);
  }, [handleEditPending]);

  const clearFilters = useCallback(() => {
    setFilters({ search: "", status: null, location: null });
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
  }, []);

  // ── Computed ──
  const filteredMachines = machines.filter((machine) => {
    if (
      filters.search &&
      !machine.name.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;
    if (filters.status && machine.status !== filters.status) return false;
    return true;
  });

  const activeFilterCount = [filters.search, filters.status, filters.location].filter(
    Boolean
  ).length;

  // ── Render Machine Card ──
  const renderMachineCard = (machine: Machine) => (
    <TouchableOpacity
      key={machine.id}
      style={cardStyles.wrap}
      onPress={() => handleMachineSelect(machine)}
      activeOpacity={0.95}
    >
      <View style={cardStyles.imgWrap}>
        <View style={cardStyles.imgPlaceholder}>
          <Ionicons name="hardware-chip-outline" size={40} color="#d1d5db" />
        </View>
        <View
          style={[
            cardStyles.badge,
            {
              backgroundColor:
                machine.status === "operational"
                  ? "#f0fdf4"
                  : machine.status === "maintenance"
                  ? "#fffbeb"
                  : "#fef2f2",
              borderColor:
                machine.status === "operational"
                  ? "#bbf7d0"
                  : machine.status === "maintenance"
                  ? "#fde68a"
                  : "#fecaca",
            },
          ]}
        >
          <View
            style={[
              cardStyles.dot,
              {
                backgroundColor:
                  machine.status === "operational"
                    ? "#16a34a"
                    : machine.status === "maintenance"
                    ? "#d97706"
                    : "#ef4444",
              },
            ]}
          />
          <Text
            style={[
              cardStyles.badgeText,
              {
                color:
                  machine.status === "operational"
                    ? "#15803d"
                    : machine.status === "maintenance"
                    ? "#92400e"
                    : "#b91c1c",
              },
            ]}
          >
            {machine.status.charAt(0).toUpperCase() + machine.status.slice(1)}
          </Text>
        </View>
      </View>
      <View style={cardStyles.body}>
        <Text style={cardStyles.name}>{machine.name}</Text>
        <Text style={cardStyles.serial}>S/N: {machine.serialNumber}</Text>
        <View style={cardStyles.grid}>
          <View style={cardStyles.cell}>
            <Text style={cardStyles.cellLabel}>Next Service</Text>
            <Text style={cardStyles.cellValue}>
              {machine.nextService || "N/A"}
            </Text>
          </View>
          <View style={cardStyles.cell}>
            <Text style={cardStyles.cellLabel}>Last Service</Text>
            <Text style={cardStyles.cellValue}>
              {machine.lastService || "N/A"}
            </Text>
          </View>
          <View style={cardStyles.cell}>
            <Text style={cardStyles.cellLabel}>Hours</Text>
            <Text style={cardStyles.cellValue}>
              {machine.operatingHours || 0}h
            </Text>
          </View>
        </View>
      </View>
      <View style={cardStyles.footer}>
        <View style={cardStyles.serviceBtn}>
          <Ionicons name="construct-outline" size={17} color="#fff" />
          <Text style={cardStyles.serviceBtnText}>Start Service</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  // ── Render Pending Service Row ──
  const renderPendingRow = ({ item }: { item: PendingService }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#f3f4f6",
        backgroundColor: "transparent",
      }}
    >
      {/* Machine Info */}
      <View style={{ flex: 2, paddingRight: 8 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Ionicons name="flask-outline" size={14} color="#f59e0b" />
          <Text
            style={{ fontWeight: "600", color: "#1f2937", fontSize: 13 }}
            numberOfLines={1}
          >
            {item.machineName}
          </Text>
        </View>
        <Text style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>
          SN: {item.serialNumber} | {item.model}
        </Text>
        <Text style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>
          <Ionicons name="location-outline" size={10} color="#9ca3af" />{" "}
          {item.location}
        </Text>
      </View>

      {/* Date */}
      <View style={{ flex: 1, paddingRight: 8 }}>
        <Text style={{ fontSize: 12, color: "#6b7280" }}>
          {formatDate(item.createdAt)}
        </Text>
        <Text style={{ fontSize: 10, color: "#9ca3af", marginTop: 2 }}>
          {getRelativeTime(item.createdAt)}
        </Text>
      </View>

      {/* Status */}
      <View style={{ flex: 1, paddingRight: 8 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#fef3c7",
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            alignSelf: "flex-start",
            gap: 4,
          }}
        >
          <Ionicons name="create-outline" size={10} color="#92400e" />
          <Text style={{ fontSize: 11, color: "#92400e", fontWeight: "600" }}>
            Draft
          </Text>
        </View>
        <Text style={{ fontSize: 10, color: "#9ca3af", marginTop: 4 }}>
          {item.serviceType.slice(0, 2).join(", ")}
          {item.serviceType.length > 2 ? "..." : ""}
        </Text>
      </View>

      {/* Actions */}
      <View
        style={{ flexDirection: "row", gap: 4, alignItems: "center", flex: 1.5, justifyContent: "flex-end" }}
      >
        <TouchableOpacity
          onPress={() => handleViewDetails(item)}
          style={{
            padding: 6,
            borderRadius: 8,
            backgroundColor: "#f3f4f6",
          }}
        >
          <Ionicons name="eye-outline" size={16} color="#374151" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleEditPending(item)}
          style={{
            padding: 6,
            borderRadius: 8,
            backgroundColor: "#eff6ff",
          }}
        >
          <Text style={{ fontSize: 11, color: "#2563eb", fontWeight: "600" }}>
            Edit
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleSubmitPending(item)}
          style={{
            padding: 6,
            borderRadius: 8,
            backgroundColor: "#f0fdf4",
          }}
        >
          <Ionicons name="checkmark-circle-outline" size={16} color="#16a34a" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDeletePending(item.id)}
          style={{ padding: 6 }}
        >
          <Ionicons name="trash-outline" size={16} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  // ── Render Upload Area ──
  const renderUploadArea = (
    label: string,
    sublabel: string,
    count: number,
    icon: string
  ) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={sms.label}>
        <Ionicons name={icon as any} size={14} color="#3b82f6" /> {label}{" "}
        <Text style={{ fontSize: 12, color: "#9ca3af", fontWeight: "400" }}>
          {sublabel}
        </Text>
      </Text>
      <TouchableOpacity style={sms.uploadArea}>
        <Ionicons name="cloud-upload-outline" size={24} color="#9ca3af" />
        <Text style={sms.uploadText}>Tap to upload</Text>
        <Text style={sms.uploadSubtext}>PNG, JPG, GIF up to 20MB</Text>
        {count > 0 && (
          <View style={sms.uploadStatus}>
            <Ionicons name="checkmark-circle" size={14} color="#16a34a" />
            <Text style={sms.uploadStatusText}>{count} files ready</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );

  // ── Main Render ──
  return (
    <SafeAreaView style={screenStyles.container}>
      {/* Page Header */}
      <View style={screenStyles.pageHeader}>
        <View>
          <Text style={screenStyles.pageTitle}>Service Reports</Text>
          <Text style={screenStyles.pageSub}>
            Manage machine maintenance logs
          </Text>
        </View>

        <TouchableOpacity
          style={screenStyles.pendingBtn}
          onPress={() => setShowPendingModal(true)}
        >
          <View style={screenStyles.pendingBtnIcon}>
            <Ionicons name="time-outline" size={14} color="#d97706" />
          </View>
          <Text style={screenStyles.pendingBtnText}>Pending</Text>
          {pendingServices.length > 0 && (
            <View style={screenStyles.pendingBadge}>
              <Text style={screenStyles.pendingBadgeText}>
                {pendingServices.length}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Status Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={screenStyles.pillsRow}
        >
          {STATUS_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value || "all"}
              style={[
                screenStyles.pill,
                filters.status === option.value && screenStyles.pillActive,
              ]}
              onPress={() => handleFilterChange("status", option.value)}
            >
              {option.value && (
                <View
                  style={[
                    screenStyles.pillDot,
                    {
                      backgroundColor:
                        option.value === "operational"
                          ? "#16a34a"
                          : option.value === "maintenance"
                          ? "#d97706"
                          : "#ef4444",
                    },
                  ]}
                />
              )}
              <Text style={screenStyles.pillLabel}>{option.label}</Text>
              <Text style={screenStyles.pillCount}>
                {option.value
                  ? machines.filter((m) => m.status === option.value).length
                  : machines.length}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Search & Filter Card ── */}
        <View style={screenStyles.filterCard}>
          {/* Status Filter */}
          <View style={screenStyles.filterRow}>
            <TouchableOpacity
              style={screenStyles.filterInput}
              onPress={() => {
                setShowStatusDropdown(!showStatusDropdown);
                setShowLocationDropdown(false);
              }}
            >
              <Ionicons name="funnel-outline" size={16} color="#6b7280" />
              <Text
                style={[
                  screenStyles.filterInputText,
                  !filters.status && { color: "#9ca3af" },
                ]}
              >
                {filters.status
                  ? STATUS_OPTIONS.find((o) => o.value === filters.status)
                      ?.label
                  : "Filter by status"}
              </Text>
              <Ionicons name="chevron-down" size={14} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={screenStyles.searchRow}>
            <Ionicons name="search-outline" size={16} color="#9ca3af" />
            <TextInput
              style={screenStyles.searchInput}
              placeholder="Search machines by name..."
              value={filters.search}
              onChangeText={(text) => handleFilterChange("search", text)}
              placeholderTextColor="#9ca3af"
            />
          </View>

          {/* Location / Client Filter */}
          <TouchableOpacity
            style={screenStyles.searchRow}
            onPress={() => {
              setShowLocationDropdown(!showLocationDropdown);
              setShowStatusDropdown(false);
              setLocationSearch("");
            }}
          >
            <Ionicons name="location-outline" size={16} color="#6b7280" />
            <Text
              style={[
                { flex: 1, fontSize: 13, color: "#111827" },
                !filters.location && { color: "#9ca3af" },
              ]}
            >
              {filters.location || "Filter by location / client"}
            </Text>
            <Ionicons name="chevron-down" size={14} color="#9ca3af" />
          </TouchableOpacity>

          {/* Status Dropdown */}
          {showStatusDropdown && (
            <View style={screenStyles.dropdown}>
              {STATUS_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.value || "all"}
                  style={[
                    screenStyles.dropdownItem,
                    filters.status === option.value &&
                      screenStyles.dropdownItemActive,
                  ]}
                  onPress={() => {
                    handleFilterChange("status", option.value);
                    setShowStatusDropdown(false);
                  }}
                >
                  <Text style={screenStyles.dropdownText}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Location Dropdown (Searchable) */}
          {showLocationDropdown && (
            <View style={[screenStyles.dropdown, { maxHeight: 250 }]}>
              {/* Search input inside dropdown */}
              <View
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderBottomWidth: 1,
                  borderBottomColor: "#f3f4f6",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#f9fafb",
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    height: 36,
                  }}
                >
                  <Ionicons name="search" size={14} color="#9ca3af" />
                  <TextInput
                    style={{
                      flex: 1,
                      fontSize: 12,
                      color: "#111827",
                      marginLeft: 6,
                    }}
                    placeholder="Search location..."
                    value={locationSearch}
                    onChangeText={setLocationSearch}
                    placeholderTextColor="#9ca3af"
                    autoFocus
                  />
                  {locationSearch.length > 0 && (
                    <TouchableOpacity onPress={() => setLocationSearch("")}>
                      <Ionicons
                        name="close-circle"
                        size={16}
                        color="#9ca3af"
                      />
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Location list */}
              <ScrollView style={{ maxHeight: 180 }} nestedScrollEnabled>
                {/* Clear filter option */}
                <TouchableOpacity
                  style={[
                    screenStyles.dropdownItem,
                    !filters.location && screenStyles.dropdownItemActive,
                  ]}
                  onPress={() => {
                    handleFilterChange("location", null);
                    setShowLocationDropdown(false);
                    setLocationSearch("");
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Ionicons name="globe-outline" size={14} color="#6b7280" />
                    <Text style={screenStyles.dropdownText}>
                      All Locations
                    </Text>
                  </View>
                </TouchableOpacity>

                {filteredLocations.map((location) => (
                  <TouchableOpacity
                    key={location}
                    style={[
                      screenStyles.dropdownItem,
                      filters.location === location &&
                        screenStyles.dropdownItemActive,
                    ]}
                    onPress={() => {
                      handleFilterChange("location", location);
                      setShowLocationDropdown(false);
                      setLocationSearch("");
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <Ionicons
                        name="location-outline"
                        size={14}
                        color="#6b7280"
                      />
                      <Text style={screenStyles.dropdownText}>{location}</Text>
                    </View>
                  </TouchableOpacity>
                ))}

                {filteredLocations.length === 0 && (
                  <View style={{ padding: 16, alignItems: "center" }}>
                    <Text style={{ fontSize: 12, color: "#9ca3af" }}>
                      No locations found
                    </Text>
                  </View>
                )}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <View style={screenStyles.activeFilters}>
            <Text style={screenStyles.activeFiltersLabel}>Filters:</Text>
            {filters.status && (
              <View style={screenStyles.filterChip}>
                <Text style={screenStyles.filterChipText} numberOfLines={1}>
                  {
                    STATUS_OPTIONS.find((o) => o.value === filters.status)
                      ?.label
                  }
                </Text>
                <TouchableOpacity
                  onPress={() => handleFilterChange("status", null)}
                >
                  <Ionicons name="close" size={14} color="#6b7280" />
                </TouchableOpacity>
              </View>
            )}
            {filters.location && (
              <View style={screenStyles.filterChip}>
                <Ionicons
                  name="location-outline"
                  size={10}
                  color="#6b7280"
                />
                <Text style={screenStyles.filterChipText} numberOfLines={1}>
                  {filters.location}
                </Text>
                <TouchableOpacity
                  onPress={() => handleFilterChange("location", null)}
                >
                  <Ionicons name="close" size={14} color="#6b7280" />
                </TouchableOpacity>
              </View>
            )}
            <TouchableOpacity onPress={clearFilters}>
              <Text style={screenStyles.clearAllText}>Clear all</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Results */}
        <View style={screenStyles.resultsHeader}>
          <Text style={screenStyles.resultsCount}>
            {filteredMachines.length} machine
            {filteredMachines.length !== 1 ? "s" : ""} found
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#2563eb"
            style={{ padding: 40 }}
          />
        ) : filteredMachines.length > 0 ? (
          <View style={screenStyles.cardsWrap}>
            {filteredMachines.map((machine) => renderMachineCard(machine))}
          </View>
        ) : (
          <View style={screenStyles.empty}>
            <View style={screenStyles.emptyIcon}>
              <Ionicons
                name="hardware-chip-outline"
                size={32}
                color="#d1d5db"
              />
            </View>
            <Text style={screenStyles.emptyTitle}>No machines found</Text>
            <Text style={screenStyles.emptySub}>
              {filters.search || filters.status
                ? "Try adjusting your filters or search criteria"
                : "Start by adding machines to your inventory"}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Pending Button */}
      <TouchableOpacity
        onPress={() => setShowPendingModal(true)}
        style={{
          position: "absolute",
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: "#f59e0b",
          alignItems: "center",
          justifyContent: "center",
          elevation: 8,
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          zIndex: 40,
        }}
      >
        <Ionicons name="time-outline" size={24} color="#fff" />
        {pendingServices.length > 0 && (
          <View
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              backgroundColor: "#ef4444",
              borderRadius: 10,
              minWidth: 20,
              height: 20,
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: 4,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 10, fontWeight: "700" }}>
              {pendingServices.length}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* ── Pending Services Modal ── */}
      <Modal
        visible={showPendingModal}
        animationType="slide"
        transparent
        statusBarTranslucent
      >
        <View style={{ flex: 1 }}>
          {/* Backdrop */}
          <TouchableOpacity
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(17,24,39,0.5)",
            }}
            activeOpacity={1}
            onPress={() => setShowPendingModal(false)}
          />

          {/* Modal Container */}
          <View
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              maxHeight: "85%",
              backgroundColor: "#fff",
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              ...(isSm && {
                position: "relative",
                marginTop: 80,
                marginHorizontal: "auto",
                maxWidth: 896,
                width: "90%",
                borderRadius: 16,
              }),
            }}
          >
            {/* Header */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                paddingHorizontal: 20,
                paddingVertical: 16,
                backgroundColor: "#f59e0b",
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <Ionicons name="hourglass-outline" size={20} color="#fff" />
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: "700",
                  }}
                >
                  Pending Services
                </Text>
                <View
                  style={{
                    backgroundColor: "rgba(255,255,255,0.2)",
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 12,
                  }}
                >
                  <Text style={{ color: "#fff", fontSize: 12 }}>
                    {pendingServices.length}
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <TouchableOpacity
                  onPress={() =>
                    setPendingServices([...SAMPLE_PENDING_SERVICES])
                  }
                >
                  <Ionicons
                    name="sync-outline"
                    size={20}
                    color="rgba(255,255,255,0.8)"
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setShowPendingModal(false)}
                >
                  <Ionicons name="close" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Table Header */}
            <View
              style={{
                flexDirection: "row",
                paddingHorizontal: 12,
                paddingVertical: 12,
                backgroundColor: "#f9fafb",
                borderBottomWidth: 1,
                borderBottomColor: "#e5e7eb",
              }}
            >
              <Text
                style={{
                  flex: 2,
                  fontSize: 11,
                  fontWeight: "600",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Machine
              </Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: 11,
                  fontWeight: "600",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Date
              </Text>
              <Text
                style={{
                  flex: 1,
                  fontSize: 11,
                  fontWeight: "600",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Status
              </Text>
              <Text
                style={{
                  flex: 1.5,
                  fontSize: 11,
                  fontWeight: "600",
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  textAlign: "right",
                }}
              >
                Actions
              </Text>
            </View>

            {/* Table Body */}
            <FlatList
              data={pendingServices}
              renderItem={renderPendingRow}
              keyExtractor={(item) => item.id}
              style={{ flex: 1 }}
              ListEmptyComponent={
                <View
                  style={{
                    alignItems: "center",
                    paddingVertical: 48,
                  }}
                >
                  <Ionicons name="archive-outline" size={48} color="#d1d5db" />
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#9ca3af",
                      marginTop: 12,
                    }}
                  >
                    No pending services found
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#d1d5db",
                      marginTop: 4,
                    }}
                  >
                    Drafts you save will appear here
                  </Text>
                </View>
              }
            />

            {/* Footer */}
            <View
              style={{
                paddingHorizontal: 20,
                paddingVertical: 12,
                backgroundColor: "#f9fafb",
                borderTopWidth: 1,
                borderTopColor: "#e5e7eb",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 11, color: "#9ca3af", flex: 1 }}>
                <Ionicons
                  name="information-circle-outline"
                  size={12}
                  color="#9ca3af"
                />{" "}
                Drafts are saved locally. Click Submit to complete.
              </Text>
              <TouchableOpacity onPress={() => setShowPendingModal(false)}>
                <Text
                  style={{
                    fontSize: 13,
                    color: "#6b7280",
                    fontWeight: "500",
                  }}
                >
                  Close
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ── Service Form Modal ── */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent
        statusBarTranslucent
      >
        {/* Backdrop */}
        <TouchableOpacity
          style={[sms.backdrop, isSm && sms.backdropSm]}
          activeOpacity={1}
          onPress={closeModal}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={[sms.container, isSm && sms.containerSm]}
          >
            {/* Header */}
            <View style={[sms.header, isSm && sms.headerSm]}>
              <View style={sms.headerTitles}>
                <Text style={[sms.headerTitle, isSm && sms.headerTitleSm]}>
                  Complete Service Report
                </Text>
                <Text style={[sms.headerSub, isSm && sms.headerSubSm]}>
                  Fill out the required fields to complete the service report
                </Text>
              </View>
              <TouchableOpacity style={sms.closeBtn} onPress={closeModal}>
                <Ionicons name="close" size={20} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Form */}
            <ScrollView
              style={sms.formScroll}
              showsVerticalScrollIndicator={false}
            >
              <View style={[sms.formContent, isSm && sms.formContentSm]}>
                <View style={[sms.grid, isLg && sms.gridLg]}>
                  {/* LEFT COLUMN */}
                  <View style={sms.column}>
                    {/* Service Type */}
                    <View>
                      <Text style={sms.label}>
                        Type of Service <Text style={sms.req}>*</Text>
                      </Text>
                      <View style={sms.checkGrid}>
                        {SERVICE_TYPES.map((type) => (
                          <TouchableOpacity
                            key={type}
                            style={[
                              sms.checkCard,
                              reportForm.serviceType.includes(type) &&
                                sms.checkCardActive,
                            ]}
                            onPress={() => handleServiceTypeToggle(type)}
                          >
                            <View
                              style={[
                                sms.checkbox,
                                reportForm.serviceType.includes(type) &&
                                  sms.checkboxActive,
                              ]}
                            >
                              {reportForm.serviceType.includes(type) && (
                                <Ionicons
                                  name="checkmark"
                                  size={12}
                                  color="#fff"
                                />
                              )}
                            </View>
                            <Text style={sms.checkLabel}>{type}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                      {showOthersInput && (
                        <View style={sms.othersInput}>
                          <TextInput
                            style={sms.input}
                            placeholder="Please specify..."
                            value={reportForm.othersType}
                            onChangeText={(text) =>
                              setReportForm((prev) => ({
                                ...prev,
                                othersType: text,
                              }))
                            }
                          />
                        </View>
                      )}
                    </View>

                    {/* Identification */}
                    <View>
                      <Text style={sms.label}>
                        Identification/Verification{" "}
                        <Text style={sms.req}>*</Text>
                      </Text>
                      <TextInput
                        style={sms.textarea}
                        multiline
                        numberOfLines={3}
                        placeholder="Enter identification details..."
                        value={reportForm.identification}
                        onChangeText={(text) =>
                          setReportForm((prev) => ({
                            ...prev,
                            identification: text,
                          }))
                        }
                      />
                    </View>

                    {/* Root Cause */}
                    <View>
                      <Text style={sms.label}>
                        Root Cause/Findings <Text style={sms.req}>*</Text>
                      </Text>
                      <TextInput
                        style={sms.textarea}
                        multiline
                        numberOfLines={3}
                        placeholder="Describe the root cause..."
                        value={reportForm.rootCause}
                        onChangeText={(text) =>
                          setReportForm((prev) => ({
                            ...prev,
                            rootCause: text,
                          }))
                        }
                      />
                    </View>

                    {/* Action Taken */}
                    <View>
                      <Text style={sms.label}>
                        Action Taken <Text style={sms.req}>*</Text>
                      </Text>
                      <TextInput
                        style={sms.textarea}
                        multiline
                        numberOfLines={3}
                        placeholder="Describe actions taken..."
                        value={reportForm.actionTaken}
                        onChangeText={(text) =>
                          setReportForm((prev) => ({
                            ...prev,
                            actionTaken: text,
                          }))
                        }
                      />
                    </View>
                  </View>

                  {/* RIGHT COLUMN */}
                  <View style={sms.column}>
                    {/* Equipment Status */}
                    <View>
                      <Text style={sms.label}>
                        Equipment Status <Text style={sms.req}>*</Text>
                      </Text>
                      <View style={sms.statusRow}>
                        {["Operational", "Not Operational"].map((status) => (
                          <TouchableOpacity
                            key={status}
                            style={[
                              sms.statusCard,
                              reportForm.equipmentStatus === status &&
                                sms.statusCardActive,
                            ]}
                            onPress={() =>
                              setReportForm((prev) => ({
                                ...prev,
                                equipmentStatus: status as
                                  | "Operational"
                                  | "Not Operational",
                              }))
                            }
                          >
                            <View
                              style={[
                                sms.radio,
                                reportForm.equipmentStatus === status &&
                                  sms.radioActive,
                              ]}
                            >
                              {reportForm.equipmentStatus === status && (
                                <View style={sms.radioDot} />
                              )}
                            </View>
                            <Text style={sms.statusLabel}>{status}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>

                    {/* Recommendations */}
                    <View>
                      <Text style={sms.label}>Recommendations</Text>
                      <TextInput
                        style={sms.textarea}
                        multiline
                        numberOfLines={3}
                        placeholder="Enter recommendations..."
                        value={reportForm.recommendations}
                        onChangeText={(text) =>
                          setReportForm((prev) => ({
                            ...prev,
                            recommendations: text,
                          }))
                        }
                      />
                    </View>

                    {/* Parts Replaced */}
                    <View>
                      <Text style={sms.label}>Parts Replaced</Text>
                      <View style={sms.partsContainer}>
                        {reportForm.partsReplaced.map((part) => (
                          <View key={part.id} style={sms.partsRow}>
                            <TextInput
                              style={[
                                sms.input,
                                sms.partsQty,
                                isSm && sms.partsQtySm,
                              ]}
                              placeholder="Qty"
                              value={String(part.qty)}
                              onChangeText={(text) =>
                                handlePartChange(
                                  part.id,
                                  "qty",
                                  parseInt(text) || 0
                                )
                              }
                              keyboardType="numeric"
                            />
                            <TextInput
                              style={[sms.input, sms.partsPart]}
                              placeholder="Particulars"
                              value={part.particulars}
                              onChangeText={(text) =>
                                handlePartChange(
                                  part.id,
                                  "particulars",
                                  text
                                )
                              }
                            />
                            <TextInput
                              style={[
                                sms.input,
                                sms.partsSi,
                                isSm && sms.partsSiSm,
                              ]}
                              placeholder="S.I./D.R. No."
                              value={part.siDrNo}
                              onChangeText={(text) =>
                                handlePartChange(part.id, "siDrNo", text)
                              }
                            />
                            <TouchableOpacity
                              onPress={() => handleRemovePart(part.id)}
                              style={{ justifyContent: "center" }}
                            >
                              <Ionicons
                                name="trash-outline"
                                size={18}
                                color="#ef4444"
                              />
                            </TouchableOpacity>
                          </View>
                        ))}
                      </View>
                      <TouchableOpacity
                        style={sms.addPartBtn}
                        onPress={handleAddPart}
                      >
                        <Ionicons
                          name="add-circle-outline"
                          size={18}
                          color="#2563eb"
                        />
                        <Text style={sms.addPartText}>Add Another Part</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Upload Areas */}
                    {renderUploadArea("Before Images", "(Max 5)", 0, "camera-outline")}
                    {renderUploadArea("After Images", "(Max 5)", 0, "camera-outline")}
                    {renderUploadArea("Service Images", "(Max 10)", 0, "camera-outline")}
                    {renderUploadArea("Calibration Images", "(Max 10)", 0, "camera-outline")}
                  </View>
                </View>

                {/* Signature Section */}
                <View style={sms.sectionDivider}>
                  <View style={sms.dividerLine} />
                  <Text style={sms.dividerText}>MEDTECH E-SIGNATURE</Text>
                  <View style={sms.dividerLine} />
                </View>
                <View style={{ marginTop: 6 }}>
                  <Text style={sms.label}>
                    <Ionicons name="create-outline" size={14} color="#3b82f6" />{" "}
                    MedTech E-Signature <Text style={sms.req}>*</Text>
                  </Text>
                  <View
                    style={[
                      sms.signatureContainer,
                      isSm && sms.signatureContainerSm,
                    ]}
                  >
                    <View style={sms.signatureCanvas}>
                      <View style={sms.canvas}>
                        <View
                          style={{
                            flex: 1,
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Text style={{ color: "#9ca3af", fontSize: 14 }}>
                            Signature Pad
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={sms.signatureActions}>
                      <TouchableOpacity style={sms.sigActionBtn}>
                        <Ionicons name="trash-outline" size={16} color="#374151" />
                        <Text style={sms.sigActionText}>Clear</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={sms.sigActionBtn}>
                        <Ionicons name="arrow-undo-outline" size={16} color="#374151" />
                        <Text style={sms.sigActionText}>Undo</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>

                {/* Personnel Section */}
                <View style={{ marginTop: 20 }}>
                  <View style={[sms.personnelGrid, isLg && sms.personnelGridLg]}>
                    <View style={sms.personnelCol}>
                      <Text style={sms.label}>
                        <Ionicons name="person-outline" size={14} color="#3b82f6" />{" "}
                        Approved By (MedTech) <Text style={sms.req}>*</Text>
                      </Text>
                      <TextInput
                        style={sms.input}
                        placeholder="Enter name of MedTech approver"
                        value={reportForm.approvedBy}
                        onChangeText={(text) =>
                          setReportForm((prev) => ({ ...prev, approvedBy: text }))
                        }
                      />
                      <Text style={sms.helperText}>
                        The person who will approve this service report
                      </Text>
                    </View>
                    <View style={sms.personnelCol}>
                      <Text style={sms.label}>
                        <Ionicons name="person-outline" size={14} color="#3b82f6" />{" "}
                        Service Engineer
                      </Text>
                      <View style={sms.personnelCard}>
                        <Text style={sms.personnelName}>
                          {reportForm.serviceEngineer}
                        </Text>
                        <View style={sms.personnelRole}>
                          <Ionicons name="business-outline" size={12} color="#9ca3af" />
                          <Text style={{ fontSize: 12, color: "#9ca3af" }}>
                            {reportForm.serviceEngineerDepartment}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>

            {/* Footer */}
            <View style={[sms.footer, isSm && sms.footerSm]}>
              <View style={[sms.footerInner, isSm && sms.footerInnerSm]}>
                <View style={sms.footerLeft}>
                  <TouchableOpacity
                    style={[sms.draftBtn, isSm && sms.draftBtnSm]}
                    onPress={handleSaveDraft}
                  >
                    <Ionicons name="save-outline" size={16} color="#92400e" />
                    <Text style={sms.draftBtnText}>Save Draft</Text>
                  </TouchableOpacity>
                </View>
                <View style={sms.footerRight}>
                  <TouchableOpacity
                    style={[sms.cancelBtn, isSm && sms.cancelBtnSm]}
                    onPress={closeModal}
                  >
                    <Text style={sms.cancelBtnText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[sms.submitBtn, isSm && sms.submitBtnSm]}
                    onPress={handleSubmit}
                  >
                    <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                    <Text style={sms.submitBtnText}>Complete Service</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}