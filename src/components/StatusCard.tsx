import { StyleSheet, Text, View } from 'react-native';
import { colors } from './theme';

type Props = {
  label: string;
  value: number;
  tone: 'primary' | 'success' | 'danger' | 'running';
};

const toneColor = {
  primary: colors.primary,
  success: colors.success,
  danger: colors.danger,
  running: colors.running
};

export function StatusCard({ label, value, tone }: Props) {
  return (
    <View style={styles.card}>
      <View style={[styles.marker, { backgroundColor: toneColor[tone] }]} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 118,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    justifyContent: 'space-between',
    shadowColor: '#172033',
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2
  },
  marker: {
    width: 32,
    height: 4,
    borderRadius: 2
  },
  value: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: '800'
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18
  }
});
