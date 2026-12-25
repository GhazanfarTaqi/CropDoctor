import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function AuthScreen({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brand}>
            <Image
              source={require("../assets/images/Logo.jpg")}
              style={styles.logo}
              accessibilityLabel="CropDoctor logo"
            />
            <Text style={styles.brandUrdu}>کراپ ڈاکٹر</Text>
            <Text style={styles.brandEnglish}>CropDoctor</Text>
          </View>

          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <View style={styles.form}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function Field({ label, ...props }: { label: string } & TextInputProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#9AA59E"
        style={styles.input}
        accessibilityLabel={label}
        {...props}
      />
    </View>
  );
}

export function PrimaryButton({
  label,
  loading,
  onPress,
}: {
  label: string;
  loading?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [styles.button, (pressed || loading) && styles.pressed]}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.buttonText}>{label}</Text>
      )}
    </Pressable>
  );
}

export function Message({ text, kind }: { text: string | null; kind: "error" | "info" }) {
  if (!text) return null;
  return (
    <View style={[styles.message, kind === "error" ? styles.errorBox : styles.infoBox]}>
      <Text style={[styles.messageText, { color: kind === "error" ? "#9B2C2C" : "#216341" }]}>
        {text}
      </Text>
    </View>
  );
}

export function SwitchLink({
  prompt,
  action,
  onPress,
}: {
  prompt: string;
  action: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.switchRow}>
      <Pressable
        accessibilityRole="link"
        onPress={onPress}
        hitSlop={8}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.switchAction}>{action}</Text>
      </Pressable>
      <Text style={styles.switchPrompt}>{prompt}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F5F2E8" },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 32, paddingBottom: 32 },
  brand: { alignItems: "center", marginBottom: 28 },
  logo: { width: 84, height: 84, borderRadius: 42, marginBottom: 12 },
  brandUrdu: { color: "#172A20", fontSize: 26, fontWeight: "700", writingDirection: "rtl" },
  brandEnglish: { color: "#53665C", fontSize: 15, fontWeight: "500", marginTop: 2 },
  title: {
    color: "#172A20",
    fontSize: 30,
    fontWeight: "700",
    lineHeight: 44,
    textAlign: "right",
    writingDirection: "rtl",
  },
  subtitle: {
    color: "#64746A",
    fontSize: 17,
    lineHeight: 28,
    textAlign: "right",
    writingDirection: "rtl",
    marginTop: 4,
  },
  form: { marginTop: 24, gap: 16 },
  field: { gap: 6 },
  label: {
    color: "#172A20",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "right",
    writingDirection: "rtl",
  },
  input: {
    minHeight: 54,
    backgroundColor: "#FFFFFF",
    borderColor: "#DDD8C4",
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 17,
    color: "#172A20",
  },
  button: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: "#216341",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonText: { color: "#FFFFFF", fontSize: 20, fontWeight: "700", writingDirection: "rtl" },
  pressed: { opacity: 0.78 },
  message: { borderRadius: 14, padding: 12 },
  errorBox: { backgroundColor: "#FBE3E1" },
  infoBox: { backgroundColor: "#E1EFE2" },
  messageText: { fontSize: 15, lineHeight: 24, textAlign: "right", writingDirection: "rtl" },
  switchRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
  },
  switchPrompt: { color: "#64746A", fontSize: 16, writingDirection: "rtl" },
  switchAction: { color: "#216341", fontSize: 16, fontWeight: "700", writingDirection: "rtl" },
});
