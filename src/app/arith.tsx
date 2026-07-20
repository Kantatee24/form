import React, { useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Op = 'ADD' | 'SUB' | 'MUL' | 'DIV';
type HistEntry = { expr: string; result: string; id: number; opColor: string };

const OPS: { label: string; symbol: string; op: Op; color: string }[] = [
  { label: 'ADD', symbol: '+', op: 'ADD', color: '#4cc9f0' },
  { label: 'SUB', symbol: '−', op: 'SUB', color: '#f72585' },
  { label: 'MUL', symbol: '×', op: 'MUL', color: '#b5179e' },
  { label: 'DIV', symbol: '÷', op: 'DIV', color: '#4361ee' },
];

let _id = 0;

export default function Arith() {
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [activeOp, setActiveOp] = useState<Op | null>(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<HistEntry[]>([]);

  const resultScale = useRef(new Animated.Value(1)).current;
  const resultOpacity = useRef(new Animated.Value(1)).current;

  const animateResult = () => {
    resultScale.setValue(0.7);
    resultOpacity.setValue(0);
    Animated.parallel([
      Animated.spring(resultScale, { toValue: 1, friction: 5, tension: 280, useNativeDriver: true }),
      Animated.timing(resultOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start();
  };

  const calc = (op: Op) => {
    setError('');
    setActiveOp(op);
    const a = parseFloat(x);
    const b = parseFloat(y);
    if (isNaN(a) || isNaN(b)) { setError('Enter valid numbers'); setResult(null); return; }
    if (op === 'DIV' && b === 0) { setError('Cannot divide by zero'); setResult(null); return; }
    const raw = op === 'ADD' ? a + b : op === 'SUB' ? a - b : op === 'MUL' ? a * b : a / b;
    const res = Number.isInteger(raw) ? String(raw) : raw.toFixed(4).replace(/\.?0+$/, '');
    const opData = OPS.find((o) => o.op === op)!;
    const expr = `${a} ${opData.symbol} ${b}`;
    setResult(res);
    setHistory((prev) => [{ expr, result: res, id: _id++, opColor: opData.color }, ...prev.slice(0, 4)]);
    animateResult();
  };

  const reset = () => {
    setX(''); setY(''); setResult(null); setActiveOp(null); setError('');
  };

  const swap = () => { setX(y); setY(x); };

  const activeOpData = OPS.find((o) => o.op === activeOp);

  return (
    <SafeAreaView style={S.safe}>
      <ScrollView contentContainerStyle={S.scroll} keyboardShouldPersistTaps="handled">
        <Text style={S.title}>Arithmetic</Text>

        {/* Result Card */}
        <Animated.View style={[S.resultCard, { transform: [{ scale: resultScale }], opacity: resultOpacity }]}>
          {result !== null && activeOpData ? (
            <>
              <Text style={S.expr}>
                {x} <Text style={{ color: activeOpData.color, fontWeight: '900' }}>{activeOpData.symbol}</Text> {y}
              </Text>
              <Text style={S.equals}>=</Text>
              <Text style={[S.resultVal, { color: activeOpData.color }]}>{result}</Text>
            </>
          ) : (
            <Text style={S.resultPlaceholder}>
              {error || 'Enter numbers and pick an operation'}
            </Text>
          )}
          {!!error && <Text style={S.errorTxt}>{error}</Text>}
        </Animated.View>

        {/* Inputs */}
        <View style={S.inputsSection}>
          <View style={S.inputGroup}>
            <Text style={S.inputLabel}>Number A</Text>
            <View style={S.inputRow}>
              <TextInput
                style={S.input}
                keyboardType="numeric"
                value={x}
                onChangeText={setX}
                placeholder="0"
                placeholderTextColor="#4a4a6a"
                selectionColor="#4cc9f0"
              />
              {!!x && (
                <TouchableOpacity style={S.clearBtn} onPress={() => setX('')}>
                  <Text style={S.clearTxt}>×</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Swap Button */}
          <TouchableOpacity style={S.swapBtn} onPress={swap} activeOpacity={0.75}>
            <Text style={S.swapTxt}>⇄</Text>
          </TouchableOpacity>

          <View style={S.inputGroup}>
            <Text style={S.inputLabel}>Number B</Text>
            <View style={S.inputRow}>
              <TextInput
                style={S.input}
                keyboardType="numeric"
                value={y}
                onChangeText={setY}
                placeholder="0"
                placeholderTextColor="#4a4a6a"
                selectionColor="#4cc9f0"
              />
              {!!y && (
                <TouchableOpacity style={S.clearBtn} onPress={() => setY('')}>
                  <Text style={S.clearTxt}>×</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Operation Buttons */}
        <View style={S.opRow}>
          {OPS.map(({ label, op, color }) => (
            <TouchableOpacity
              key={op}
              style={[S.opBtn, { borderColor: color }, activeOp === op && { backgroundColor: color }]}
              onPress={() => calc(op)}
              activeOpacity={0.75}
            >
              <Text style={[S.opLabel, { color: activeOp === op ? '#fff' : color }]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={S.resetBtn} onPress={reset} activeOpacity={0.8}>
          <Text style={S.resetTxt}>⟳  RESET</Text>
        </TouchableOpacity>

        {/* History */}
        {history.length > 0 && (
          <View style={S.histSection}>
            <Text style={S.histTitle}>History</Text>
            {history.map((h, i) => (
              <View key={h.id} style={[S.histRow, { opacity: 1 - i * 0.18 }]}>
                <Text style={S.histExpr}>{h.expr}</Text>
                <Text style={S.histEq}>=</Text>
                <Text style={[S.histResult, { color: h.opColor }]}>{h.result}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const S = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f0f23' },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#e0e0ff',
    letterSpacing: 3,
    marginBottom: 20,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  resultCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    minHeight: 110,
    justifyContent: 'center',
  },
  expr: { fontSize: 17, color: '#8892b0', marginBottom: 4 },
  equals: { fontSize: 15, color: '#8892b0', marginBottom: 4 },
  resultVal: { fontSize: 52, fontWeight: '900' },
  resultPlaceholder: { fontSize: 14, color: '#4a4a6a', fontStyle: 'italic', textAlign: 'center' },
  errorTxt: { fontSize: 13, color: '#f72585', marginTop: 8, fontWeight: '600' },
  inputsSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    marginBottom: 18,
  },
  inputGroup: { flex: 1 },
  inputLabel: {
    fontSize: 11,
    color: '#8892b0',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
    fontWeight: '700',
  },
  inputRow: { position: 'relative' },
  input: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    color: '#e0e0ff',
    fontSize: 22,
    fontWeight: '700',
    paddingHorizontal: 14,
    paddingVertical: 13,
    textAlign: 'center',
    paddingRight: 36,
  },
  clearBtn: {
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  clearTxt: { color: '#8892b0', fontSize: 18, fontWeight: '700' },
  swapBtn: {
    width: 40,
    height: 48,
    backgroundColor: '#16213e',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
    alignSelf: 'flex-end',
  },
  swapTxt: { color: '#4361ee', fontSize: 18, fontWeight: '700' },
  opRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  opBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  opLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  resetBtn: {
    paddingVertical: 13,
    paddingHorizontal: 44,
    borderRadius: 50,
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#4361ee',
    alignSelf: 'center',
    marginBottom: 24,
  },
  resetTxt: { color: '#4361ee', fontWeight: '700', fontSize: 13, letterSpacing: 2 },
  histSection: {
    backgroundColor: '#16213e',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2d2d5e',
  },
  histTitle: {
    fontSize: 11,
    color: '#8892b0',
    letterSpacing: 2,
    textTransform: 'uppercase',
    fontWeight: '700',
    marginBottom: 12,
  },
  histRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#2d2d5e',
    gap: 8,
  },
  histExpr: { flex: 1, color: '#e0e0ff', fontSize: 14 },
  histEq: { color: '#8892b0', fontSize: 13 },
  histResult: { fontSize: 16, fontWeight: '800', minWidth: 60, textAlign: 'right' },
});
