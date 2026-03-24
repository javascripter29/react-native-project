import React from "react";
import { StyleSheet, View } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { Formik } from "formik";

export default function Form({ addArticle }) {
  return (
    <View style={styles.container}>
      <Formik
        initialValues={{ name: "", anons: "", full: "", img: "" }}
        onSubmit={(values, action) => {
          addArticle(values);
          action.resetForm();
        }}
      >
        {(props) => (
          <View>
            <TextInput
              label="Название"
              value={props.values.name}
              onChangeText={props.handleChange("name")}
              style={styles.input}
            />
            <TextInput
              label="Анонс"
              value={props.values.anons}
              onChangeText={props.handleChange("anons")}
              multiline
              style={styles.input}
            />
            <TextInput
              label="Текст статьи"
              value={props.values.full}
              onChangeText={props.handleChange("full")}
              multiline
              style={styles.input}
            />
            <TextInput
              label="Изображение"
              value={props.values.img}
              onChangeText={props.handleChange("img")}
              style={styles.input}
            />
            <Button
              mode="contained"
              onPress={props.handleSubmit}
              style={styles.button}
            >
              Добавить
            </Button>
          </View>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 16,
  },
});
