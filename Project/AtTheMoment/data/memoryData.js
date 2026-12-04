// Made with help from https://stackoverflow.com/questions/48194482/react-native-return-all-json-data-in-asyncstorage
// and https://stackoverflow.com/questions/3605214/javascript-add-leading-zeroes-to-date and
// https://react-native-async-storage.github.io/2.0/Usage/ in resources_used
import Memories from "../models/memories";
import storeData from "../store/storage/store-storage";
import AsyncStorage from "@react-native-async-storage/async-storage";

/* Data storage for Memories */

// Generate Memory List
function createMemories(keyList) {

  // For each item in keyList, parse the JSON of its values and create a new Memories object and send it to memoryStorage list
  let memoryStorage = [];
  if (keyList.length > 0) {
    for (let i = 0; i < keyList.length; i++) {
      const dateId = keyList[i][0];
      const memoryData = JSON.parse(keyList[i][1]);
      memoryStorage.push(
        new Memories(
          dateId,
          memoryData.header,
          memoryData.date,
          memoryData.moods,
          memoryData.body,
          memoryData.imageUrl,
        ),
      );
    }
  } else {
    // If nothing is in storage, create these three samples in storage and in memory data. This is for the purpose of a demo
    storeData("2026-10-25", {
      header: "My first job",
      date: "2026-10-25",
      moods: "Nervous",
      body: "I got my first job today... it feels fake tbh. I want to suceed, but im scared i wont be able to.",
      imageUrl:
        "https://cdn.pixabay.com/photo/2016/11/23/14/45/coding-1853305_1280.jpg",
    });
    storeData("2026-11-08", {
      header: "Lost my Bike Today",
      date: "2026-11-08",
      moods: "Sad",
      body: "",
      imageUrl:
        "https://cdn.pixabay.com/photo/2018/11/26/10/43/ally-3839139_1280.jpg",
    });
    storeData("2026-11-09", {
      header: "Saw the Sunrise Today",
      date: "2026-11-09",
      moods: "Happy",
      body: "I was off today, but I want to better myself. So I woke up early and walked for 30 minutes. I saw the sunrise. It was a moment of self reflection for the year, and I feel hopeful for the next.",
      imageUrl:
        "https://cdn.pixabay.com/photo/2016/10/18/21/22/beach-1751455_1280.jpg",
    });
    memoryStorage.push(
      new Memories(
        "2026-10-25",
        "My first job",
        "2026-10-25",
        "Nervous",
        "I got my first job today... it feels fake tbh. I want to suceed, but im scared i wont be able to.",
        "https://cdn.pixabay.com/photo/2016/11/23/14/45/coding-1853305_1280.jpg",
      ),
    );
    memoryStorage.push(
      new Memories(
        "2026-11-08",
        "Lost my Bike Today",
        "2026-11-08",
        "Sad",
        "",
        "https://cdn.pixabay.com/photo/2018/11/26/10/43/ally-3839139_1280.jpg",
      ),
    );
    memoryStorage.push(
      new Memories(
        "2026-11-09",
        "Saw the Sunrise Today",
        "2026-11-09",
        "Happy",
        "I was off today, but I want to better myself. So I woke up early and walked for 30 minutes. I saw the sunrise. It was a moment of self reflection for the year, and I feel hopeful for the next.",
        "https://cdn.pixabay.com/photo/2016/10/18/21/22/beach-1751455_1280.jpg",
      ),
    );
  }
  return memoryStorage;
}

// Key collection function that gets keys and creates a memory list with them
export async function keyCollection() {
  try {
    const keyList = await AsyncStorage.getAllKeys();
    const keyListResult = await AsyncStorage.multiGet(keyList);
    const memories = createMemories(keyListResult);
    return memories;
  } catch (e) {
    console.error(e);
    return [];
  }
}

export const MEMORIES = [];

