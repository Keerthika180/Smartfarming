import { Stack } from "expo-router";
import { LanguageProvider } from "../src/context/LanguageContext";
import { EquipmentProvider } from "../src/context/EquipmentContext";
export default function RootLayout() {
  return (
    <LanguageProvider>
      <EquipmentProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </EquipmentProvider>
    </LanguageProvider>
  );
}
