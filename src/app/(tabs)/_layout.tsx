import { Tabs } from 'expo-router';
// import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="goal"
        options={{
          title: 'Metas',
          tabBarIcon: ({ color }) => <MaterialIcons name="savings"  size={26} color="#305CDE" />,
        }}
      />
      <Tabs.Screen 
        name="saving" 
        options={{ 
          title: 'Pagos',
          tabBarIcon: ({ color }) => <FontAwesome6 name="money-bill-transfer" size={24} color="#305CDE" />,
        }} 
      />
      {/* <Tabs.Screen name="profile" options={{ title: 'Profile' }} /> */}
    </Tabs>
  );
}