import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from "react";
import { ToDoModel } from './share/model/toDoModel';

export default function App() {
  const [todoList, setTodoList] = useState<ToDoModel[]>([]);
  const [todoListSelect, setTodoListSelect] = useState<number[]>([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,]);

  useEffect(() => {
    fetch("http://localhost:3000/todo-lists")
      .then((response) => response.json())
      .then((json) => setTodoList(json))
      .catch((error) => console.error(error))
  }, []);

  const containerStyle = {
    width: "100%",
    overflowY: "scroll", // vertical scroll
  };

  const handleCheckboxChange = (questionIndex: number, answerIndex: number) => {
    if(todoListSelect[questionIndex] == -1)
      todoListSelect[questionIndex] = answerIndex;
    else if(todoListSelect[questionIndex] != answerIndex)
      todoListSelect[questionIndex] = answerIndex;
    else
      todoListSelect[questionIndex] = -1;

    console.log(todoListSelect);
    setTodoListSelect([...todoListSelect]);
  };

  const handlerSubmit = () => {
    if(todoListSelect.includes(-1))
      alert("Please complete all questions");
    else
      alert("Submit successful");
  }

  return (
    <View style = {styles.container}>
      <h1>Quiz</h1>
      {todoList.map((todo, questionIndex) => (
        <View>
          <Text style = {styles.textquestion} key={questionIndex}>{todo.Question}</Text>
          <View style = {styles.containersub}>
            {todo.Answer.map((answer, answerIndex) => (
              <View style = {todoListSelect[questionIndex] != answerIndex ? styles.answerBox : styles.answerBoxSelected}>
                <><input style={styles.answerCheck} type="checkbox" checked={todoListSelect[questionIndex] == answerIndex ? true : false} onChange={() => handleCheckboxChange(questionIndex, answerIndex)} />
                <Text style={styles.textanswer} key={answerIndex}>{answer}</Text>
                </>
              </View>
            ))}
          </View>
          <br></br>
        </View>
      ))}
      <View style = {styles.buttonFooter}>
        <button style={ styles.buttonSubmit } onClick={() => handlerSubmit()}>
          Submit
        </button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "scroll",
    paddingLeft: 25,
    paddingRight: 25,
    paddingTop: 10
  },
  containersub: {
    display: "flex",
    flexDirection: "column"
  },
  textquestion: {
    height: 35,
    fontSize: 18,
    fontWeight: "bold"
  },
  answerBox: {
    display: "flex",
    flexDirection: "row"
  },
  answerBoxSelected: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#ececf5"
  },
  answerCheck: {
    cursor:"pointer"
  },
  textanswer: {
    height: 30,
    alignContent: "center",
    marginLeft: 10,
  },
  buttonFooter: {
    alignItems:"center"
  },
  buttonSubmit: {
    width: 60
  }
});
