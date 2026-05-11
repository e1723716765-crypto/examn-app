import { StyleSheet } from "react-native";

export const colors = {
  background: "#F5F7FB",
  surface: "#FFFFFF",
  primary: "#1976D2",
  primaryDark: "#0D47A1",
  success: "#2E7D32",
  danger: "#D32F2F",
  warning: "#F9A825",
  text: "#1F2937",
  muted: "#6B7280",
  border: "#E5E7EB",
};

const appStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: colors.text,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: colors.muted,
  },

  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "700",
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  iconText: {
    fontSize: 24,
  },

  gadgetName: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },

  brand: {
    marginTop: 4,
    color: colors.muted,
  },

  categoryPill: {
    alignSelf: "flex-start",
    marginTop: 10,
    backgroundColor: "#E8F0FE",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 30,
  },

  categoryText: {
    color: colors.primary,
    fontWeight: "600",
    fontSize: 12,
  },

  price: {
    color: colors.success,
    fontWeight: "700",
    fontSize: 20,
    textAlign: "right",
  },

  year: {
    marginTop: 8,
    color: colors.muted,
    textAlign: "right",
  },

  fab: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  fabText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "300",
  },

  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 18,
    elevation: 4,
  },

  heroIcon: {
    fontSize: 46,
    marginBottom: 12,
  },

  heroTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    elevation: 3,
  },

  label: {
    color: colors.muted,
    marginBottom: 8,
    fontSize: 14,
  },

  value: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.text,
  },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  col: {
    flex: 1,
  },

  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 15,
  },

  helperText: {
    marginTop: -8,
    marginBottom: 14,
    color: colors.muted,
    fontSize: 12,
  },

  buttonPrimary: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },

  buttonSuccess: {
    backgroundColor: colors.success,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },

  buttonDanger: {
    backgroundColor: colors.danger,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },

  buttonSecondary: {
    backgroundColor: "#e08f8f",
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "#dfbbbb",
    fontWeight: "700",
    fontSize: 16,
  },

  emptyText: {
    marginTop: 70,
    textAlign: "center",
    color: colors.muted,
    fontSize: 16,
  },
});

export default appStyles;