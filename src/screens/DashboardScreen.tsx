import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusCard } from '../components/StatusCard';
import { colors } from '../components/theme';
import { summary } from '../data/mockData';

type Props = {
  onOpenProcesses: () => void;
  onOpenAlerts: () => void;
  onOpenProfile: () => void;
};

export function DashboardScreen({ onOpenProcesses, onOpenAlerts, onOpenProfile }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>Panel principal</Text>
          <Text style={styles.title}>Estado de bots</Text>
        </View>
        <TouchableOpacity style={styles.profileButton} onPress={onOpenProfile}>
          <Text style={styles.profileText}>Perfil</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        <StatusCard label="Bots activos" value={summary.activeBots} tone="primary" />
        <StatusCard label="Ejecuciones correctas" value={summary.successfulRuns} tone="success" />
        <StatusCard label="Errores recientes" value={summary.recentErrors} tone="danger" />
        <StatusCard label="Procesos en ejecucion" value={summary.runningProcesses} tone="running" />
      </View>

      <TouchableOpacity style={styles.primaryAction} onPress={onOpenProcesses}>
        <Text style={styles.primaryActionText}>Ver lista de procesos</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondaryAction} onPress={onOpenAlerts}>
        <Text style={styles.secondaryActionText}>Consultar alertas recientes</Text>
      </TouchableOpacity>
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
    marginBottom: 22
  },
  kicker: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 5
  },
  title: {
    color: colors.ink,
    fontSize: 30,
    fontWeight: '900'
  },
  profileButton: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.surface
  },
  profileText: {
    color: colors.primaryDark,
    fontWeight: '800'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 22
  },
  primaryAction: {
    height: 52,
    borderRadius: 8,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12
  },
  primaryActionText: {
    color: '#FFFFFF',
    fontWeight: '900'
  },
  secondaryAction: {
    height: 52,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface
  },
  secondaryActionText: {
    color: colors.primary,
    fontWeight: '900'
  }
});
