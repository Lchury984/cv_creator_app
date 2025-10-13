import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { useForm, Controller } from "react-hook-form";

const levels = ["Básico", "Intermedio", "Avanzado", "Experto"];

export default function SkillsScreen() {
    const router = useRouter();
    const { cvData, updateSkills } = useCVContext();
    const [skills, setSkills] = useState(cvData.skills || []);

    const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
        defaultValues: {
            name: "",
            level: levels[0],
        }
    });

    //evitar duplicados
    
    const onAdd = (data: { name: string; level: string }) => {
        if (skills.some(s => s.name.toLowerCase() === data.name.toLowerCase())) {
            Alert.alert("Error", "Esa habilidad ya está agregada");
            return;
        }
        setSkills([...skills, { name: data.name, level: data.level }]);
        setValue("name", "");
        setValue("level", levels[0]);
    };

    const handleSave = () => {
        updateSkills(skills);
        Alert.alert("Éxito", "Habilidades guardadas", [{ text: "OK", onPress: () => router.back() }]);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Agregar Habilidades Técnicas</Text>
            <View style={styles.card}>
                <Controller
                    control={control}
                    name="name"
                    rules={{ required: "Debes ingresar una habilidad" }}
                    render={({ field: { onChange, value } }) => (
                        <TextInput
                            style={styles.input}
                            value={value}
                            onChangeText={onChange}
                            placeholder="Ej: React Native"
                        />
                    )}
                />
                {errors.name && <Text style={{ color: "red", marginBottom: 8 }}>{errors.name.message}</Text>}
                <Text style={styles.label}>Nivel</Text>
                <Controller
                    control={control}
                    name="level"
                    render={({ field: { onChange, value } }) => (
                        <>
                            {levels.map((lvl) => (
                                <TouchableOpacity
                                    key={lvl}
                                    style={[
                                        styles.levelButton,
                                        value === lvl && styles.levelButtonSelected,
                                    ]}
                                    onPress={() => onChange(lvl)}
                                >
                                    <Text style={value === lvl ? styles.levelTextSelected : styles.levelText}>{lvl}</Text>
                                </TouchableOpacity>
                            ))}
                        </>
                    )}
                />
                <NavigationButton title="Agregar Habilidad" onPress={handleSubmit(onAdd)} />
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