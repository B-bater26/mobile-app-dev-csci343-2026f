// The alert hook was made with help from https://reactnative.dev/docs/alert and https://reactnavigation.org/docs/params/?config=dynamic, found is resources_used

import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Switch,
  ScrollView,
} from "react-native";
import { RadioGroup } from "react-native-radio-buttons-group";
import { useState, useMemo } from "react";
import { useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";

import { MEMORIES } from "../data/memoryData";
import Colors from "../constants/colors";
import storeData from "../store/storage/store-storage";

export default function MemoryCreationScreen({ route }) {
  // Set up date
  const dateObj = new Date();
  const day =
    dateObj.getDate() > 9 ? dateObj.getDate() : "0" + dateObj.getDate();
  const month =
    dateObj.getMonth() + 1 > 9
      ? dateObj.getMonth() + 1
      : "0" + (dateObj.getMonth() + 1);
  const currentDate = `${dateObj.getFullYear()}-${month}-${day}`;

  /* Check if date is already in the storage */

  // Create Alert Button
  const alertDate = () =>
    Alert.alert(
      "Could Not Start Memory Entry",
      `You have already made a date for ${currentDate}. Delete it or wait until the start of the next day`,
      [
        {
          text: "Ok",
          onPress: () =>
            navigation.navigate("DrawerScreen", {
              screen: "Memories",
              params: { screen: "MemoryList", params: { reloadNeeded: false } },
            }),
        },
      ],
    );

  // Check to make sure the date is not already made
  const dayChecker = MEMORIES.find((memoryItem) => {
    return memoryItem.date === currentDate;
  });

  if (dayChecker) {
    alertDate();
  }

  // Selection handlers
  const [memoryTitle, setMemoryTitle] = useState("");
  const [memoryText, setMemoryText] = useState("");
  const [selectedMood, setSelectedMood] = useState("0");

  // Switch Handler
  const [entry, onSetEntry] = useState(false);

  // Set up Mood Selectors
  const moodSelectors = useMemo(
    () => [
      {
        id: "0",
        label: "Neutral",
        value: "Neutral",
        borderColor: Colors.accent800,
        color: "grey",
      },
      {
        id: "1",
        label: "Happy",
        value: "Happy",
        borderColor: Colors.accent800,
        color: "yellow",
      },
      {
        id: "2",
        label: "Angry",
        value: "Angry",
        borderColor: Colors.accent800,
        color: "red",
      },
      {
        id: "3",
        label: "Sad",
        value: "Sad",
        borderColor: Colors.accent800,
        color: "blue",
      },
      {
        id: "4",
        label: "Nervous",
        value: "Nervous",
        borderColor: Colors.accent800,
        color: "purple",
      },
      {
        id: "5",
        label: "Hungry",
        value: "Hungry",
        borderColor: Colors.accent800,
        color: "#ff834a",
      },
      {
        id: "6",
        label: "Sick",
        value: "Sick",
        borderColor: Colors.accent800,
        color: "green",
      },
      {
        id: "7",
        label: "Excited",
        value: "Excited",
        borderColor: Colors.accent800,
        color: "#ffeb79",
      },
      {
        id: "8",
        label: "Motivated",
        value: "Motivated",
        borderColor: Colors.accent800,
        color: "#e3ff7d",
      },
      {
        id: "9",
        label: "Lonely",
        value: "Lonely",
        borderColor: Colors.accent800,
        color: "white",
      },
      {
        id: "10",
        label: "I'm not Sure",
        value: "I'm not Sure",
        borderColor: Colors.accent800,
        color: "rgba(158, 157, 157, 0.38)",
      },
    ],
    [],
  );

  // Create Alert Button
  const alertEmpty = () =>
    Alert.alert(
      "Could Not Save Memory",
      "Your memory must have a title and image to be saved.",
      [
        {
          text: "Ok",
        },
      ],
    );

  // Camera Modal and Return Handlers for Navigation
  const navigation = useNavigation();

  function cameraHandler() {
    navigation.navigate("CameraModal");
  }

  // If you have a title, create new Memory and return home

  function returnHandler() {
    if (memoryTitle.trim().length > 0 && route.params.uri) {
      // Store Data at Date
      storeData(`${currentDate}`, {
        header: `${memoryTitle}`,
        date: `${currentDate}`,
        moods: `${moodSelectors[selectedMood].label}`,
        body: entry ? `${memoryText}` : "",
        imageUrl: `${route.params.uri}`,
      });
      setMemoryTitle("");
      setMemoryText("");
      setSelectedMood("0");
      navigation.navigate("DrawerScreen", {
        screen: "Memories",
        params: { screen: "MemoryList", params: { reloadNeeded: true } },
      });
    } else {
      alertEmpty();
    }
  }

  // Return input areas for screen
  if (route.params.uri) {
    return (
      <View style={styles.rootContainer}>
        <View style={styles.takeMemoryPictureContainerCreationScreen}>
          <Pressable
            android_ripple={{ color: Colors.accent800 }}
            onPress={cameraHandler}
          >
            <Text style={styles.takeMemoryPicture}>Take Memory Picture</Text>
          </Pressable>
        </View>
        <View style={styles.itemContainer}>
          <TextInput
            onChangeText={setMemoryTitle}
            placeholder="Title Your Memory"
            style={styles.memoryTitle}
            multiline={true}
            maxLength={25}
            numberOfLines={2}
          />
        </View>
        <View style={styles.moodsContainer}>
          <View style={styles.scrollContainer}>
            <ScrollView>
              <RadioGroup
                radioButtons={moodSelectors}
                onPress={setSelectedMood}
                selectedId={selectedMood}
                layout="column"
                labelStyle={{
                  fontFamily: "Normal",
                  fontSize: 18,
                  textAlign: "center",
                }}
              ></RadioGroup>
            </ScrollView>
          </View>
        </View>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Write your thoughts?</Text>
          <Switch
            onValueChange={onSetEntry}
            value={entry}
            thumbColor={entry ? Colors.primary300 : Colors.primary500}
            trackColor={{ false: "#767577", true: "#d2ddf0" }}
          />
        </View>
        <View style={styles.itemContainer}>
          <TextInput
            onChangeText={setMemoryText}
            placeholder="Describe Your Memory"
            style={styles.memoryText}
            readOnly={!entry}
            editable={entry}
            multiline={true}
            numberOfLines={3}
            maxLength={120}
          />
        </View>

        <View style={styles.createMemoryContainer}>
          <Pressable
            android_ripple={{ color: Colors.accent800 }}
            onPress={returnHandler}
          >
            <Text style={styles.createMemoryText}>Create Memory</Text>
          </Pressable>
        </View>
      </View>
    );
  } else {
    return (
      <View style={styles.rootContainer}>
        <View style={styles.takeMemoryPictureContainer}>
          <Pressable
            android_ripple={{ color: Colors.accent800 }}
            onPress={cameraHandler}
          >
            <Text style={styles.takeMemoryPicture}>Take Memory Picture</Text>
          </Pressable>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Colors.accent500,
    alignItems: "center",
  },
  itemContainer: {
    marginVertical: 10,
    width: "75%",
    justifyContent: "center",
    backgroundColor: Colors.accent800,
    borderRadius: 5,
  },
  scrollContainer: {
    flex: 1,
  },
  moodsContainer: {
    marginVertical: 10,
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
    borderColor: Colors.accent800,
    borderWidth: 1,
    borderRadius: 5,
    flex: 1,
    maxHeight: "28%",
  },
  memoryTitle: {
    color: Colors.primary800,
    fontWeight: "bold",
    fontSize: 30,
    fontFamily: "Written",
    textAlign: "center",
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  switchLabel: {
    fontSize: 15,
    fontFamily: "Normal",
    color: Colors.primary300,
    marginHorizontal: 5,
  },
  memoryText: {
    color: Colors.primary800,
    fontFamily: "Written",
    textAlign: "center",
  },
  takeMemoryPictureContainer: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.accent800,
    margin: 25,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: Colors.primary500,
  },
  takeMemoryPictureContainerCreationScreen: {
    marginVertical: 10,
    width: "75%",
    justifyContent: "center",
    backgroundColor: Colors.accent800,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: Colors.primary500,
  },
  takeMemoryPicture: {
    textAlign: "center",
    fontFamily: "Normal",
    fontSize: 25,
    padding: 10,
  },
  createMemoryContainer: {
    marginVertical: 10,
    width: "75%",
    justifyContent: "center",
    backgroundColor: Colors.accent800,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: Colors.primary500,
  },
  createMemoryText: {
    fontFamily: "Normal",
    textAlign: "center",
    fontSize: 25,
  },
});
