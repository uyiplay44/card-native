import { StyleSheet, Text, View } from "react-native";

const DisplayCard = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        This is a card component that displays some information. You can
        customize it further to include props like name, total, etc.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f0f0",
    margin: 20,
    borderRadius: 10,
    display: "flex",
    justifyContent: "stretch",
    alignItems: "stretch",
  },
  text: {
    fontSize: 20,
    color: "#000",
  },
});
export default DisplayCard;
