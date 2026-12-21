
export const loadFromStorage = (key, defaultValue) => {
    try {
        const savedData = localStorage.getItem(key);

        return savedData ? JSON.parse(savedData) : defaultValue;
    } catch (error) {
        console.error("Error loading Local Storage:", error);
        return defaultValue;
    }
};

export const saveToStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error("Error saving Local Storage:", error);
    }
};
