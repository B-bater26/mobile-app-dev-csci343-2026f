// Some of the useEffect code was assisted with https://react.dev/reference/react/useEffect found in resources_used
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import * as Font from "expo-font";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Entypo } from "@expo/vector-icons";

import Colors from "./constants/colors";
import MemoryDetailsScreen from "./modals/MemoryDetailModal";
import MemoryCalendarScreen from "./screens/MemoryCalendarScreen";
import MemoryCreationScreen from "./screens/MemoryCreationScreen";
import MemoryListScreen from "./screens/MemoryListScreen";
import CoreMemoriesScreen from "./screens/CoreMemoriesScreen";
import CameraModal from "./modals/CameraModal";
import CoreContextProvider from "./store/context/core-context";
import { keyCollection } from "./data/memoryData";
import { MEMORIES } from "./data/memoryData";

// Default App Settings
SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({
  duration: 3000,
  fade: true,
});

// Navigation Elements (Stack)
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tabs = createBottomTabNavigator();

// Drawer function for navigation between the Memory Screens and Core Memory Screen
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Memories"
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary800 },
        headerTintColor: "white",
        headerTitleStyle: {
          fontFamily: "Normal",
          fontSize: 30,
          color: Colors.accent300,
        },
        sceneContainerStyle: { backgroundColor: Colors.accent500 },
        drawerContentStyle: { backgroundColor: Colors.accent500 },
        drawerInactiveTintColor: Colors.primary300,
        drawerActiveTintColor: Colors.primary300,
        drawerActiveBackgroundColor: Colors.primary800,
      }}
    >
      <Drawer.Screen
        name="Memories"
        component={TabsNavigator}
        options={{
          title: "Memories",
          drawerLabel: "Memory Entry",
          drawerIcon: ({ color, size }) => (
            <Entypo name="list" color={color} size={size} />
          ),
        }}
      />

      <Drawer.Screen
        name="CoreMemories"
        component={CoreMemoriesScreen}
        options={{
          title: "Core Memories",
          drawerLabel: "Core Memories",
          drawerIcon: ({ color, size }) => (
            <Entypo name="heart" color={color} size={size} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// Tabs Navigation between Memory Screens (List, Create, Calendar)
function TabsNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarShowLabel: false,
        tabBarActiveBackgroundColor: "rgba(119, 126, 126, 0.45)",
        tabBarActiveTintColor: Colors.accent800,
        tabBarInactiveTintColor: Colors.primary300,
        tabBarLabelStyle: {
          fontSize: 12,
          color: "white",
        },
        tabBarStyle: {
          backgroundColor: Colors.primary800,
          color: "white",
        },
      }}
    >
      <Tabs.Screen
        name="MemoryList"
        component={MemoryListScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Entypo name="list" color={color} size={size} />
          ),
          tabBarLabel: "Memory List",
        }}
        initialParams={{ reloadNeeded: false }}
      />

      <Tabs.Screen
        name="MemoryCreation"
        component={MemoryCreationScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Entypo name="pencil" color={color} size={size} />
          ),
          tabBarLabel: "Memory Creation",
        }}
        initialParams={{ uri: null }}
      />

      <Tabs.Screen
        name="MemoryCalendar"
        component={MemoryCalendarScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Entypo name="calendar" color={color} size={size} />
          ),
          tabBarLabel: "Memory Calendar",
        }}
      />
    </Tabs.Navigator>
  );
}

// Default App Functions
export default function App() {
  const [loadedFonts] = Font.useFonts({
    Normal: require("./assets/fonts/AgravePro-VariableFont_wght.ttf"),
    Written: require("./assets/fonts/LobsterTwo-Regular.ttf")
  });

  const [loadedStorage, setLoadedStorage] = useState(false);

  useEffect(() => {
    keyCollection().then((memoryResult) => {
      if (!loadedStorage) {
        MEMORIES.length = 0;
        MEMORIES.push(...memoryResult);
        setLoadedStorage(true);
      }
    });
    if (loadedFonts && loadedStorage) {
      SplashScreen.hideAsync();
    }
  }, [loadedFonts, loadedStorage]);

  if (!loadedFonts || !loadedStorage) {
    return null;
  }
  return (
    <>
      <StatusBar style="light" />
      <CoreContextProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="DrawerScreen"
            screenOptions={{
              headerTintColor: Colors.accent500,
              headerStyle: { backgroundColor: Colors.primary500 },
              contentStyle: { backgroundColor: "black" },
            }}
          >
            <Stack.Screen
              name="DrawerScreen"
              component={DrawerNavigator}
              options={{
                headerShown: false,
              }}
            />
            <Stack.Group
              navigationKey="Modal"
              screenOptions={{
                presentation: "modal",
              }}
            >
              <Stack.Screen
                name="MemoryDetail"
                component={MemoryDetailsScreen}
              />
            </Stack.Group>
            <Stack.Group
              navigationKey="ModalCam"
              screenOptions={{
                presentation: "modal",
              }}
            >
              <Stack.Screen name="CameraModal" component={CameraModal} />
            </Stack.Group>
          </Stack.Navigator>
        </NavigationContainer>
      </CoreContextProvider>
    </>
  );
}

/*
In the syllabus it says I should cite any time I use AI recommended code.
While none of the code is AI generated, I greatly struggled with useEffect,
and could not find any sources online that helped me understand the way I needed
it to work here. I showed Claude (https://claude.ai/chat) the useEffect and surrounding code,
and it recommened using MEMORIES.push(...memoryResult), which I didn't even think about:

"Mutate it instead of replacing it (if it's an object or array)

js
// array
MEMORIES.length = 0;
MEMORIES.push(...memoryResult);

// or object
Object.assign(MEMORIES, memoryResult);

This works because you're changing the contents, not reassigning the binding. However, React won't re-render when it changes.

Your current effect also has a separate problem: it calls keyCollection() again every time loadedFonts changes. Splitting the loading 
into its own effect with [] dependencies, as in Option 1, fixes that.

If components need to react when memories change, Option 1 combined with a Context provider is the cleanest choice."

The prompt was just a snippet of the code and explaination:
MEMORIES is a component from another file and is imported as default const. This is app.js.
[Error: Uncaught (in promise, id: 0): "ReferenceError: Property 'MEMORIES' doesn't exist"]
useEffect(() => {
    keyCollection().then((memoryResult) => {
      if (!loadedStorage) {
        MEMORIES = memoryResult;
        setLoadedStorage(true);
        
      }
    });
    if (loadedFonts && loadedStorage) {
      SplashScreen.hideAsync();
    }
  }, [loadedFonts, loadedStorage]);

  if (!loadedFonts || !loadedStorage) {
    return null;
  }



---
I see now that I was assigning essentially a list to my constant MEMORIES, and that ... would handle the assignment to the list rather
than overwriting the list itself. Since we have talked about useEffect, (...), and loading in class, I feel this doesn't violate the "advanced
topics" issue noted in the syllabus, but I just want to make sure I documented everything.

*/
