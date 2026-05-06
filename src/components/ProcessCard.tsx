import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Process } from '../data/mockData';
import { colors, statusColors, statusLabels } from './theme';

type Props = {
  process: Process;
  onPress: (process: Process) => void;
};

export function ProcessCard({ process, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={() => onPress(process)}>
      <View style={styles.row}>
        <View style={[styles.dot, { backgroundColor: statusColors[process.status] }]} />
        <View style={styles.content}>
          <Text style={styles.name}>{process.name}</Text>
          <Text style={styles.meta}>Ultima ejecucion: {process.lastRun}</Text>
        </View>
      </View>
      <Text style={[styles.badge, { color: statusColors[process.status] }]}>
        {statusLabels[process.status]}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12
  },
  content: {
    flex: 1,
    paddingRight: 10
  },
  name: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700'
  },
  meta: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4
  },
  badge: {
    fontSize: 12,
    fontWeight: '800'
  }
});
