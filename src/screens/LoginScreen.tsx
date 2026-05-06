import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../components/theme';

type Props = {
  onLogin: () => void;
};

export function LoginScreen({ onLogin }: Props) {
  return (
    <View style={styles.screen}>
      <View style={styles.brandBlock}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>BT</Text>
        </View>
        <Text style={styles.title}>BotTracker</Text>
        <Text style={styles.subtitle}>Monitoreo movil para procesos automatizados.</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Correo</Text>
        <TextInput
          style={styles.input}
          placeholder="desarrollador@empresa.cl"
          placeholderTextColor="#98A2B3"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={styles.label}>Contrasena</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          placeholderTextColor="#98A2B3"
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={onLogin}>
          <Text style={styles.buttonText}>Ingresar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 58,
    backgroundColor: colors.background
  },
  brandBlock: {
    marginBottom: 42
  },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 8,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900'
  },
  title: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: '900'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
    marginTop: 8
  },
  form: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 18
  },
  label: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8
  },
  input: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 14,
    color: colors.ink,
    marginBottom: 16,
    backgroundColor: '#FAFCFF'
  },
  button: {
    height: 50,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900'
  }
});
