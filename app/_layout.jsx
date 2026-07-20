import 'react-native-get-random-values';
import { Stack } from 'expo-router';
import { SurveyProvider } from '../context/SurveyContext';
export default function RootLayout() {
  return (
    <SurveyProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(drawer)" />
        <Stack.Screen name="survey-preview" options={{ title: 'Preview Survey' }} />
      </Stack>
    </SurveyProvider>
  );
}
