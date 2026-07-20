import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  const countColor = count > 0 ? '#4cc9f0' : count < 0 ? '#f72585' : '#e0e0ff';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Counter</Text>

        <View style={styles.displayCard}>
          <Text style={styles.displayLabel}>Current Value</Text>
          <Text style={[styles.countText, { color: countColor }]}>{count}</Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.btn, styles.btnMinus]} onPress={decrement} activeOpacity={0.8}>
            <Text style={styles.btnSymbol}>−</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btn, styles.btnPlus]} onPress={increment} activeOpacity={0.8}>
            <Text style={styles.btnSymbol}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.resetBtn} onPress={reset} activeOpacity={0.8}>
          <Text style={styles.resetLabel}>RESET</Text>
        </TouchableOpacity>

        <View style={styles.statusRow}>
          <View style={[styles.statusBadge, { backgroundColor: count > 0 ? '#023e58' : count < 0 ? '#2d0a1e' : '#1a1a2e' }]}>
            <Text style={[styles.statusText, { color: count > 0 ? '#4cc9f0' : count < 0 ? '#f72585' : '#8892b0' }]}>
              {count > 0 ? 'Positive' : count < 0 ? 'Negative' : 'Zero'}
            </Text>
          </View>
        </View>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#0f0f23',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#e0e0ff',
    letterSpacing: 2,
    marginBottom: 36,
    textTransform: 'uppercase',
  },
  displayCard: {
    width: '100%',
    backgroundColor: '#1a1a2e',
    borderRadius: 24,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    shadowColor: '#4361ee',
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  displayLabel: {
    fontSize: 13,
    color: '#8892b0',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  countText: {
    fontSize: 80,
    fontWeight: '900',
    lineHeight: 88,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  btn: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  btnPlus: {
    backgroundColor: '#4cc9f0',
    shadowColor: '#4cc9f0',
  },
  btnMinus: {
    backgroundColor: '#f72585',
    shadowColor: '#f72585',
  },
  btnSymbol: {
    fontSize: 40,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 46,
  },
  resetBtn: {
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 50,
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#4361ee',
  },
  resetLabel: {
    color: '#4361ee',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 2,
  },
  statusRow: {
    marginTop: 28,
  },
  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
