// app/personal-info.tsx

import React from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { useForm, Controller } from "react-hook-form";

export default function PersonalInfoScreen() {
    const router = useRouter();
    const { cvData, updatePersonalInfo } = useCVContext();

    const { control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: cvData.personalInfo,
    });

    const onSubmit = (data: {
        fullName: string;
        email: string;
        phone: string;
        location: string;
        summary: string;
    }) => {
        updatePersonalInfo(data);
        Alert.alert(
            "Confirmación",
            "¿Desea guardar la información?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Guardar",
                    onPress: () => {
                        Alert.alert("Éxito", "Información guardada correctamente", [
                            { text: "OK", onPress: () => router.back() },
                        ]);
                    },
                },
            ]
        );
    };



    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Controller
                    control={control}
                    name="fullName"
                    rules={{ required: "El nombre es obligatorio" }}
                    render={({ field: { onChange, value } }) => (
                        <InputField
                            label="Nombre Completo *"
                            placeholder="Juan Pérez"
                            value={value}
                            onChangeText={onChange}
                            error={errors.fullName?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="email"
                    rules={{
                        required: "El email es obligatorio",
                        pattern: {
                            value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                            message: "Email inválido"
                        }
                    }}
                    render={({ field: { onChange, value } }) => (
                        <InputField
                            label="Email *"
                            placeholder="juan@email.com"
                            value={value}
                            onChangeText={onChange}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            error={errors.email?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="phone"
                    rules={{
                        pattern: {
                            value: /^\d{10}$/,
                            message: "El teléfono debe tener 10 dígitos numéricos"
                        }
                    }}
                    render={({ field: { onChange, value } }) => (
                        <InputField
                            label="Teléfono"
                            placeholder="0999999999"
                            value={value}
                            onChangeText={onChange}
                            keyboardType="phone-pad"
                            error={errors.phone?.message}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="location"
                    render={({ field: { onChange, value } }) => (
                        <InputField
                            label="Ubicación"
                            placeholder="Quito, Ecuador"
                            value={value}
                            onChangeText={onChange}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="summary"
                    render={({ field: { onChange, value } }) => (
                        <InputField
                            label="Resumen Profesional"
                            placeholder="Describe brevemente tu perfil profesional..."
                            value={value}
                            onChangeText={onChange}
                            multiline
                            numberOfLines={4}
                            style={{ height: 100, textAlignVertical: "top" }}
                        />
                    )}
                />
                <NavigationButton
                    title="Guardar Información"
                    onPress={handleSubmit(onSubmit)}
                    style={styles.saveButton}
                />
                <NavigationButton
                    title="Cancelar"
                    onPress={() => router.back()}
                    variant="secondary"
                    style={styles.cancelButton}
                />
            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#eaf6fb",
    },
    header: {
        alignItems: "center",
        marginBottom: 18,
        marginTop: 10,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#2c3e50",
    },
    subtitle: {
        fontSize: 15,
        color: "#3498db",
        marginTop: 4,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    saveButton: {
        marginTop: 16,
        marginBottom: 8,
        backgroundColor: "#3498db",
    },
    cancelButton: {
        marginBottom: 8,
    },
});