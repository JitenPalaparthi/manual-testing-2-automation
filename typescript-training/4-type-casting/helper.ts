export function parseBool(str: string): boolean{
  if (str.trim().toLowerCase() == "true"){
    return true;
  } else if (str.trim().toLowerCase() == "yes") {
    return true;
  } else if (str.trim().toLowerCase() == "false") {
    return false;
  } else if (str.trim().toLowerCase() == "no") {
    return false;
  } else {
    throw new Error("Invalid boolean value");
  }
  return false;
}
