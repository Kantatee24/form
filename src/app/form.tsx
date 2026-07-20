import React, { useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { RadioButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const DEPARTMENTS = [
  { label: 'Civil Engineering (CE)', value: 'CE' },
  { label: 'Computer Education (CED)', value: 'CED' },
  { label: 'Electrical Engineering (EE)', value: 'EE' },
  { label: 'Mechanical Engineering (ME)', value: 'ME' },
];

const GENDERS = ['Male', 'Female', 'Other'];

const STEPS = ['Personal', 'Department', 'Review'];

type FormData = {
  name: string;
  gender: string;
  dept: string;
  comment: string;
  isAgree: boolean;
};

export default function CEDForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState<FormData>({
    name: '',
    gender: '',
    dept: '',
    comment: '',
    isAgree: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData | 'agree', string>>>({});

  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;
  const checkOpacity = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const shake = () => {
    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 7, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -7, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const validate = (currentStep: number) => {
    const errs: typeof errors = {};
    if (currentStep === 0) {
      if (!data.name.trim()) errs.name = 'Name is required';
      if (!data.gender) errs.gender = 'Please select a gender';
    } else if (currentStep === 1) {
      if (!data.dept) errs.dept = 'Please select a department';
    } else if (currentStep === 2) {
      if (!data.isAgree) errs.agree = 'You must agree to continue';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const animateTo = (nextStep: number, dir: 1 | -1 = 1) => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 160, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: -dir * 60, duration: 200, useNativeDriver: true }),
    ]).start(() => {
      setStep(nextStep);
      slideAnim.setValue(dir * 60);
      Animated.parallel([
        Animated.spring(slideAnim, { toValue: 0, friction: 8, tension: 80, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 220, useNativeDriver: true }),
      ]).start();
    });
    Animated.timing(progressAnim, {
      toValue: nextStep / (STEPS.length - 1),
      duration: 350,
      useNativeDriver: false,
    }).start();
  };

  const goNext = () => {
    if (!validate(step)) { shake(); return; }
    if (step < STEPS.length - 1) {
      animateTo(step + 1, 1);
    } else {
      handleSubmit();
    }
  };

  const goBack = () => animateTo(step - 1, -1);

  const handleSubmit = () => {
    if (!validate(step)) { shake(); return; }
    setSubmitted(true);
    checkScale.setValue(0);
    checkOpacity.setValue(0);
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(checkScale, { toValue: 1, friction: 4, tension: 200, useNativeDriver: true }),
        Animated.timing(checkOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]).start();
    }, 100);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(0);
    setData({ name: '', gender: '', dept: '', comment: '', isAgree: false });
    setErrors({});
    progressAnim.setValue(0);
    slideAnim.setValue(0);
    fadeAnim.setValue(1);
  };

  const deptLabel = DEPARTMENTS.find((d) => d.value === data.dept)?.label ?? '—';

  // ── Success Screen ──────────────────────────────────────────────
  if (submitted) {
    return (
      <SafeAreaView style={S.safe}>
        <Animated.View style={[S.successScreen, { opacity: checkOpacity }]}>
          <Animated.View style={[S.checkCircle, { transform: [{ scale: checkScale }] }]}>
            <Text style={S.checkMark}>✓</Text>
          </Animated.View>
          <Text style={S.successTitle}>Submitted!</Text>
          <Text style={S.successSub}>Your form has been received</Text>

          <View style={S.summaryBox}>
            <SRow label="Name" value={data.name} />
            <SRow label="Gender" value={data.gender} />
            <SRow label="Dept" value={data.dept} />
            {data.comment ? <SRow label="Note" value={data.comment} /> : null}
            <SRow label="Agreed" value="Yes ✓" color="#4cc9f0" />
          </View>

          <TouchableOpacity style={S.resetBtn} onPress={resetForm} activeOpacity={0.8}>
            <Text style={S.resetTxt}>⟳  Submit Another</Text>
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>
    );
  }

  // ── Form Wizard ─────────────────────────────────────────────────
  return (
    <SafeAreaView style={S.safe}>
      <View style={S.wrapper}>

        {/* Step Header */}
        <View style={S.header}>
          <View style={S.stepDots}>
            {STEPS.map((label, i) => (
              <View key={i} style={S.dotGroup}>
                <View style={[S.dot, i <= step && S.dotActive]}>
                  {i < step ? (
                    <Text style={S.dotCheck}>✓</Text>
                  ) : (
                    <Text style={[S.dotNum, i === step && S.dotNumActive]}>{i + 1}</Text>
                  )}
                </View>
                {i < STEPS.length - 1 && (
                  <View style={[S.dotLine, i < step && S.dotLineActive]} />
                )}
              </View>
            ))}
          </View>
          <Text style={S.stepName}>{STEPS[step]}</Text>

          {/* Progress Bar */}
          <View style={S.progressTrack}>
            <Animated.View
              style={[
                S.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                  }),
                },
              ]}
            />
          </View>
        </View>

        {/* Page Content */}
        <Animated.View
          style={[
            S.pageWrap,
            { opacity: fadeAnim, transform: [{ translateX: slideAnim }, { translateX: shakeAnim }] },
          ]}
        >
          <ScrollView contentContainerStyle={S.pageScroll} keyboardShouldPersistTaps="handled">

            {/* ── STEP 0: Personal ── */}
            {step === 0 && (
              <>
                <Card>
                  <Label text="Full Name" />
                  <TextInput
                    style={[S.input, !!errors.name && S.inputError]}
                    value={data.name}
                    onChangeText={(t) => update('name', t)}
                    placeholder="Enter your full name"
                    placeholderTextColor="#4a4a6a"
                    selectionColor="#4cc9f0"
                  />
                  {errors.name && <ErrText msg={errors.name} />}
                </Card>

                <Card>
                  <Label text="Gender" />
                  <RadioButton.Group value={data.gender} onValueChange={(v) => update('gender', v)}>
                    <View style={S.radioRow}>
                      {GENDERS.map((g) => (
                        <TouchableOpacity
                          key={g}
                          style={[S.radioChip, data.gender === g && S.radioChipOn]}
                          onPress={() => update('gender', g)}
                          activeOpacity={0.75}
                        >
                          <RadioButton value={g} color="#4cc9f0" uncheckedColor="#4a4a6a" />
                          <Text style={[S.radioTxt, data.gender === g && S.radioTxtOn]}>{g}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </RadioButton.Group>
                  {errors.gender && <ErrText msg={errors.gender} />}
                </Card>
              </>
            )}

            {/* ── STEP 1: Department ── */}
            {step === 1 && (
              <Card>
                <Label text="Department" />
                <Dropdown
                  style={[S.dropdown, !!errors.dept && S.inputError]}
                  containerStyle={S.dropContainer}
                  itemTextStyle={S.dropItemTxt}
                  selectedTextStyle={S.dropSelected}
                  placeholderStyle={S.dropPlaceholder}
                  activeColor="#1a1a2e"
                  data={DEPARTMENTS}
                  maxHeight={260}
                  labelField="label"
                  valueField="value"
                  placeholder="Select your department"
                  onChange={(item) => update('dept', item.value)}
                  value={data.dept}
                />
                {errors.dept && <ErrText msg={errors.dept} />}

                {data.dept ? (
                  <View style={S.deptBadge}>
                    <Text style={S.deptBadgeTxt}>{data.dept}</Text>
                    <Text style={S.deptBadgeLabel}>{deptLabel}</Text>
                  </View>
                ) : null}
              </Card>
            )}

            {/* ── STEP 2: Review ── */}
            {step === 2 && (
              <>
                {/* Mini Summary */}
                <View style={S.reviewCard}>
                  <Text style={S.reviewTitle}>Review Your Info</Text>
                  <SRow label="Name" value={data.name || '—'} />
                  <SRow label="Gender" value={data.gender || '—'} />
                  <SRow label="Dept" value={data.dept || '—'} />
                </View>

                <Card>
                  <Label text="Comment (optional)" />
                  <TextInput
                    style={S.textarea}
                    multiline
                    numberOfLines={3}
                    value={data.comment}
                    onChangeText={(t) => update('comment', t)}
                    placeholder="Any additional notes?"
                    placeholderTextColor="#4a4a6a"
                    selectionColor="#4cc9f0"
                    textAlignVertical="top"
                  />
                </Card>

                <Card>
                  <View style={S.agreeRow}>
                    <View style={S.agreeTexts}>
                      <Label text="Agreement" />
                      <Text style={S.agreeSub}>I agree to the terms and conditions</Text>
                    </View>
                    <Switch
                      trackColor={{ true: '#4cc9f0', false: '#2d2d5e' }}
                      thumbColor={data.isAgree ? '#fff' : '#8892b0'}
                      ios_backgroundColor="#2d2d5e"
                      value={data.isAgree}
                      onValueChange={(v) => { update('isAgree', v); setErrors((p) => ({ ...p, agree: undefined })); }}
                    />
                  </View>
                  {errors.agree && <ErrText msg={errors.agree} />}
                </Card>
              </>
            )}

          </ScrollView>
        </Animated.View>

        {/* Navigation */}
        <View style={S.navRow}>
          {step > 0 ? (
            <TouchableOpacity style={S.backBtn} onPress={goBack} activeOpacity={0.8}>
              <Text style={S.backTxt}>← Back</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ flex: 1 }} />
          )}

          <TouchableOpacity
            style={[S.nextBtn, step === STEPS.length - 1 && S.submitBtn]}
            onPress={goNext}
            activeOpacity={0.85}
          >
            <Text style={S.nextTxt}>
              {step === STEPS.length - 1 ? 'Submit ✓' : 'Next →'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// ── Helper Components ──────────────────────────────────────────────
function Card({ children }: { children: React.ReactNode }) {
  return <View style={S.card}>{children}</View>;
}
function Label({ text }: { text: string }) {
  return <Text style={S.fieldLabel}>{text}</Text>;
}
function ErrText({ msg }: { msg: string }) {
  return <Text style={S.errTxt}>{msg}</Text>;
}
function SRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={S.sRow}>
      <Text style={S.sKey}>{label}</Text>
      <Text style={[S.sVal, color ? { color } : {}]}>{value}</Text>
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────────────────
const S = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0f0f23' },
  wrapper: { flex: 1, backgroundColor: '#0f0f23' },

  // Header / progress
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12, backgroundColor: '#0f0f23' },
  stepDots: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  dotGroup: { flexDirection: 'row', alignItems: 'center' },
  dot: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: '#16213e', borderWidth: 2, borderColor: '#2d2d5e',
    alignItems: 'center', justifyContent: 'center',
  },
  dotActive: { borderColor: '#4cc9f0', backgroundColor: '#023e58' },
  dotNum: { color: '#8892b0', fontSize: 12, fontWeight: '700' },
  dotNumActive: { color: '#4cc9f0' },
  dotCheck: { color: '#4cc9f0', fontSize: 14, fontWeight: '900' },
  dotLine: { width: 36, height: 2, backgroundColor: '#2d2d5e', marginHorizontal: 4 },
  dotLineActive: { backgroundColor: '#4cc9f0' },
  stepName: { fontSize: 20, fontWeight: '800', color: '#e0e0ff', letterSpacing: 1, marginBottom: 12 },
  progressTrack: { height: 4, backgroundColor: '#16213e', borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: 4, backgroundColor: '#4cc9f0', borderRadius: 2 },

  // Page
  pageWrap: { flex: 1 },
  pageScroll: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },

  // Cards & Fields
  card: {
    backgroundColor: '#16213e', borderRadius: 16, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: '#2d2d5e',
  },
  fieldLabel: {
    fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase',
    color: '#8892b0', fontWeight: '700', marginBottom: 10,
  },
  input: {
    backgroundColor: '#0f0f23', borderRadius: 10, borderWidth: 1,
    borderColor: '#2d2d5e', color: '#e0e0ff', fontSize: 16,
    paddingHorizontal: 14, paddingVertical: 13,
  },
  inputError: { borderColor: '#f72585' },
  textarea: {
    backgroundColor: '#0f0f23', borderRadius: 10, borderWidth: 1,
    borderColor: '#2d2d5e', color: '#e0e0ff', fontSize: 15,
    paddingHorizontal: 14, paddingVertical: 12, minHeight: 84,
  },
  errTxt: { color: '#f72585', fontSize: 12, fontWeight: '600', marginTop: 6 },

  // Radio
  radioRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  radioChip: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 50,
    paddingRight: 14, borderWidth: 1.5, borderColor: '#2d2d5e', backgroundColor: '#0f0f23',
  },
  radioChipOn: { borderColor: '#4cc9f0', backgroundColor: 'rgba(76,201,240,0.1)' },
  radioTxt: { color: '#8892b0', fontSize: 14, fontWeight: '600' },
  radioTxtOn: { color: '#4cc9f0' },

  // Dropdown
  dropdown: {
    backgroundColor: '#0f0f23', borderRadius: 10, borderWidth: 1,
    borderColor: '#2d2d5e', paddingHorizontal: 14, paddingVertical: 10, height: 48,
  },
  dropContainer: {
    backgroundColor: '#16213e', borderColor: '#2d2d5e',
    borderRadius: 12, overflow: 'hidden',
  },
  dropItemTxt: { color: '#e0e0ff', fontSize: 14 },
  dropSelected: { color: '#e0e0ff', fontSize: 15 },
  dropPlaceholder: { color: '#4a4a6a', fontSize: 15 },
  deptBadge: {
    marginTop: 12, padding: 12, backgroundColor: 'rgba(76,201,240,0.08)',
    borderRadius: 10, borderWidth: 1, borderColor: 'rgba(76,201,240,0.25)',
    alignItems: 'center',
  },
  deptBadgeTxt: { fontSize: 28, fontWeight: '900', color: '#4cc9f0' },
  deptBadgeLabel: { fontSize: 12, color: '#8892b0', marginTop: 4 },

  // Review card
  reviewCard: {
    backgroundColor: '#1a1a2e', borderRadius: 16, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: '#4361ee',
  },
  reviewTitle: {
    fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
    color: '#4361ee', fontWeight: '700', marginBottom: 12,
  },

  // Agreement
  agreeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  agreeTexts: { flex: 1, marginRight: 12 },
  agreeSub: { color: '#4a4a6a', fontSize: 12, marginTop: 2 },

  // Navigation
  navRow: {
    flexDirection: 'row', gap: 12, paddingHorizontal: 16,
    paddingVertical: 14, borderTopWidth: 1, borderTopColor: '#16213e',
    backgroundColor: '#0f0f23',
  },
  backBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: 'center',
    backgroundColor: '#16213e', borderWidth: 1, borderColor: '#2d2d5e',
  },
  backTxt: { color: '#8892b0', fontWeight: '700', fontSize: 15 },
  nextBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: 'center',
    backgroundColor: '#4361ee',
  },
  submitBtn: { backgroundColor: '#4cc9f0' },
  nextTxt: { color: '#fff', fontWeight: '800', fontSize: 15, letterSpacing: 0.5 },

  // Summary row
  sRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingVertical: 5,
  },
  sKey: { color: '#8892b0', fontSize: 13, fontWeight: '600', width: 60 },
  sVal: { color: '#e0e0ff', fontSize: 13, flex: 1, textAlign: 'right' },

  // Success screen
  successScreen: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 28, backgroundColor: '#0f0f23',
  },
  checkCircle: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: 'rgba(76,201,240,0.15)', borderWidth: 3,
    borderColor: '#4cc9f0', alignItems: 'center', justifyContent: 'center',
    marginBottom: 24,
  },
  checkMark: { fontSize: 48, color: '#4cc9f0', fontWeight: '900' },
  successTitle: {
    fontSize: 32, fontWeight: '900', color: '#e0e0ff',
    letterSpacing: 2, marginBottom: 8,
  },
  successSub: { fontSize: 14, color: '#8892b0', marginBottom: 28, letterSpacing: 0.5 },
  summaryBox: {
    width: '100%', backgroundColor: '#16213e', borderRadius: 16,
    padding: 18, borderWidth: 1, borderColor: '#2d2d5e', marginBottom: 28,
  },
  resetBtn: {
    paddingVertical: 14, paddingHorizontal: 40, borderRadius: 50,
    backgroundColor: '#16213e', borderWidth: 1.5, borderColor: '#4361ee',
  },
  resetTxt: { color: '#4361ee', fontWeight: '700', fontSize: 14, letterSpacing: 1.5 },
});
