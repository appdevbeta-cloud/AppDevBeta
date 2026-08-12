import { View, StyleSheet } from 'react-native';

export const ONBOARDING_TOTAL_STEPS = 9;

interface Props {
  step: number;
  total?: number;
}

export function OnboardingProgressBar({ step, total = ONBOARDING_TOTAL_STEPS }: Props) {
  return (
    <View style={styles.wrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={[styles.segment, i < step ? styles.active : styles.inactive]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 4, paddingHorizontal: 28, marginBottom: 24 },
  segment: { flex: 1, height: 3, borderRadius: 2 },
  active: { backgroundColor: '#F7931E' },
  inactive: { backgroundColor: '#e0e0e0' },
});
