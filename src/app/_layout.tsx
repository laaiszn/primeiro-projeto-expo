import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>

    <Stack.Screen name="index" />
    <Stack.Screen name="aluno"  
    options={{
      title: 'Tela do aluno',
      headerTintColor: '#e70505'
    }}/>
    <Stack.Screen name="professor"/> 


  </Stack>
}
