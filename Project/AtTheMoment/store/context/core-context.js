import { createContext, useState } from "react";

// Transfer added/removed core memory ids
export const CoreContext = createContext({
  ids: [],
  addCore: (id) => {},
  removeCore: (id) => {},
});

// Saving Core Memory States (Adding and Removing)
export default function CoreContextProvider({ children }) {
  const [coreIds, setCoreIds] = useState([]);

  // Add memory to cores
  function addCore(id) {
    setCoreIds((currentCoreIds) => {
      return [...currentCoreIds, id];
    });
  }

  // Remove memory to cores
  function removeCore(id) {
    setCoreIds((currentCoreIds) => {
      return currentCoreIds.filter((coreId) => coreId !== id);
    });
  }

  // Create coreId set up
  const value = {
    ids: coreIds,
    addCore: addCore,
    removeCore: removeCore,
  };

  return <CoreContext.Provider value={value}>{children}</CoreContext.Provider>;
}
