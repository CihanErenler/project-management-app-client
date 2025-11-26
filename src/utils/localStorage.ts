export const setLocalStorage = (key: string, value: any) => {
  const stringValue = JSON.stringify(value);
  localStorage.setItem(key, stringValue);
};

export const getFromLocalStorage = (key: string) => {
  const value = localStorage.getItem(key);
  return value || null;
};
