import { ScrollView, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function InfoRoute() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fafafa" }}>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
        >
          <View
            style={{
              backgroundColor: "white",
              padding: 20,
              borderRadius: 12,
              borderCurve: "continuous",
              marginBottom: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
            }}
          >
            <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 16 }}>
              Info Tab
            </Text>
            <Text style={{ fontSize: 16, lineHeight: 24, color: "#666" }}>
              This screen also uses a nested SafeAreaProvider. The layout flash occurs
              when navigating between tabs because all tabs are pre-rendered with
              different bounded safe area measurements.
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#fff3e0",
              padding: 20,
              borderRadius: 12,
              borderCurve: "continuous",
              marginBottom: 20,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 12 }}>
              Issue Details
            </Text>
            <Text style={{ fontSize: 14, lineHeight: 20, color: "#ef6c00" }}>
              • NativeTabs pre-renders all tabs simultaneously at app launch{"\n"}
              • Each tab has its own SafeAreaProvider with bounded inset measurement{"\n"}
              • When switching tabs, insets change causing visible content jumps{"\n"}
              • The flash is most noticeable on the first navigation to each tab
            </Text>
          </View>

          {/* Add more content to demonstrate the flash */}
          {Array.from({ length: 12 }, (_, i) => (
            <View
              key={i}
              style={{
                backgroundColor: i % 3 === 0 ? "#e8eaf6" : i % 3 === 1 ? "#f1f8e9" : "#fce4ec",
                padding: 16,
                borderRadius: 8,
                borderCurve: "continuous",
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "500" }}>
                Info Item {i + 1}
              </Text>
              <Text style={{ fontSize: 14, color: "#666", marginTop: 4 }}>
                Watch this content carefully as you switch between tabs. The layout
                flash occurs because safe area insets recalculate from device-only
                to bounded measurements.
              </Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
