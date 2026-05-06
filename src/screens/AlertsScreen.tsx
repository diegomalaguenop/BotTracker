import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../components/theme';
import { AlertType, alerts } from '../data/mockData';

type Props = {
  onBack: () => void;
  onOpenProfile: () => void;
};

const alertColors: Record<AlertType, string> = {
  critico: colors.danger,
  advertencia: colors.warning,
  correcto: colors.success
};

export function AlertsScreen({ onBack, onOpenProfile }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>Volver</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onOpenProfile}>
          <Text style={styles.profile}>Perfil</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Alertas recientes</Text>
      <Text style={styles.subtitle}>Eventos simulados para representar errores y avisos del sistema.</Text>

      <View style={styles.list}>
        {alerts.map((alert) => (
          <View key={alert.id} style={styles.alertCard}>
            <View style={[styles.line, { backgroundColor: alertColors[alert.type] }]} />
            <View style={styles.alertContent}>
              <View style={styles.alertHeader}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                <Text style={styles.time}>{alert.time}</Text>
              </View>
              <Text style={styles.description}>{alert.description}</Text>
            </View>
          </View>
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
    justifyContent: 'space-between',
    marginBottom: 18
  },
  back: {
    color: colors.primary,
    fontWeight: '900'
  },
  profile: {
    color: colors.primaryDark,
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
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 12,
    overflow: 'hidden'
  },
  line: {
    width: 6
  },
  alertContent: {
    flex: 1,
    padding: 15
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10
  },
  alertTitle: {
    flex: 1,
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800'
  },
  time: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800'
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6
  }
});
