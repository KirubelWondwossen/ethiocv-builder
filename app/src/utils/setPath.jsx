export function setPath(obj, path, value) {
  const keys = path.split(".");
  const next = { ...obj };
  let curr = next;
  keys.slice(0, -1).forEach((key) => {
    curr[key] = { ...curr[key] };
    curr = curr[key];
  });
  curr[keys[keys.length - 1]] = value;
  return next;
}
