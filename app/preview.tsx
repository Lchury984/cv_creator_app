// app/preview.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { useCVContext } from "../context/CVContext";
import { CVPreview } from "@/components/CVPreview";
import { NavigationButton } from "../components/NavigationButton"; // Asegúrate de importar
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export default function PreviewScreen() {
  const { cvData } = useCVContext();

  const handleExportPDF = async () => {
    const html = "<html><body><h1>Mi CV</h1><p>...aquí tu contenido...</p></body></html>"; 
    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  return (
    <View style={styles.container}>
      <CVPreview cvData={cvData} />

      {/* Botón para exportar a PDF */}
      <NavigationButton
        title="Exportar a PDF"
        onPress={handleExportPDF}
        style={{ margin: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
