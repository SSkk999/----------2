import { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
 
 
const questions = [
  { text: "Мені легко знайомитися з новими людьми?", answer: true },
  { text: "Я часто дію імпульсивно?", answer: true },
  { text: "Я спокійний і врівноважений?", answer: true },
  { text: "Я сильно переживаю через дрібниці?", answer: true },
  { text: "Я люблю бути в центрі уваги?", answer: true },
  { text: "Я швидко дратуюся?", answer: true },
  { text: "Я повільно приймаю рішення?", answer: true },
  { text: "Я часто відчуваю тривогу?", answer: true },
  { text: "Я швидко адаптуюсь до змін?", answer: true },
  { text: "У мене бувають різкі зміни настрою?", answer: true }
];
 
export default function Page() {
  const [count, setCount] = useState(0);
  const [countc, setCountc] = useState(0);
  const resalert = () =>
  {
    Alert.alert("Тест завершено", `Ваш результат: ${count} балів`);
    return;
  }
 
  const showAlert = () => {
 
    for (let index = 0; index < questions.length; index++) {
      Alert.alert(
        "qUESTION",
        questions[index].text,
        [
          {
            text: "OK", onPress: () => {
              if (questions[index].answer) {
                setCount(prev => prev + 1);
                setCountc(prev => prev + 1);
                // showAlert();
              }
            }
          },
          {
            text: "NO", onPress: () => {
              if (!questions[index].answer) {
                setCount(prev => prev + 1);
                setCountc(prev => prev + 1);
                // showAlert();
              }
            }
          },
 
        ],
 
      );
     
    }
 
  };
 
  return (
    <View style={styles.container}>
      <Text>Text</Text>
      <Button title="Start" onPress={showAlert} />
      <Button title="Result" onPress={resalert} />
    </View>
  );
 
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }
});