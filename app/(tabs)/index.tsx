import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>

      <Text style={{ fontSize: 20 }}>Enter Your Name</Text>

      <TextInput
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          padding: 10,
          marginTop: 10,
        }}
      />

      <TouchableOpacity
        onPress={() => alert(`Hello ${name}`)}
        style={{
          backgroundColor: "green",
          padding: 15,
          marginTop: 20,
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Submit
        </Text>
      </TouchableOpacity>

    </View>
  );
}