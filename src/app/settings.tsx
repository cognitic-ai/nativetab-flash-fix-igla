import { Text, View, ScrollView } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f0f0f0" }}>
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
              Settings
            </Text>
            <Text style={{ fontSize: 16, lineHeight: 24, color: "#666" }}>
              This screen uses a nested SafeAreaProvider to demonstrate the layout flash
              issue. When NativeTabs pre-renders all tabs, the safe area insets change
              from device-only to bounded measurement, causing visible content jumping.
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#e3f2fd",
              padding: 20,
              borderRadius: 12,
              borderCurve: "continuous",
              marginBottom: 20,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 12 }}>
              Notice the Flash
            </Text>
            <Text style={{ fontSize: 14, lineHeight: 20, color: "#1976d2" }}>
              • Launch the app on the Home tab
              • Navigate to this Settings tab
              • Observe content jumping as safe area insets recalculate
              • The layout shifts from device-only to bounded SafeAreaProvider measurement
            </Text>
          </View>

          {/* Add more content to make the flash more visible */}
          {Array.from({ length: 10 }, (_, i) => (
            <View
              key={i}
              style={{
                backgroundColor: i % 2 === 0 ? "#fff3e0" : "#f3e5f5",
                padding: 16,
                borderRadius: 8,
                borderCurve: "continuous",
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "500" }}>
                Content Block {i + 1}
              </Text>
              <Text style={{ fontSize: 14, color: "#666", marginTop: 4 }}>
                This is additional content to make the layout flash more visible when
                safe area insets change during tab switching.
              </Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}