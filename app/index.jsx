import { useRouter } from "expo-router";
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DisplayConteny from "../components/displayConteny";

const Home = () => {
  const route = useRouter();

  return (
    <SafeAreaView>
      <ScrollView>
        <ImageBackground
          style={styles.container}
          source={{
            uri: "https://images.pexels.com/photos/32141424/pexels-photo-32141424/free-photo-of-serene-field-of-wildflowers-in-bloom.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
          }}
          imageStyle={{ borderRadius: 0 }}
          blurRadius={0}
          resizeMode="cover"
        >
          <DisplayConteny />
          <View>
            <DisplayConteny />
            <TouchableOpacity
              onPress={() => route.push("/card")}
              style={styles.textButton}
            >
              <Text style={styles.titleButton}>Click here</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
    paddingVertical: 20,
  },
  textButton: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 200,
    height: 50,
    borderRadius: 10,
    margin: "auto",
    backgroundColor: "#6200ee",
  },
  titleButton: {
    color: "#fff",
    textAlign: "center",
    fontSize: 20,
  },
});

export default Home;
