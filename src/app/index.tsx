import folklore from '@/assets/folklore.jpg';
import { Link } from 'expo-router';
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const [nome, setNome] = useState<string>("");
  return (
    <View style={styles.container}>

      <Link href="/aluno">
        <Text>Clique aqui para ir até Aluno</Text>
      </Link>
      
        <Link href="/professor">
        <Text>Clique aqui para ir até Professor</Text>
      </Link>

      <TextInput
        style={{
          width: "80%",
          borderColor: "#000",
          borderWidth: 2,
          borderRadius: 8,
        }}

        onChangeText={setNome}
        value={nome}
      />

      <Pressable
        onPress={() => { alert(nome) }}
        onLongPress={() => { alert("segurou o botão") }}
        delayLongPress={5500}

        style={{
          width: "40%",
          backgroundColor: "#a7a3a3",
          padding: 10,
          borderRadius: 8
        }}
      >
        <Text
          style={{
            color: "#fff",
            alignContent: "center",
            textAlign: "center",

          }}
        >Clique aqui</Text>
      </Pressable>

      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Text> Este é um exemplo de texto </Text>

      <Image
        style={{ width: 200, height: 200 }}
        source={folklore}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});