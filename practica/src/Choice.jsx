import { Text } from "./Choice.styles";

function Choice({ selected }) {
  return <Text>Chosen: {selected || "nothing"}</Text>;
}

export default Choice;