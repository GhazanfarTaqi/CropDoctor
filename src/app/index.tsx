import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { signOut } from "../../lib/auth";

const crops = [
  { id: "tomato", urdu: "ٹماٹر", english: "Tomato", icon: "🍅" },
  { id: "maize", urdu: "مکئی", english: "Maize", icon: "🌽" },
  { id: "potato", urdu: "آلو", english: "Potato", icon: "🥔" },
] as const;

const recentChecks = [
  {
    id: "tomato",
    title: "ٹماٹر · پچھیتا جھلساؤ",
    date: "۳ دسمبر",
    status: "واضح",
    statusType: "clear",
    leaf: "🍂",
  },
  {
    id: "potato",
    title: "آلو · صحت مند",
    date: "۱ دسمبر",
    status: "واضح",
    statusType: "clear",
    leaf: "🌿",
  },
  {
    id: "maize",
    title: "مکئی · غیر یقینی",
    date: "۲۸ نومبر",
    status: "ماہر جانچ",
    statusType: "review",
    leaf: "🍃",
  },
] as const;

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="لاگ آؤٹ"
            onPress={signOut}
            hitSlop={8}
            style={({ pressed }) => [styles.logout, pressed && styles.pressed]}
          >
            <Text style={styles.logoutText}>لاگ آؤٹ</Text>
          </Pressable>
          <View style={{ flex: 1 }} />
          <Text style={styles.brandEnglish}>CropDoctor</Text>
          <Text style={styles.brandUrdu}>کراپ ڈاکٹر</Text>
          <Image
            source={require("../../assets/images/Logo.jpg")}
            style={styles.logo}
            resizeMode="cover"
            accessibilityLabel="CropDoctor logo"
          />
        </View>

        <View style={styles.intro}>
          <Text style={styles.title} accessibilityRole="header">
            اپنی فصل چنیں
          </Text>
          <Text style={styles.subtitle}>پھر بیمار پتے کی تصویر لیں</Text>
        </View>

        <View style={styles.cropList}>
          {crops.map((crop) => {
            return (
              <Pressable
                key={crop.id}
                accessibilityRole="button"
                accessibilityLabel={`${crop.english}, ${crop.urdu}`}
                onPress={() =>
                  router.navigate({
                    pathname: "/capture",
                    params: { crop: crop.id },
                  })
                }
                style={({ pressed }) => [
                  styles.cropCard,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.cropIcon}>{crop.icon}</Text>
                <Text style={styles.cropUrdu}>{crop.urdu}</Text>
                <Text style={styles.cropEnglish}>{crop.english}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.sectionHeading}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="سب دیکھیں"
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.seeAll}>‹  سب دیکھیں</Text>
          </Pressable>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            حالیہ جانچ
          </Text>
        </View>

        <View style={styles.checkList}>
          {recentChecks.map((check) => (
            <View key={check.id} style={styles.checkCard}>
              <View
                style={[
                  styles.statusPill,
                  check.statusType === "review"
                    ? styles.reviewPill
                    : styles.clearPill,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    check.statusType === "review"
                      ? styles.reviewText
                      : styles.clearText,
                  ]}
                >
                  {check.statusType === "review" ? "◎ " : "✓ "}
                  {check.status}
                </Text>
              </View>
              <View style={styles.checkDetails}>
                <Text style={styles.checkTitle} numberOfLines={1}>
                  {check.title}
                </Text>
                <Text style={styles.checkDate}>{check.date}</Text>
              </View>
              <View style={styles.leafTile}>
                <Text style={styles.leafIcon}>{check.leaf}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>☼</Text>
          <Text style={styles.tipText}>
            بہتر نتیجے کے لیے دن کی روشنی میں ایک پتے کی صاف تصویر لیں۔
          </Text>
        </View>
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  brandRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 10,
  },
  logout: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DDD8C4",
    backgroundColor: "#FFFFFF",
  },
  logoutText: {
    color: "#9B2C2C",
    fontSize: 14,
    fontWeight: "600",
    writingDirection: "rtl",
  },
  brandEnglish: {
    color: "#53665C",
    fontSize: 14,
    fontWeight: "500",
  },
  brandUrdu: {
    color: "#172A20",
    fontSize: 23,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  intro: {
    alignItems: "flex-end",
    marginTop: 28,
    marginBottom: 24,
  },
  title: {
    color: "#172A20",
    fontSize: 32,
    fontWeight: "700",
    lineHeight: 46,
    writingDirection: "rtl",
    textAlign: "right",
  },
  subtitle: {
    color: "#64746A",
    fontSize: 19,
    lineHeight: 31,
    marginTop: 4,
    writingDirection: "rtl",
    textAlign: "right",
  },
  cropList: {
    flexDirection: "row",
    gap: 12,
  },
  cropCard: {
    flex: 1,
    minWidth: 0,
    height: 174,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#DDD8C4",
    borderWidth: 1.5,
    borderRadius: 22,
    paddingHorizontal: 4,
  },
  pressed: {
    opacity: 0.78,
  },
  cropIcon: {
    fontSize: 43,
    lineHeight: 54,
    marginBottom: 8,
  },
  cropUrdu: {
    color: "#172A20",
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 35,
    writingDirection: "rtl",
    textAlign: "center",
  },
  cropEnglish: {
    color: "#596A60",
    fontSize: 16,
    marginTop: 4,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 28,
    marginBottom: 16,
  },
  seeAll: {
    color: "#216341",
    fontSize: 18,
    fontWeight: "600",
    writingDirection: "rtl",
  },
  sectionTitle: {
    color: "#172A20",
    fontSize: 24,
    fontWeight: "700",
    writingDirection: "rtl",
    textAlign: "right",
  },
  checkList: {
    gap: 10,
  },
  checkCard: {
    minHeight: 90,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E9E3D2",
    borderWidth: 1,
    borderRadius: 20,
    padding: 12,
    gap: 10,
  },
  statusPill: {
    minHeight: 42,
    paddingHorizontal: 11,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  clearPill: {
    backgroundColor: "#E1EFE2",
  },
  reviewPill: {
    backgroundColor: "#E0EAF9",
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    writingDirection: "rtl",
    textAlign: "center",
  },
  clearText: {
    color: "#216341",
  },
  reviewText: {
    color: "#285B96",
  },
  checkDetails: {
    flex: 1,
    alignItems: "flex-end",
    minWidth: 0,
  },
  checkTitle: {
    width: "100%",
    color: "#172A20",
    fontSize: 19,
    fontWeight: "700",
    lineHeight: 27,
    writingDirection: "rtl",
    textAlign: "right",
  },
  checkDate: {
    color: "#65756A",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 2,
    writingDirection: "rtl",
    textAlign: "right",
  },
  leafTile: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "#E0EEE0",
  },
  leafIcon: {
    fontSize: 30,
  },
  tipCard: {
    minHeight: 88,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FCE9C8",
    borderRadius: 20,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 12,
  },
  tipIcon: {
    color: "#76501C",
    fontSize: 32,
  },
  tipText: {
    flex: 1,
    color: "#76501C",
    fontSize: 18,
    lineHeight: 30,
    writingDirection: "rtl",
    textAlign: "right",
  },
});
