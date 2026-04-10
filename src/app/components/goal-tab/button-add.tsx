import { Pressable, StyleSheet, Text } from "react-native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

type Props = {
    onPress: () => void
}

export default function FloatingButton({ onPress }: Props) {
  return (
    <Pressable style={styles.fab} onPress={onPress}>
      <FontAwesome6 name="add" size={25} color="#fff" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: 15,
    right: 25,
    backgroundColor: "#305CDE", //0B2C6B
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10
  },
  fabText: {
    color: "white",
    fontSize: 35,
    fontWeight: "bold"
  }
});