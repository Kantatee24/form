import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Operation = 'ADD' | 'SUB' | 'MUL' | 'DIV' | null;

const OP_CONFIG: { label: string; op: Operation; color: string; glow: string }[] = [
  { label: 'ADD', op: 'ADD', color: '#4cc9f0', glow: '#4cc9f0' },
  { label: 'SUB', op: 'SUB', color: '#f72585', glow: '#f72585' },
  { label: 'MUL', op: 'MUL', color: '#7209b7', glow: '#b5179e' },
  { label: 'DIV', op: 'DIV', color: '#4361ee', glow: '#4361ee' },
];

export default function Arith() {
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [activeOp, setActiveOp] = useState<Operation>(null);
  const [error, setError] = useState('');

  const calculate = (op: Operation) => {
    setActiveOp(op);
    setError('');
    const a = parseFloat(x);
    const b = parseFloat(y);
    if (isNaN(a) || isNaN(b)) {
      setError('Please enter valid numbers');
      setResult(null);
      return;
    }
    if (op === 'DIV' && b === 0) {
      setError('Cannot divide by zero');
      setResult(null);
      return;
    }
    const res =
      op === 'ADD' ? a + b :
      op === 'SUB' ? a - b :
      op === 'MUL' ? a * b :
      a / b;
    setResult(Number.isInteger(res) ? String(res) : res.toFixed(4));
  };

  const handleReset = () => {
    setX('');
    setY('');
    setResult(null);
    setActiveOp(null);
    setError('');
  };

  const opSymbol = activeOp === 'ADD' ? '+' : activeOp === 'SUB' ? '−' : activeOp === 'MUL' ? '×' : activeOp === 'DIV' ? '÷' : '?';
  const opColor = OP_CONFIG.find((o) => o.op === activeOp)?.color ?? '#8892b0';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Arithmetic</Text>

        <View style={styles.resultCard}>
          {result !== null ? (
            <>
              <Text style={styles.expression}>
                {x || '0'} <Text style={{ color: opColor }}>{opSymbol}</Text> {y || '0'}
              </Text>
              <Text style={styles.equals}>=</Text>
              <Text style={[styles.resultValue, { color: opColor }]}>{result}</Text>
            </>
          ) : (
            <Text style={styles.resultPlaceholder}>
              {error || 'Enter numbers & choose operation'}
            </Text>
          )}
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>

        <View style={styles.inputsRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Number A</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={x}
              onChangeText={setX}
              placeholder="0"
              placeholderTextColor="#4a4a6a"
              selectionColor="#4cc9f0"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Number B</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={y}
              onChangeText={setY}
              placeholder="0"
              placeholderTextColor="#4a4a6a"
              selectionColor="#4cc9f0"
            />
          </View>
        </View>

        <View style={styles.opRow}>
          {OP_CONFIG.map(({ label, op, color }) => (
            <TouchableOpacity
              key={op}
              style={[
                styles.opBtn,
                { borderColor: color },
                activeOp === op && { backgroundColor: color },
              ]}
              onPress={() => calculate(op)}
              activeOpacity={0.75}
            >
              <Text style={[styles.opLabel, { color: activeOp === op ? '#fff' : color }]}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.resetBtn} onPress={handleReset} activeOpacity={0.8}>
          <Text style={styles.resetLabel}>⟳  RESET</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0f23',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: '#0f0f23',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#e0e0ff',
    letterSpacing: 2,
    marginBottom: 24,
    textTransform: 'uppercase',
  },
  resultCard: {
    width: '100%',
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    minHeight: 120,
    justifyContent: 'center',
  },
  expression: {
    fontSize: 18,
    color: '#8892b0',
    marginBottom: 4,
  },
  equals: {
    fontSize: 16,
    color: '#8892b0',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 48,
    fontWeight: '900',
  },
  resultPlaceholder: {
    fontSize: 14,
    color: '#4a4a6a',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 13,
    color: '#f72585',
    marginTop: 8,
    fontWeight: '600',
  },
  inputsRow: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
    marginBottom: 24,
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 11,
    color: '#8892b0',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    color: '#e0e0ff',
    fontSize: 22,
    fontWeight: '700',
    paddingHorizontal: 16,
    paddingVertical: 14,
    textAlign: 'center',
  },
  opRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 20,
  },
  opBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  opLabel: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  resetBtn: {
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 50,
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#4361ee',
    marginTop: 4,
  },
  resetLabel: {
    color: '#4361ee',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 2,
  },
});
