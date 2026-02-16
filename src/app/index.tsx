import { ScrollView, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function IndexRoute() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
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
              Home Tab
            </Text>
            <Text style={{ fontSize: 16, lineHeight: 24, color: "#666" }}>
              This is the initial tab that loads first. It uses a nested SafeAreaProvider
              that will cause layout flashing when you navigate to other tabs due to
              NativeTabs pre-rendering behavior.
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#e8f5e8",
              padding: 20,
              borderRadius: 12,
              borderCurve: "continuous",
              marginBottom: 20,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 12 }}>
              Reproduction Steps
            </Text>
            <Text style={{ fontSize: 14, lineHeight: 20, color: "#2e7d32" }}>
              1. This Home tab loads first with bounded SafeAreaProvider insets{"\n"}
              2. Navigate to Info or Settings tab{"\n"}
              3. Notice content jumping as insets change from bounded to device-only and back{"\n"}
              4. The flash occurs because NativeTabs pre-renders all tabs simultaneously
            </Text>
          </View>

          {/* Add content to make flash more visible */}
          {Array.from({ length: 8 }, (_, i) => (
            <View
              key={i}
              style={{
                backgroundColor: i % 2 === 0 ? "#fff8e1" : "#e1f5fe",
                padding: 16,
                borderRadius: 8,
                borderCurve: "continuous",
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "500" }}>
                Home Content {i + 1}
              </Text>
              <Text style={{ fontSize: 14, color: "#666", marginTop: 4 }}>
                This content will flash/jump when safe area insets recalculate
                during tab navigation due to nested SafeAreaProvider measurement changes.
              </Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
