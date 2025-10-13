// app/preview.tsx


import React from "react";
import { View, StyleSheet, Alert } from "react-native";
import { useCVContext } from "../context/CVContext";
import { CVPreview } from "@/components/CVPreview";
import { NavigationButton } from "../components/NavigationButton";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export default function PreviewScreen() {
  const { cvData } = useCVContext();

  // ✅ Función para generar el HTML dinámico del CV
  const generateHTML = () => {
    return `
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
            h1 { color: #001f3f; }
            h2 { color: #003366; margin-top: 20px; }
            hr { margin: 20px 0; border: none; border-top: 1px solid #ccc; }
            .section { margin-bottom: 20px; }
            .item { margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <h1>${cvData.personalInfo?.fullName || "Nombre del candidato"}</h1>
          <p><strong>Email:</strong> ${cvData.personalInfo?.email || ""}</p>
          <p><strong>Teléfono:</strong> ${cvData.personalInfo?.phone || ""}</p>
          <p><strong>Ubicación:</strong> ${cvData.personalInfo?.location || ""}</p>
          <hr />

          <div class="section">
            <h2>Resumen</h2>
            <p>${cvData.personalInfo?.summary || "Sin resumen disponible."}</p>
          </div>

          <div class="section">
            <h2>Experiencia</h2>
            ${
              cvData.experiences?.length
                ? cvData.experiences
                    .map(
                      (exp) => `
                      <div class="item">
                        <strong>${exp.position}</strong> - ${exp.company} (${exp.startDate} - ${exp.endDate || "Actual"})
                        <p>${exp.description}</p>
                      </div>
                    `
                    )
                    .join("")
                : "<p>No hay experiencia registrada.</p>"
            }
          </div>

          <div class="section">
            <h2>Educación</h2>
            ${
              cvData.education?.length
                ? cvData.education
                    .map(
                      (edu) => `
                      <div class="item">
                        <strong>${edu.degree}</strong> - ${edu.institution} (${edu.graduationYear})
                      </div>
                    `
                    )
                    .join("")
                : "<p>No hay educación registrada.</p>"
            }
          </div>

          <div class="section">
            <h2>Habilidades</h2>
            ${
              cvData.skills?.length
                ? cvData.skills
                    .map(
                      (skill) => `
                        <div class="item">
                          <strong>${skill.name}</strong> - ${skill.level}
                        </div>
                      `
                    )
                    .join("")
                : "<p>No hay habilidades registradas.</p>"
            }
          </div>
        </body>
      </html>
    `;
  };

  const handleExportPDF = async () => {
    try {
      const html = generateHTML();
      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri);
    } catch (error) {
      Alert.alert("Error", "No se pudo generar o compartir el PDF.");
      console.error(error);
    }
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
