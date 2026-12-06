import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const crops = {
  tomato: { urdu: "ٹماٹر", icon: "🍅" },
  maize: { urdu: "مکئی", icon: "🌽" },
  potato: { urdu: "آلو", icon: "🥔" },
} as const;

const tips = ["دن کی روشنی", "ایک پتے", "پتہ ساکن رکھیں"];

function LeafIllustration() {
  return (
    <View style={styles.leaf}>
      <View style={styles.leafStem} />
      <View style={[styles.leafVein, styles.veinLeftTop]} />
      <View style={[styles.leafVein, styles.veinRightTop]} />
      <View style={[styles.leafVein, styles.veinLeftBottom]} />
      <View style={[styles.leafVein, styles.veinRightBottom]} />
      <View style={[styles.leafSpot, styles.spotOne]} />
      <View style={[styles.leafSpot, styles.spotTwo]} />
      <View style={[styles.leafSpot, styles.spotThree]} />
      <View style={[styles.leafSpot, styles.spotFour]} />
      <View style={[styles.leafSpot, styles.spotFive]} />
    </View>
  );
}

function FrameCorner({
  position,
}: {
  position: "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
}) {
  return <View style={[styles.corner, styles[position]]} />;
}

export default function Capture() {
  const router = useRouter();
  const { crop } = useLocalSearchParams<{ crop?: string }>();
  const selectedCrop =
    Object.entries(crops).find(([id]) => id === crop)?.[1] ?? crops.tomato;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.cropBadge}>
            <Text style={styles.cropBadgeText}>{selectedCrop.urdu}</Text>
            <Text style={styles.cropBadgeIcon}>{selectedCrop.icon}</Text>
          </View>
          <View style={styles.headerSpacer} />
          <Text style={styles.title} accessibilityRole="header">
            تصویر لیں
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

        <View style={styles.preview}>
          <FrameCorner position="topLeft" />
          <FrameCorner position="topRight" />
          <FrameCorner position="bottomLeft" />
          <FrameCorner position="bottomRight" />
          <LeafIllustration />
          <View style={styles.previewLabel}>
            <Text style={styles.previewLabelText}>تصویر کا جائزہ لیں</Text>
          </View>
        </View>

        <View style={styles.tips}>
          {tips.map((tip) => (
            <View key={tip} style={styles.tip}>
              <Text style={styles.tipCheck}>✓</Text>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="تصویر استعمال کریں"
          onPress={() => router.navigate("/treatment")}
          style={({ pressed }) => [
            styles.primaryAction,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.primaryActionText}>تصویر استعمال کریں</Text>
          <Text style={styles.primaryActionIcon}>✓</Text>
        </Pressable>

        <View style={styles.secondaryActions}>
          <View style={styles.secondaryAction}>
            <Text style={styles.secondaryActionText}>گیلری سے چنیں</Text>
            <Text style={styles.secondaryActionIcon}>▣</Text>
          </View>
          <View style={styles.secondaryAction}>
            <Text style={styles.secondaryActionText}>دوبارہ لیں</Text>
            <Text style={styles.secondaryActionIcon}>▣</Text>
          </View>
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
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  header: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  cropBadge: {
    minWidth: 94,
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DDD8C4",
    borderRadius: 28,
    paddingHorizontal: 14,
  },
  cropBadgeText: {
    color: "#172A20",
    fontSize: 17,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  cropBadgeIcon: {
    fontSize: 20,
  },
  headerSpacer: {
    flex: 1,
  },
  title: {
    color: "#172A20",
    fontSize: 26,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  backButton: {
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#DDD8C4",
    borderRadius: 25,
  },
  backArrow: {
    color: "#172A20",
    fontSize: 36,
    lineHeight: 40,
    marginTop: -4,
  },
  preview: {
    width: "100%",
    aspectRatio: 0.72,
    minHeight: 360,
    maxHeight: 560,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    backgroundColor: "#24332B",
    borderRadius: 26,
  },
  corner: {
    position: "absolute",
    width: 44,
    height: 44,
    borderColor: "#FFFFFF",
    borderWidth: 4,
  },
  topLeft: {
    top: 16,
    left: 16,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 12,
  },
  topRight: {
    top: 16,
    right: 16,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 12,
  },
  bottomLeft: {
    bottom: 16,
    left: 16,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 12,
  },
  bottomRight: {
    right: 16,
    bottom: 16,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 12,
  },
  leaf: {
    width: 166,
    height: 220,
    backgroundColor: "#609C67",
    borderTopLeftRadius: 112,
    borderTopRightRadius: 112,
    borderBottomLeftRadius: 102,
    borderBottomRightRadius: 102,
    overflow: "hidden",
  },
  leafStem: {
    position: "absolute",
    width: 7,
    height: 188,
    left: 80,
    top: 16,
    backgroundColor: "#286B3D",
    borderRadius: 4,
  },
  leafVein: {
    position: "absolute",
    width: 68,
    height: 6,
    backgroundColor: "#286B3D",
    borderRadius: 4,
  },
  veinLeftTop: {
    left: 22,
    top: 73,
    transform: [{ rotate: "32deg" }],
  },
  veinRightTop: {
    right: 20,
    top: 73,
    transform: [{ rotate: "-32deg" }],
  },
  veinLeftBottom: {
    left: 18,
    top: 119,
    transform: [{ rotate: "28deg" }],
  },
  veinRightBottom: {
    right: 16,
    top: 119,
    transform: [{ rotate: "-28deg" }],
  },
  leafSpot: {
    position: "absolute",
    width: 21,
    height: 21,
    backgroundColor: "#76502C",
    borderRadius: 11,
  },
  spotOne: {
    left: 41,
    top: 64,
  },
  spotTwo: {
    right: 37,
    top: 47,
    width: 24,
    height: 24,
  },
  spotThree: {
    right: 42,
    top: 106,
  },
  spotFour: {
    left: 40,
    top: 143,
    width: 30,
    height: 30,
  },
  spotFive: {
    right: 36,
    top: 153,
    width: 27,
    height: 27,
  },
  previewLabel: {
    position: "absolute",
    bottom: 24,
    alignSelf: "center",
    backgroundColor: "#17221D",
    borderRadius: 26,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  previewLabelText: {
    color: "#FFFFFF",
    fontSize: 17,
    writingDirection: "rtl",
  },
  tips: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 8,
    marginTop: 16,
  },
  tip: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1DCCB",
    borderRadius: 22,
    paddingHorizontal: 14,
  },
  tipCheck: {
    color: "#216341",
    fontSize: 17,
    fontWeight: "700",
  },
  tipText: {
    color: "#35483D",
    fontSize: 16,
    writingDirection: "rtl",
  },
  primaryAction: {
    minHeight: 64,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: "#216341",
    borderRadius: 20,
    marginTop: 18,
    paddingHorizontal: 18,
  },
  primaryActionText: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  primaryActionIcon: {
    width: 25,
    height: 25,
    color: "#FFFFFF",
    borderColor: "#FFFFFF",
    borderWidth: 2,
    borderRadius: 13,
    fontSize: 17,
    fontWeight: "700",
    lineHeight: 22,
    textAlign: "center",
  },
  secondaryActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 12,
  },
  secondaryAction: {
    minHeight: 58,
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderColor: "#216341",
    borderWidth: 1.5,
    borderRadius: 17,
    paddingHorizontal: 8,
  },
  secondaryActionText: {
    color: "#216341",
    fontSize: 17,
    fontWeight: "700",
    writingDirection: "rtl",
  },
  secondaryActionIcon: {
    color: "#216341",
    fontSize: 22,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.78,
  },
});
