import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { RadioButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const DEPARTMENTS = [
  { label: 'Please Select Department', value: '' },
  { label: 'Civil Engineering (CE)', value: 'CE' },
  { label: 'Computer Education (CED)', value: 'CED' },
  { label: 'Electrical Engineering (EE)', value: 'EE' },
  { label: 'Mechanical Engineering (ME)', value: 'ME' },
];

const GENDERS = ['Male', 'Female', 'Other'];

type FormData = {
  name: string;
  gender: string;
  dept: string;
  comment: string;
  isAgree: boolean;
};

export default function CEDForm() {
  const [data, setData] = useState<FormData>({
    name: '',
    gender: '',
    dept: '',
    comment: '',
    isAgree: false,
  });

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const deptLabel = DEPARTMENTS.find((d) => d.value === data.dept)?.label ?? '—';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* Live Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Summary</Text>
          <View style={styles.summaryGrid}>
            <SummaryRow label="Name" value={data.name || '—'} />
            <SummaryRow label="Gender" value={data.gender || '—'} />
            <SummaryRow label="Dept" value={data.dept || '—'} />
            <SummaryRow label="Agree" value={data.isAgree ? 'Yes ✓' : 'No'} color={data.isAgree ? '#4cc9f0' : '#8892b0'} />
            {data.comment ? <SummaryRow label="Note" value={data.comment} /> : null}
          </View>
        </View>

        {/* Name */}
        <FieldCard>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={data.name}
            onChangeText={(t) => update('name', t)}
            placeholder="Enter your full name"
            placeholderTextColor="#4a4a6a"
            selectionColor="#4cc9f0"
          />
        </FieldCard>

        {/* Gender */}
        <FieldCard>
          <Text style={styles.label}>Gender</Text>
          <RadioButton.Group value={data.gender} onValueChange={(v) => update('gender', v)}>
            <View style={styles.radioRow}>
              {GENDERS.map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[styles.radioChip, data.gender === g && styles.radioChipActive]}
                  onPress={() => update('gender', g)}
                  activeOpacity={0.75}
                >
                  <RadioButton value={g} color="#4cc9f0" uncheckedColor="#4a4a6a" />
                  <Text style={[styles.radioLabel, data.gender === g && styles.radioLabelActive]}>{g}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </RadioButton.Group>
        </FieldCard>

        {/* Department */}
        <FieldCard>
          <Text style={styles.label}>Department</Text>
          <Dropdown
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            itemTextStyle={styles.dropdownItemText}
            selectedTextStyle={styles.dropdownSelected}
            placeholderStyle={styles.dropdownPlaceholder}
            activeColor="#1a1a2e"
            data={DEPARTMENTS}
            maxHeight={260}
            labelField="label"
            valueField="value"
            placeholder="Select your department"
            onChange={(item) => update('dept', item.value)}
            value={data.dept}
          />
        </FieldCard>

        {/* Comment */}
        <FieldCard>
          <Text style={styles.label}>Comment</Text>
          <TextInput
            style={styles.textarea}
            multiline
            numberOfLines={3}
            value={data.comment}
            onChangeText={(t) => update('comment', t)}
            placeholder="Write a comment (optional)"
            placeholderTextColor="#4a4a6a"
            selectionColor="#4cc9f0"
            textAlignVertical="top"
          />
        </FieldCard>

        {/* Agreement Switch */}
        <FieldCard>
          <View style={styles.switchRow}>
            <View style={styles.switchTextGroup}>
              <Text style={styles.label}>Agreement</Text>
              <Text style={styles.switchSub}>I agree to the terms and conditions</Text>
            </View>
            <Switch
              trackColor={{ true: '#4cc9f0', false: '#2d2d5e' }}
              thumbColor={data.isAgree ? '#fff' : '#8892b0'}
              ios_backgroundColor="#2d2d5e"
              value={data.isAgree}
              onValueChange={(v) => update('isAgree', v)}
            />
          </View>
        </FieldCard>

      </ScrollView>
    </SafeAreaView>
  );
}

function FieldCard({ children }: { children: React.ReactNode }) {
  return <View style={styles.fieldCard}>{children}</View>;
}

function SummaryRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryKey}>{label}</Text>
      <Text style={[styles.summaryVal, color ? { color } : {}]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 32,
    backgroundColor: '#0f0f23',
  },
  summaryCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#4361ee',
  },
  summaryTitle: {
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: '#4361ee',
    fontWeight: '700',
    marginBottom: 12,
  },
  summaryGrid: {
    gap: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  summaryKey: {
    color: '#8892b0',
    fontSize: 13,
    fontWeight: '600',
    width: 56,
  },
  summaryVal: {
    color: '#e0e0ff',
    fontSize: 13,
    flex: 1,
    textAlign: 'right',
  },
  fieldCard: {
    backgroundColor: '#16213e',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2d2d5e',
  },
  label: {
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: '#8892b0',
    fontWeight: '700',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#0f0f23',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    color: '#e0e0ff',
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textarea: {
    backgroundColor: '#0f0f23',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    color: '#e0e0ff',
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 80,
  },
  radioRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  radioChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 50,
    paddingRight: 14,
    borderWidth: 1.5,
    borderColor: '#2d2d5e',
    backgroundColor: '#0f0f23',
  },
  radioChipActive: {
    borderColor: '#4cc9f0',
    backgroundColor: 'rgba(76,201,240,0.1)',
  },
  radioLabel: {
    color: '#8892b0',
    fontSize: 14,
    fontWeight: '600',
  },
  radioLabelActive: {
    color: '#4cc9f0',
  },
  dropdown: {
    backgroundColor: '#0f0f23',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    paddingHorizontal: 14,
    paddingVertical: 10,
    height: 48,
  },
  dropdownContainer: {
    backgroundColor: '#16213e',
    borderColor: '#2d2d5e',
    borderRadius: 12,
    overflow: 'hidden',
  },
  dropdownItemText: {
    color: '#e0e0ff',
    fontSize: 14,
  },
  dropdownSelected: {
    color: '#e0e0ff',
    fontSize: 15,
  },
  dropdownPlaceholder: {
    color: '#4a4a6a',
    fontSize: 15,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchTextGroup: {
    flex: 1,
    marginRight: 12,
  },
  switchSub: {
    color: '#4a4a6a',
    fontSize: 12,
    marginTop: 2,
  },
});
