import React, { useCallback, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const STEPS = [1, 5, 10];

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState<{ delta: number; id: number }[]>([]);
  const idRef = useRef(0);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const rapidRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const bounce = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.25, duration: 70, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, tension: 320, useNativeDriver: true }),
    ]).start();
  };

  const triggerGlow = () => {
    glowAnim.setValue(1);
    Animated.timing(glowAnim, {
      toValue: 0,
      duration: 1000,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  };

  const change = useCallback((delta: number) => {
    setCount((prev) => {
      const next = prev + delta;
      if (next !== 0 && next % 10 === 0) triggerGlow();
      return next;
    });
    setHistory((prev) => [{ delta, id: idRef.current++ }, ...prev.slice(0, 4)]);
    bounce();
  }, []);

  const reset = () => {
    setCount(0);
    setHistory([]);
    bounce();
  };

  const startRapid = (dir: 1 | -1) => {
    change(dir * step);
    rapidRef.current = setInterval(() => change(dir * step), 110);
  };

  const stopRapid = () => {
    if (rapidRef.current) {
      clearInterval(rapidRef.current);
      rapidRef.current = null;
    }
  };

  const countColor = count > 0 ? '#4cc9f0' : count < 0 ? '#f72585' : '#e0e0ff';

  return (
    <SafeAreaView style={S.safe}>
      <View style={S.container}>
        <Text style={S.title}>Counter</Text>

        {/* Display Card */}
        <View style={S.card}>
          {/* Glow ring on milestone */}
          <Animated.View style={[S.glowRing, { opacity: glowAnim }]} />

          <Text style={S.cardLabel}>CURRENT VALUE</Text>
          <Animated.Text style={[S.countNum, { color: countColor, transform: [{ scale: scaleAnim }] }]}>
            {count}
          </Animated.Text>

          {/* History tags */}
          <View style={S.histRow}>
            {history.length === 0 ? (
              <Text style={S.histEmpty}>Press + or − to start</Text>
            ) : (
              history.map((h, i) => (
                <View
                  key={h.id}
                  style={[
                    S.histTag,
                    {
                      backgroundColor: h.delta > 0 ? '#023e58' : '#2d0a1e',
                      opacity: 1 - i * 0.2,
                    },
                  ]}
                >
                  <Text style={[S.histText, { color: h.delta > 0 ? '#4cc9f0' : '#f72585' }]}>
                    {h.delta > 0 ? '+' : ''}
                    {h.delta}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        {/* Step selector */}
        <View style={S.stepRow}>
          <Text style={S.stepRowLabel}>STEP</Text>
          {STEPS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[S.stepChip, step === s && S.stepChipOn]}
              onPress={() => setStep(s)}
              activeOpacity={0.75}
            >
              <Text style={[S.stepChipTxt, step === s && S.stepChipTxtOn]}>×{s}</Text>
            </TouchableOpacity>
          ))}
          <Text style={S.longPressHint}>hold for rapid</Text>
        </View>

        {/* +/- Buttons */}
        <View style={S.btnRow}>
          <Pressable
            style={[S.btn, S.btnM]}
            onPress={() => change(-step)}
            onLongPress={() => startRapid(-1)}
            onPressOut={stopRapid}
            delayLongPress={350}
          >
            <Text style={S.btnIcon}>−</Text>
          </Pressable>
          <Pressable
            style={[S.btn, S.btnP]}
            onPress={() => change(step)}
            onLongPress={() => startRapid(1)}
            onPressOut={stopRapid}
            delayLongPress={350}
          >
            <Text style={S.btnIcon}>+</Text>
          </Pressable>
        </View>

        <TouchableOpacity style={S.resetBtn} onPress={reset} activeOpacity={0.8}>
          <Text style={S.resetTxt}>⟳  RESET</Text>
        </TouchableOpacity>

        {/* Status Badge */}
        <View
          style={[
            S.badge,
            {
              backgroundColor:
                count > 0 ? '#023e58' : count < 0 ? '#2d0a1e' : '#1a1a2e',
            },
          ]}
        >
          <Text style={[S.badgeTxt, { color: countColor }]}>
            {count > 0 ? '▲  Positive' : count < 0 ? '▼  Negative' : '●  Zero'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const S = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f0f23' },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#0f0f23',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#e0e0ff',
    letterSpacing: 3,
    marginBottom: 28,
    textTransform: 'uppercase',
  },
  card: {
    width: '100%',
    backgroundColor: '#1a1a2e',
    borderRadius: 24,
    paddingVertical: 36,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#2d2d5e',
    elevation: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  glowRing: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#ffd60a',
  },
  cardLabel: {
    fontSize: 11,
    color: '#8892b0',
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  countNum: { fontSize: 84, fontWeight: '900', lineHeight: 92 },
  histRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 18,
    minHeight: 26,
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  histEmpty: { fontSize: 12, color: '#4a4a6a', fontStyle: 'italic' },
  histTag: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12 },
  histText: { fontSize: 12, fontWeight: '800' },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  stepRowLabel: {
    color: '#8892b0',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginRight: 4,
  },
  stepChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#2d2d5e',
    backgroundColor: '#16213e',
  },
  stepChipOn: { borderColor: '#4cc9f0', backgroundColor: 'rgba(76,201,240,0.15)' },
  stepChipTxt: { color: '#8892b0', fontWeight: '700', fontSize: 13 },
  stepChipTxtOn: { color: '#4cc9f0' },
  longPressHint: { fontSize: 10, color: '#4a4a6a', marginLeft: 4, fontStyle: 'italic' },
  btnRow: { flexDirection: 'row', gap: 20, marginBottom: 20 },
  btn: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowOpacity: 0.6,
    shadowRadius: 14,
  },
  btnP: { backgroundColor: '#4cc9f0', shadowColor: '#4cc9f0' },
  btnM: { backgroundColor: '#f72585', shadowColor: '#f72585' },
  btnIcon: { fontSize: 42, fontWeight: '700', color: '#fff', lineHeight: 48 },
  resetBtn: {
    paddingVertical: 13,
    paddingHorizontal: 44,
    borderRadius: 50,
    backgroundColor: '#16213e',
    borderWidth: 1.5,
    borderColor: '#4361ee',
    marginBottom: 22,
  },
  resetTxt: { color: '#4361ee', fontWeight: '700', fontSize: 13, letterSpacing: 2 },
  badge: { paddingVertical: 8, paddingHorizontal: 26, borderRadius: 20 },
  badgeTxt: { fontSize: 13, fontWeight: '700', letterSpacing: 1 },
});
