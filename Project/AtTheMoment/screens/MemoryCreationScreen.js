// The alert hook was made with help from https://reactnative.dev/docs/alert and https://reactnavigation.org/docs/params/?config=dynamic, found is docs

import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Switch,
} from "react-native";
import { RadioGroup } from "react-native-radio-buttons-group";
import { useState, useMemo, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";

import Memories from "../models/memories";
import { MEMORIES } from "../data/memoryData";
import Colors from "../constants/colors";
import storeData from "../store/storage/store-storage";
import getData from "../store/storage/get-storage";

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

  // Check if date is already in the storage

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
    if (memoryTitle.trim().length > 0 || !route.params.uri) {
      console.log("params:", route.params);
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
      setSelectedMood("");
      {{uri: null}}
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
        <View style={styles.itemContainer}>
          <Pressable
            android_ripple={{ color: Colors.accent800 }}
            onPress={cameraHandler}
          >
            <Text>Take Memory Picture</Text>
          </Pressable>
        </View>
        <View style={styles.itemContainer}>
          <TextInput
            onChangeText={setMemoryTitle}
            placeholder="Title Your Memory"
            style={styles.memoryTitle}
          />
        </View>
        <View style={styles.itemContainer}>
          <RadioGroup
            radioButtons={moodSelectors}
            onPress={setSelectedMood}
            selectedId={selectedMood}
            layout="row"
          ></RadioGroup>
        </View>
        <View style={styles.itemContainer}>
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
          />
        </View>

        <View style={styles.itemContainer}>
          <Pressable
            android_ripple={{ color: Colors.accent800 }}
            onPress={returnHandler}
          >
            <Text>Create Memory</Text>
          </Pressable>
        </View>
      </View>
    );
  } else {
    return (
      <View style={styles.rootContainer}>
        <View style={styles.itemContainer}>
          <Pressable
            android_ripple={{ color: Colors.accent800 }}
            onPress={cameraHandler}
          >
            <Text>Take Memory Picture</Text>
          </Pressable>
        </View>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
  },
  itemContainer: {
    flex: 1,
  },
  memoryTitle: {
    color: Colors.primary300,
    fontWeight: "bold",
    fontSize: 30,
  },
  memoryText: {
    color: Colors.primary800,
  },
});
