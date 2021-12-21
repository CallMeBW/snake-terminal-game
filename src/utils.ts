const _arraysEqual = <T>(a: Array<T>, b: Array<T>) => {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
};

export const arrayIndexOf = <T>(sourceArray: Array<Array<T>>, searchArray: Array<T>) => {
  const index = sourceArray.findIndex((arrayElement) => _arraysEqual(arrayElement, searchArray));
  return index;
};
export const randomInt = (min: number, max: number) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export const arraysEqual = _arraysEqual;