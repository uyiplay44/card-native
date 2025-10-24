import { StyleSheet, Text, View } from "react-native";

const DisplayConteny = () => {
  return (
    <View style={styles.container}>
      <View style={styles.container2}>
        <Text style={styles.text}>Hello, Container!</Text>
        <Text>
          I have told you i need this from you and you need to do it for me.
          This is my happiness and my request in a life time asking my partner
          to get me a gift.
        </Text>
      </View>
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
  container2: {
    padding: 20,
    backgroundColor: "#f0f0f0",
    margin: 20,
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  text: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#000",
    alignContent: "center",
  },
});

export default DisplayConteny;
