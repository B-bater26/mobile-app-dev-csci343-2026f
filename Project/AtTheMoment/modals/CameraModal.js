// This code was created using help from https://docs.expo.dev/versions/latest/sdk/camera/ and https://haagahelia.github.io/mobilecourse/docs/ExpoSDK/camera/
// and https://stackoverflow.com/questions/49804332/how-to-close-a-react-navigation-modal-with-multiple-screens-in-it and https://reactnavigation.org/docs/nesting-navigators/#navigating-to-a-screen-in-a-nested-navigator
// (Found in /docs/resources_used)

import { CameraView, useCameraPermissions } from "expo-camera";
import { useState, useRef } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/core";
import Colors from "../constants/colors";

// Camera modal for taking images
export default function CameraModal() {
  // Set up states for camera
  const [facing, setFace] = useState("back");
  const [permission, requestPermission] = useCameraPermissions();
  const camera = useRef(null);

  // Navigation set up
  const navigation = useNavigation();

  // If permissions are not yet granted, return a blank view until granted
  if (!permission) {
    return <View></View>;
  }

  // If permissions are not allowed, warn the user and offer a button
  if (!permission.granted) {
    return (
      <View style={styles.rootContainer}>
        <View style={styles.notifyContainer}>
          <Text style={styles.notifyMessage}>
            Please enable your camera permissions to take a memory picture
          </Text>
          <Button
            onPress={requestPermission}
            title="Grant Camera Permissions"
          />
        </View>
      </View>
    );
  }

  // Toggle the camera's facing direction
  function toggleCameraFace() {
    setFace((current) => (current === "back" ? "front" : "back"));
  }

  // Take Picture with picture async and navigate back to creation screen
  const takePhoto = async () => {
    if (camera.current) {
      const photo = await camera.current.takePictureAsync();
      navigation.navigate("DrawerScreen", {
        screen: "Memories",
        params: { screen: "MemoryCreation", params: { uri: photo.uri } },
      });
    }
  };

  // Return the Camera View if permitted

  return (
    <View style={styles.rootContainer}>
      <CameraView style={styles.cameraStyle} facing={facing} ref={camera} />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.photoButton} onPress={takePhoto}>
          <Entypo name="circle" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.flipButton} onPress={toggleCameraFace}>
          <Entypo name="cycle" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: Colors.primary800,
  },
  notifyContainer: {
    flex: 3,
    justifyContent: "center",
    alignItems: "center"
  },
  notifyMessage: {
    textAlign: "center",
    paddingBottom: 10,
    color: "white",
    textAlign: "center",
    padding: 5
  },
  cameraStyle: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
    flexDirection: "column",
  },
  photoButton: {
    flex: 1,
    alignItems: "center",
  },
  flipButton: {
    flex: 1,
    alignItems: "center",
    marginTop: 10,
  },
});
