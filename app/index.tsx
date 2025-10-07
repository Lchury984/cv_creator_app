import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useCVContext } from "../context/CVContext";

export default function HomeScreen() {
    const router = useRouter();
    const { cvData } = useCVContext();

    const isPersonalInfoComplete =
        cvData.personalInfo.fullName && cvData.personalInfo.email;
    const hasExperience = cvData.experiences.length > 0;
    const hasEducation = cvData.education.length > 0;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>🎓 CV Creator</Text>
                <Text style={styles.subtitle}>¡Crea tu CV profesional en minutos!</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. Información Personal</Text>
                <Text style={[styles.status, isPersonalInfoComplete ? styles.statusOk : styles.statusPending]}>
                    {isPersonalInfoComplete ? "✅ Completado" : "⏳ Pendiente"}
                </Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push("/personal-info")}
                >
                    <Text style={styles.buttonText}>✏️ Editar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Experiencia</Text>
                <Text style={[styles.status, hasExperience ? styles.statusOk : styles.statusPending]}>
                    {hasExperience
                        ? `✅ ${cvData.experiences.length} agregada(s)`
                        : "⏳ Pendiente"}
                </Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push("/experience")}
                >
                    <Text style={styles.buttonText}>💼 Agregar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. Educación</Text>
                <Text style={[styles.status, hasEducation ? styles.statusOk : styles.statusPending]}>
                    {hasEducation
                        ? `✅ ${cvData.education.length} agregada(s)`
                        : "⏳ Pendiente"}
                </Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push("/education")}
                >
                    <Text style={styles.buttonText}>📚 Agregar</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.previewContainer}>
                <TouchableOpacity
                    style={styles.previewButton}
                    onPress={() => router.push("/preview")}
                >
                    <Text style={styles.previewButtonText}>👀 Ver Vista Previa del CV</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f0f4f8",
    },
    header: {
        alignItems: "center",
        marginBottom: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#1d2c2d",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: "#3498db",
        fontWeight: "500",
    },
    section: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 16,
        marginBottom: 18,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#2c3e50",
        marginBottom: 8,
    },
    status: {
        fontSize: 15,
        marginBottom: 12,
        fontWeight: "500",
    },
    statusOk: {
        color: "#27ae60",
    },
    statusPending: {
        color: "#e67e22",
    },
    button: {
        backgroundColor: "#3498db",
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 4,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    previewContainer: {
        marginTop: 30,
        alignItems: "center",
    },
    previewButton: {
        backgroundColor: "#2ecc71",
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 2,
    },
    previewButtonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
});