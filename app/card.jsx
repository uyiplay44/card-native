import { StyleSheet, View } from "react-native";
import DisplayCard from "../components/displayCard";

const Card = () => {
  return (
    <View>
      <View>
        <DisplayCard name="Card" total="Amount" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({});

export default Card;
