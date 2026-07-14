import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { RadioButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const DEPARTMENTS = [
  { label: 'Please Select Department', value: '', index: 0 },
  { label: 'Civil Engineering', value: 'CE', index: 1 },
  { label: 'Computer Education', value: 'CED', index: 2 },
  { label: 'Electrical Engineering', value: 'EE', index: 3 },
  { label: 'Mechanical Engineering', value: 'ME', index: 4 },
];

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#F5F5F5',
    padding: 5,
  },
  display: {
    height: 120,
    padding: 10,
    backgroundColor: 'pink',
    paddingHorizontal: 20,
  },
  sectionContainer: {
    paddingVertical: 20,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  comment: {
    height: 80,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
});

export default function Form() {
  const [data, setData] = useState({
    name: '',
    gender: '',
    dept: '',
    comment: '',
    isAgree: false,
  });

  const updateData = (key: string, value: any) => {
    setData({ ...data, [key]: value });
  };

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <ScrollView style={styles.display}>
          <Text>Name: {data.name}</Text>
          <Text>Gender: {data.gender}</Text>
          <Text>Dept: {data.dept}</Text>
          <Text>Comment: {data.comment}</Text>
          <Text>Agree: {data.isAgree ? 'Yes' : 'No'}</Text>
        </ScrollView>

        <View style={styles.sectionContainer}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            value={data.name}
            onChangeText={(text) => updateData('name', text)}
            placeholder="Enter Your Name"
          />
        </View>

        <RadioButton.Group
          value={data.gender}
          onValueChange={(value) => updateData('gender', value)}
        >
          <Text style={styles.label}>Gender:</Text>
          <View style={styles.rowContainer}>
            <RadioButton value="Male" />
            <Text>Male</Text>
          </View>
          <View style={styles.rowContainer}>
            <RadioButton value="Female" />
            <Text>Female</Text>
          </View>
        </RadioButton.Group>

        <View style={styles.sectionContainer}>
          <Text style={styles.label}>Department:</Text>
          <Dropdown
            data={DEPARTMENTS}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder="Select Department"
            onChange={(item) => updateData('dept', item.value)}
            value={data.dept}
          />
        </View>

        <View>
          <Text style={styles.label}>Comment:</Text>
          <TextInput
            style={styles.comment}
            multiline
            value={data.comment}
            onChangeText={(text) => updateData('comment', text)}
            placeholder="Enter Your Comment"
          />
        </View>

        <View style={styles.switchContainer}>
          <Text>Do you agree?</Text>
          <Switch
            trackColor={{ true: '#47F', false: 'grey' }}
            thumbColor="pink"
            value={data.isAgree}
            onValueChange={(value) => updateData('isAgree', value)}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}








