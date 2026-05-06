import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { colors } from '../components/theme';

type Props = {
  onBack: () => void;
  onLogout: () => void;
};

export function ProfileScreen({ onBack, onLogout }: Props) {
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>Volver al dashboard</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Perfil y configuracion</Text>
      <View style={styles.card}>
        <Info label="Usuario" value="desarrollador@empresa.cl" />
        <Info label="Rol" value="Desarrollador" />

        <View style={styles.settingRow}>
          <View style={styles.settingCopy}>
            <Text style={styles.settingTitle}>Activar notificaciones</Text>
            <Text style={styles.settingText}>Recibir alertas cuando un bot falle.</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#CBD5E1', true: '#9DD4C2' }}
            thumbColor={notifications ? colors.success : '#F8FAFC'}
          />
        </View>

        <View style={styles.frequencyBox}>
          <Text style={styles.frequencyLabel}>Frecuencia de alertas</Text>
          <Text style={styles.frequencyValue}>Inmediata</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logout} onPress={onLogout}>
        <Text style={styles.logoutText}>Cerrar sesion</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Info({ label, value }: { label: string; value: string }) {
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
  title: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 18
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 18
  },
  infoRow: {
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.line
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
    fontWeight: '800'
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.line
  },
  settingCopy: {
    flex: 1,
    paddingRight: 16
  },
  settingTitle: {
    color: colors.ink,
    fontWeight: '900',
    marginBottom: 4
  },
  settingText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19
  },
  frequencyBox: {
    backgroundColor: '#EFF7FA',
    borderRadius: 8,
    padding: 14
  },
  frequencyLabel: {
    color: colors.primary,
    fontWeight: '900',
    marginBottom: 4
  },
  frequencyValue: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800'
  },
  logout: {
    height: 52,
    borderRadius: 8,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '900'
  }
});
