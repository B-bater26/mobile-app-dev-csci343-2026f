// Image rendering was aided with https://dev.to/stan015/rendering-images-the-good-way-in-your-react-application-3fdl in resources_used
import { useNavigation } from "@react-navigation/native";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import Colors from "../../constants/colors";

export default function MemoryItem(props) {
  // Navigation Object for navigating
  const navigation = useNavigation();

  // Selected memory handling for navigating
  function selectedListHandler() {
    navigation.navigate("MemoryDetail", {
      id: props.id,
    });
  }

  
  // Generate a memory item that is part of the list of memories in Memories/Core Memories
  return (
    <View
      style={[
        styles.itemContainer,
        { backgroundColor: props.listIndex % 2 == 0 ? Colors.accent300 : Colors.accent500 },
      ]}
    >
      <Pressable onPress={selectedListHandler}>
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={{
              uri: props.imageUrl,
            }}
          />
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.header}>{props.header}</Text>
          <Text style={styles.date}>{props.date}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    paddingHorizontal: 5,
    paddingTop: 5,
    marginBottom: 30,
    borderRadius: 7,
    flex: 1
  },
  imageContainer: {
    marginVertical: 10,
    flex: 1
  },
  image: {
    width: "100%",
    resizeMode: "cover",
    borderRadius: 7,
    aspectRatio: 4/3
  },
  infoContainer: {
    alignItems: "center",
  },
  header: {
    fontSize: 35,
    fontFamily: "Normal",
    paddingBottom: 2,
    color: "white",
  },
  date: {
    fontSize: 25,
    fontFamily: "Normal",
    paddingBottom: 5,
    color: "white",
  },
});

