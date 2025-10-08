import { View, Image, StyleSheet, Pressable, Text, Alert } from "react-native";

function Inicio({ nav }) {
  const handlePress = () => {
    // Alert.alert("Botão pressionado!", 'Você clicou em "Começar".');
    nav("jogo");
  };

  return (
    <View style={styles.container}>
      <View style={styles.cima} />
      <View style={styles.meio}>
        <Image
          source={require("../assets/image.png")}
          resizeMode="contain"
          style={{ width: "90%", height: "70%" }}
        />
        <Pressable style={styles.botao} onPress={handlePress}>
          <Text style={styles.textoBotao}>Começar</Text>
        </Pressable>
      </View>
      <View style={styles.baixo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#b0c498",
    borderWidth: 0,
    width: "100%",
  },
  botao: {
    backgroundColor: "#0B3D0B",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 20,
  },

  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  cima: {
    backgroundColor: "#0d3528",
    height: "10%",
    width: "100%",
  },
  meio: {
    width: "100%",
    height: "80%",
    alignItems: "center",
  },
  baixo: {
    backgroundColor: "#0d3528",
    height: "10%",
    width: "100%",
  },
});

export default Inicio;
