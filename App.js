import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 bg-blue-500 items-center justify-center">
      <Text className="text-white text-2xl font-bold mb-4">
        Welcome to React Native!
      </Text>
      <Text className="text-white text-lg">
        NativeWind is working!
      </Text>
      <View className="mt-6 bg-white p-4 rounded-lg">
        <Text className="text-blue-500 text-center">
          Styled with TailwindCSS
        </Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
