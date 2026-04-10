import { Tabs } from 'expo-router';
// import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#305CDE',   // color cuando está activo
            tabBarInactiveTintColor: 'gray',   // color cuando NO está activo
        }}>
            <Tabs.Screen
                name="goal"
                options={{
                    title: 'Metas',
                    tabBarIcon: ({ color }) => <MaterialIcons name="savings" size={26} color={color} />,
                }}
            />
            <Tabs.Screen
                name="pending"
                options={{
                    title: 'Pagos',
                    tabBarIcon: ({ color }) => <FontAwesome6 name="money-bill-transfer" size={24} color={color} />,
                }}
            />
            {/* <Tabs.Screen name="profile" options={{ title: 'Profile' }} /> */}
        </Tabs>
    );
}