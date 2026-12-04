// This code was made with help from https://docs.expo.dev/versions/latest/sdk/async-storage/ and https://react-native-async-storage.github.io/2.0/Usage/ in resources_used
import AsyncStorage from "@react-native-async-storage/async-storage";

// Saving memory data to async storage so memories exist after closing app
const storeData = async (date, value) => {
  try {
    await AsyncStorage.setItem(date, JSON.stringify(value));
  } catch (e) {
    console.log(`Error in Saving: ${e}`);
  }
};

export default storeData;
