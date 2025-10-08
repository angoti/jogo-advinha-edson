import {
  Text,
  StyleSheet,
  View,
  Image,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native";
import { useState } from "react";
import { useFonts } from "@expo-google-fonts/poppins/useFonts";
import { Poppins_700Bold } from "@expo-google-fonts/poppins/700Bold";
import { Poppins_400Regular } from "@expo-google-fonts/poppins/400Regular";

export default function Ganhou({ nav }) {
  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
    Poppins_400Regular,
  });

  function jogar() {
    nav("jogo");
  }

  if (!fontsLoaded) {
    return null;
  } else {
    const onPressButton = () => {
      Alert.alert("Botão Clicado!", "Você clicou no botão.");
    };
    return (
      <KeyboardAvoidingView
        keyboardVerticalOffset={-100}
        behavior={Platform.OS === "ios" ? "padding" : "position"}
        style={styles.container}>
        <View style={styles.cima} />
        <View style={styles.meio}>
          <Image
            source={require("../assets/ganhou2.png")}
            resizeMode="contain"
            style={{ width: "90%", height: "70%" }}
          />

          <View style={styles.insiraNome}>
            <Text style={styles.textos}>Parabens, você ganhou!!</Text>
          </View>
          <Pressable
            onPress={() => jogar()}
            style={({ pressed }) => [
              styles.botao,
              { backgroundColor: pressed ? "#0f4724" : "#1a5d33" },
            ]}>
            <Text style={styles.textos2}>Jogar Novamente</Text>
          </Pressable>
        </View>
        <View style={styles.baixo}></View>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#b0c498",
    borderWidth: 0,
    borderColor: "red",
    width: "100%",
  },
  cima: {
    backgroundColor: "#0d3528",
    height: "10%",
    width: "100%",
    borderWidth: 0,
    borderColor: "orange",
  },
  meio: {
    width: "100%",
    height: "80%",
    alignItems: "center",
    borderWidth: 0,
    borderColor: "blue",
  },
  baixo: {
    backgroundColor: "#0d3528",
    height: "10%",
    width: "100%",
    borderWidth: 0,
    borderColor: "yellow",
  },
  insiraNome: {
    backgroundColor: "#134c28",
    height: "6.5%",
    width: "85%",
    alignSelf: "center",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  textos: {
    color: "white",
    fontFamily: "Poppins_700Bold",
    fontStyle: "bold",
  },
  textos2: {
    color: "white",
    fontFamily: "Poppins_700Bold",
    fontStyle: "bold",
    opacity: 0.7,
  },
  botao: {
    backgroundColor: "#1a5d33",
    color: "black",
    width: "45%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    height: "6%",
    marginTop: 25,
  },
});
