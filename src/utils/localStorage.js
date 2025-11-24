export const getLocalData = (key, defaultValue) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const setLocalData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};