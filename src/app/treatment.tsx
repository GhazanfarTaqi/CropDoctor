import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const treatments = [
  "متاثرہ پتے اور شاخیں توڑ کر کھیت سے باہر دفن کر دیں۔",
  "اپنے علاقے کے زرعی مرکز سے منظور شدہ پھپھوندی کش دوا کا مشورہ لیں۔",
  "دوا ہمیشہ پیکٹ پر لکھی ہدایات کے مطابق استعمال کریں۔",
];

const prevention = [
  "پودوں کے درمیان فاصلہ رکھیں تاکہ ہوا گزر سکے۔",
  "پانی جڑ کے پاس دیں، پتوں پر نہ ڈالیں۔",
  "اگلی فصل میں اسی کھیت میں ٹماٹر یا آلو نہ لگائیں۔",
];

function AdviceSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <View style={styles.adviceSection}>
      <Text style={styles.sectionTitle} accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.adviceList}>
        {items.map((item, index) => (
          <View key={item} style={styles.adviceCard}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepNumber}>
                {["۱", "۲", "۳"][index]}
              </Text>
            </View>
            <Text style={styles.adviceText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function Treatment() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle} accessibilityRole="header">
            علاج اور بچاؤ
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="واپس جائیں"
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.backArrow}>›</Text>
          </Pressable>
        </View>

        <View style={styles.diagnosis}>
          <View style={styles.diagnosisText}>
            <Text style={styles.diagnosisTitle}>پچھیتا جھلساؤ</Text>
            <Text style={styles.cropName}>ٹماٹر</Text>
          </View>
          <View style={styles.leafTile}>
            <Text style={styles.leafIcon}>🍃</Text>
          </View>
        </View>

        <View style={styles.audioCard}>
          <View style={styles.audioDetails}>
            <View style={styles.audioTitleRow}>
              <Text style={styles.speakerIcon}>◖))</Text>
              <Text style={styles.audioTitle}>ہدایات سنیں</Text>
            </View>
            <Text style={styles.audioSubtitle}>علاج اور بچاؤ کی آڈیو</Text>
          </View>
          <View style={styles.playButton}>
            <Text style={styles.playIcon}>▶</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>

        <AdviceSection title="علاج" items={treatments} />
        <AdviceSection title="بچاؤ" items={prevention} />

        <Text style={styles.source}>ماخذ: زرعی ایڈوائزری کا نام</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F2E8",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  header: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 12,
  },
  headerTitle: {
    color: "#172A20",
    fontSize: 22,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DDD8C4",
    borderRadius: 24,
  },
  backArrow: {
    color: "#172A20",
    fontSize: 34,
    lineHeight: 38,
    marginTop: -4,
  },
  diagnosis: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 14,
    marginBottom: 18,
  },
  diagnosisText: {
    alignItems: "flex-end",
  },
  diagnosisTitle: {
    color: "#172A20",
    fontSize: 23,
    fontWeight: "700",
    writingDirection: "rtl",
    textAlign: "right",
  },
  cropName: {
    color: "#66756C",
    fontSize: 14,
    marginTop: 2,
    writingDirection: "rtl",
    textAlign: "right",
  },
  leafTile: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E0EEE0",
    borderRadius: 15,
  },
  leafIcon: {
    fontSize: 27,
  },
  audioCard: {
    minHeight: 122,
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#216341",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 30,
  },
  audioDetails: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 12,
  },
  audioTitleRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
  },
  speakerIcon: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  audioTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  audioSubtitle: {
    color: "#DBE9DF",
    fontSize: 14,
    marginTop: 3,
    writingDirection: "rtl",
    textAlign: "right",
  },
  playButton: {
    width: 62,
    height: 62,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 31,
  },
  playIcon: {
    color: "#216341",
    fontSize: 22,
    marginLeft: 3,
  },
  progressTrack: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 15,
    height: 7,
    overflow: "hidden",
    backgroundColor: "#6A987E",
    borderRadius: 4,
  },
  progressFill: {
    width: "0%",
    height: "100%",
    backgroundColor: "#FFFFFF",
  },
  adviceSection: {
    marginTop: 20,
  },
  sectionTitle: {
    color: "#216341",
    fontSize: 21,
    fontWeight: "700",
    marginBottom: 10,
    writingDirection: "rtl",
    textAlign: "right",
  },
  adviceList: {
    gap: 9,
  },
  adviceCard: {
    minHeight: 76,
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E9E3D2",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 13,
    gap: 10,
  },
  stepBadge: {
    width: 34,
    height: 34,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#216341",
    borderRadius: 17,
  },
  stepNumber: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  adviceText: {
    flex: 1,
    color: "#334239",
    fontSize: 16,
    lineHeight: 27,
    paddingTop: 1,
    writingDirection: "rtl",
    textAlign: "right",
  },
  source: {
    color: "#6B786F",
    fontSize: 13,
    marginTop: 18,
    writingDirection: "rtl",
    textAlign: "right",
  },
  pressed: {
    opacity: 0.78,
  },
});
