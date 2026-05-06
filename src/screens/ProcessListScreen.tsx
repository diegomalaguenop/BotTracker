import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProcessCard } from '../components/ProcessCard';
import { colors } from '../components/theme';
import { Process, processes } from '../data/mockData';

type Props = {
  onBack: () => void;
  onOpenDetail: (process: Process) => void;
  onOpenAlerts: () => void;
};

export function ProcessListScreen({ onBack, onOpenDetail, onOpenAlerts }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>Volver</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onOpenAlerts}>
          <Text style={styles.alerts}>Alertas</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Procesos registrados</Text>
      <Text style={styles.subtitle}>Bots y automatizaciones monitoreadas en esta version MVP.</Text>

      <View style={styles.list}>
        {processes.map((process) => (
          <ProcessCard key={process.id} process={process} onPress={onOpenDetail} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    padding: 20,
    paddingBottom: 34
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  back: {
    color: colors.primary,
    fontWeight: '900'
  },
  alerts: {
    color: colors.danger,
    fontWeight: '900'
  },
  title: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '900'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8
  },
  list: {
    marginTop: 22
  }
});
