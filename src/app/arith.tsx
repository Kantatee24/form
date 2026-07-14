import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#F5F5F5',
  },
  result: {
    flex: 1,
    backgroundColor: '#CFC',
    padding: 20,
    borderRadius: 10,
    borderColor: 'black',
    marginVertical: 20,
  },
  resultTitle: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
  resultValue: {
    fontSize: 18,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
  },
  buttonPack: {
    flex: 1,
    height: 20,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: '#DDD',
    padding: 20,
    borderRadius: 10,
    borderColor: 'black',
  },
});

export default function Arith() {
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [result, setResult] = useState('0');

  const handleAdd = () => {
    setResult(String(Number(x) + Number(y)));
  };

  const handleSubtract = () => {
    setResult(String(Number(x) - Number(y)));
  };

  const handleMultiply = () => {
    setResult(String(Number(x) * Number(y)));
  };

  const handleDivide = () => {
    setResult(String(Number(x) / Number(y)));
  };

  const handleReset = () => {
    setResult('0');
    setX('');
    setY('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.result}>
        <Text style={styles.resultTitle}>Result:</Text>
        <Text style={styles.resultValue}>{result}</Text>
      </View>
      <View>
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          value={x}
          onChangeText={setX}
          placeholder="Enter Number"
        />
        <TextInput
          style={styles.input}
          value={y}
          onChangeText={setY}
          placeholder="Enter Number"
        />
      </View>
      <View style={styles.buttonPack}>
        <Button title="ADD" onPress={handleAdd} />
        <Button title="SUB" onPress={handleSubtract} />
        <Button title="MUL" onPress={handleMultiply} />
        <Button title="DIV" onPress={handleDivide} />
        <Button title="Reset" onPress={handleReset} />
      </View>
    </View>
  );
}

