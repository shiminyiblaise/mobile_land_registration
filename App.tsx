import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context"

// Screens
import HomeScreen from "./screens/HomeScreen"
import LoginScreen from "./screens/LoginScreen"
import AdminDashboard from "./screens/AdminDashboard"
import OfficerDashboard from "./screens/OfficerDashboard"
import OwnerDashboard from "./screens/OwnerDashboard"
import RegisterLand from "./screens/RegisterLand"
import VerifyOwnership from "./screens/VerifyOwnership"
import TransferOwnership from "./screens/TransferOwnership"
import ViewLandRecords from "./screens/ViewLandRecords"
import TransactionHistory from "./screens/TransactionHistory"
import PropertyDetails from "./screens/PropertyDetails"
import PaymentScreen from "./screens/PaymentScreen"
import AdsDashboard from "./screens/AdsDashboard"

const Stack = createNativeStackNavigator();

function RootStack() {
return (
<Stack.Navigator screenOptions={{
headerShown: false
}}>
<Stack.Screen name="Home" component={HomeScreen} />
<Stack.Screen name="Login" component={LoginScreen} />
<Stack.Screen name="AdminDashboard" component={AdminDashboard} />
<Stack.Screen name="OfficerDashboard" component={OfficerDashboard} />
<Stack.Screen name="OwnerDashboard" component={OwnerDashboard} />
<Stack.Screen name="RegisterLand" component={RegisterLand} />
<Stack.Screen name="VerifyOwnership" component={VerifyOwnership} />
<Stack.Screen name="TransferOwnership" component={TransferOwnership} />
<Stack.Screen name="ViewLandRecords" component={ViewLandRecords} />
<Stack.Screen name="TransactionHistory" component={TransactionHistory} />
<Stack.Screen name="PropertyDetails" component={PropertyDetails} />
<Stack.Screen name="Payment" component={PaymentScreen} />
<Stack.Screen name="AdsDashboard" component={AdsDashboard} />
</Stack.Navigator>
);
}

export default function App() {
return (
<SafeAreaProvider style={styles.container}>
<NavigationContainer>
<RootStack />
</NavigationContainer>
</SafeAreaProvider>
);
}

const styles = StyleSheet.create({
container: {
flex: 1
}
});
