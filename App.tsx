import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { ProcessListScreen } from './src/screens/ProcessListScreen';
import { ProcessDetailScreen } from './src/screens/ProcessDetailScreen';
import { AlertsScreen } from './src/screens/AlertsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { Process } from './src/data/mockData';
import { useState } from 'react';

type Route = 'login' | 'dashboard' | 'processes' | 'detail' | 'alerts' | 'profile';

export default function App() {
  const [route, setRoute] = useState<Route>('login');
  const [selectedProcess, setSelectedProcess] = useState<Process | null>(null);

  const openDetail = (process: Process) => {
    setSelectedProcess(process);
    setRoute('detail');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F4F7FB' }}>
        <StatusBar style="dark" />
        {route === 'login' && <LoginScreen onLogin={() => setRoute('dashboard')} />}
        {route === 'dashboard' && (
          <DashboardScreen
            onOpenProcesses={() => setRoute('processes')}
            onOpenAlerts={() => setRoute('alerts')}
            onOpenProfile={() => setRoute('profile')}
          />
        )}
        {route === 'processes' && (
          <ProcessListScreen
            onBack={() => setRoute('dashboard')}
            onOpenDetail={openDetail}
            onOpenAlerts={() => setRoute('alerts')}
          />
        )}
        {route === 'detail' && selectedProcess && (
          <ProcessDetailScreen
            process={selectedProcess}
            onBack={() => setRoute('processes')}
            onOpenAlerts={() => setRoute('alerts')}
          />
        )}
        {route === 'alerts' && (
          <AlertsScreen
            onBack={() => setRoute(selectedProcess ? 'detail' : 'dashboard')}
            onOpenProfile={() => setRoute('profile')}
          />
        )}
        {route === 'profile' && (
          <ProfileScreen
            onBack={() => setRoute('dashboard')}
            onLogout={() => {
              setSelectedProcess(null);
              setRoute('login');
            }}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
