import List from "../components/List/List";
import { MEMORIES } from "../data/memoryData";
import { keyCollection } from "../data/memoryData";
import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

export default function MemoryListScreen({ route }) {
  // Camera Modal and Return Handlers for Navigation
  const navigation = useNavigation();

  // Check if a reload is needed. If it is, redefine MEMORIES and navigate back to the same screen to reload it. Otherwise, display the list
  useEffect(() => {
    keyCollection().then((memoryResult) => {
      if (route.params.reloadNeeded) {
        route.params.reloadNeeded = false;
        MEMORIES.length = 0;
        MEMORIES.push(...memoryResult);
        navigation.navigate("DrawerScreen", {
          screen: "Memories",
          params: { screen: "MemoryList", params: { reloadNeeded: false } },
        });
      }
    });
  }, [route.params.reloadNeeded]);

  if (!route.params.reloadNeeded) {
    const displayedMemories = MEMORIES;
    return <List items={displayedMemories} />;
  } else {
    return (
      <>
      </>
    )
  }
}
