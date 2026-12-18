function square(value: unknown):void {
  switch (typeof value) {
    case "number":
      console.log(value * value);
      break;
    case "string":
    case "boolean":
    case "undefined":
    case "object":
      throw new Error("invalid type, not a number");
      break;
    default:
      throw new Error("invalid type, not a number");
  }
}

try {
   square(100);
 // square("Hello World!");
 // square(new Date()); // new Date object
 // square([]); //empty tuple
 // square(undefined);
} catch (err) {
  if (err instanceof Error){
    console.log(err.message);
  }
}
