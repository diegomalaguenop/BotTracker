import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, statusColors, statusLabels } from '../components/theme';
import { Process } from '../data/mockData';

type Props = {
  process: Process;
  onBack: () => void;
  onOpenAlerts: () => void;
};

export function ProcessDetailScreen({ process, onBack, onOpenAlerts }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>Volver a procesos</Text>
      </TouchableOpacity>

      <View style={styles.detailCard}>
        <Text style={styles.kicker}>Detalle de proceso</Text>
        <Text style={styles.title}>{process.name}</Text>
        <View style={[styles.statusPill, { borderColor: statusColors[process.status] }]}>
          <Text style={[styles.statusText, { color: statusColors[process.status] }]}>
            {statusLabels[process.status]}
          </Text>
        </View>

        <InfoRow label="Ultima ejecucion" value={process.lastRun} />
        <InfoRow label="Duracion" value={process.duration} />
        <InfoRow label="Responsable" value={process.owner} />

        <View style={styles.messageBox}>
          <Text style={styles.messageLabel}>Mensaje</Text>
          <Text style={styles.message}>{process.message}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.action} onPress={onOpenAlerts}>
        <Text style={styles.actionText}>Revisar alertas</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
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
  back: {
    color: colors.primary,
    fontWeight: '900',
    marginBottom: 18
  },
  detailCard: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 18
  },
  kicker: {
    color: colors.primary,
    fontWeight: '900',
    marginBottom: 8
  },
  title: {
    color: colors.ink,
    fontSize: 27,
    fontWeight: '900',
    lineHeight: 33
  },
  statusPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 16,
    marginBottom: 12
  },
  statusText: {
    fontWeight: '900'
  },
  infoRow: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingVertical: 14
  },
  infoLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 4
  },
  infoValue: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '700'
  },
  messageBox: {
    backgroundColor: '#FFF8EC',
    borderRadius: 8,
    padding: 14,
    marginTop: 4
  },
  messageLabel: {
    color: colors.warning,
    fontWeight: '900',
    marginBottom: 6
  },
  message: {
    color: colors.ink,
    lineHeight: 21
  },
  action: {
    height: 52,
    borderRadius: 8,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: '900'
  }
});
