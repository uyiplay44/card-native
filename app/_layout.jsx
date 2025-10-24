import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import Octicons from "@expo/vector-icons/Octicons";
import { Tabs } from "expo-router";

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitle: "My App",
        headerTitleAlign: "space-between",
        headerTintColor: "white",
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: "bold",
        },

        headerStyle: {
          backgroundColor: "#f4511e",
        },

        tabBarActiveTintColor: "green",
        tabBarInactiveTintColor: "black",
        tabBarLabel: "",
        tabBarStyle: {
          backgroundColor: "#fefefe",
          height: 60,
          paddingBottom: 20,
          paddingTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerRight: () => (
            <Octicons
              name="person"
              size={24}
              color="white"
              style={{ padding: 20, marginRight: 10, alignItems: "center" }}
            />
          ),
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="card"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Entypo name="credit-card" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ color, size }) => (
            <Feather name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
