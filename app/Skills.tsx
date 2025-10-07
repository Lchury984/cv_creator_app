import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";

const levels = ["Básico", "Intermedio", "Avanzado", "Experto"];

export default function SkillsScreen() {
    const router = useRouter();
    const { cvData, updateSkills } = useCVContext(); // Debes agregar skills al contexto
    const [skill, setSkill] = useState("");
    const [level, setLevel] = useState(levels[0]);
    const [skills, setSkills] = useState(cvData.skills || []);

    const handleAdd = () => {
        if (!skill) {
            Alert.alert("Error", "Debes ingresar una habilidad");
            return;
        }
        setSkills([...skills, { name: skill, level }]);
        setSkill("");
        setLevel(levels[0]);
    };

    const handleSave = () => {
        updateSkills(skills);
        Alert.alert("Éxito", "Habilidades guardadas", [{ text: "OK", onPress: () => router.back() }]);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Agregar Habilidades Técnicas</Text>
            <View style={styles.card}>
                <Text style={styles.label}>Habilidad</Text>
                <TextInput
                    style={styles.input}
                    value={skill}
                    onChangeText={setSkill}
                    placeholder="Ej: React Native"
                />
                <Text style={styles.label}>Nivel</Text>
                {levels.map((lvl) => (
                    <TouchableOpacity
                        key={lvl}
                        style={[
                            styles.levelButton,
                            level === lvl && styles.levelButtonSelected,
                        ]}
                        onPress={() => setLevel(lvl)}
                    >
                        <Text style={level === lvl ? styles.levelTextSelected : styles.levelText}>{lvl}</Text>
                    </TouchableOpacity>
                ))}
                <NavigationButton title="Agregar Habilidad" onPress={handleAdd} />
            </View>
            <Text style={styles.subtitle}>Habilidades Agregadas</Text>
            {skills.map((s, idx) => (
                <View key={idx} style={styles.skillItem}>
                    <Text style={styles.skillText}>{s.name} - {s.level}</Text>
                </View>
            ))}
            <NavigationButton title="Guardar" onPress={handleSave} style={{ marginTop: 20 }} />
            <NavigationButton title="Cancelar" onPress={() => router.back()} variant="secondary" />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#eaf6fb", padding: 20 },
    title: { fontSize: 22, fontWeight: "bold", marginBottom: 16, color: "#2c3e50" },
    subtitle: { fontSize: 18, fontWeight: "600", marginTop: 24, marginBottom: 12, color: "#2c3e50" },
    card: { backgroundColor: "#fff", borderRadius: 16, padding: 20, marginBottom: 16 },
    label: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
    input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: "#fff", marginBottom: 12 },
    levelButton: { padding: 10, borderRadius: 8, backgroundColor: "#eee", marginBottom: 8 },
    levelButtonSelected: { backgroundColor: "#3498db" },
    levelText: { color: "#2c3e50", fontWeight: "500" },
    levelTextSelected: { color: "#fff", fontWeight: "700" },
    skillItem: { backgroundColor: "#fff", borderRadius: 8, padding: 12, marginBottom: 8 },
    skillText: { fontSize: 16, color: "#2c3e50" },
});