import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../navigation/typesNavigation";
import { createGadget, getGadgetById, updateGadget } from "../services/gadgetService";
import appStyles from "../styles/appStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Form">;

export default function FormScreen({ route, navigation }: Props) {
  const gadgetId = route.params?.id;

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [purchaseYear, setPurchaseYear] = useState("");

  const isEditMode = !!gadgetId;

  useEffect(() => {
    if (isEditMode) {
      loadGadget();
    }
  }, []);

  const loadGadget = async () => {
    try {
      const gadget = await getGadgetById(gadgetId!);

      if (gadget) {
        setName(gadget.name);
        setBrand(gadget.brand);
        setCategory(gadget.category);
        setPrice(String(gadget.price));
        setPurchaseYear(String(gadget.purchaseYear));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const validateForm = (): boolean => {
    if (!name.trim()) {
      Alert.alert("Error de Validación", "Nombre requerido");
      return false;
    }

    if (!brand.trim()) {
      Alert.alert("Error de Validación", "Marca requerida");
      return false;
    }

    if (!category.trim()) {
      Alert.alert("Error de Validación", "Categoría requerida");
      return false;
    }

    const priceValue = Number(price);

    if (isNaN(priceValue) || priceValue <= 0) {
      Alert.alert("Error de Validación", "El precio debe ser un número positivo");
      return false;
    }

    const yearValue = Number(purchaseYear);

    if (isNaN(yearValue) || yearValue < 2000 || yearValue > 2026) {
      Alert.alert(
        "Error de Validación",
        "El año de compra debe estar entre 2000 y 2026"
      );
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    const gadgetData = {
      name: name.trim(),
      brand: brand.trim(),
      category: category.trim(),
      price: Number(price),
      purchaseYear: Number(purchaseYear),
    };

    try {
      if (isEditMode) {
        await updateGadget(gadgetId!, gadgetData);
      } else {
        await createGadget(gadgetData);
      }

      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert("Error de Validación", "No se pudo guardar el gadget");
    }
  };

  return (
    <ScrollView
      style={appStyles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={appStyles.heroCard}>
        <Text style={appStyles.heroIcon}>
          {isEditMode ? "✏️" : "➕"}
        </Text>

        <Text style={appStyles.heroTitle}>
          {isEditMode ? "Edit Gadget" : "Crear Gadget"}
        </Text>

        <View style={appStyles.categoryPill}>
          <Text style={appStyles.categoryText}>
            {isEditMode ? "EDITAR MODO" : "CREAR MODO"}
          </Text>
        </View>
      </View>

      <Text style={appStyles.label}>NOMBRE</Text>
      <TextInput
        style={appStyles.input}
        placeholder="MacBook Pro 14"
        placeholderTextColor="#95A2B8"
        value={name}
        onChangeText={setName}
      />

      <Text style={appStyles.label}>MARCA</Text>
      <TextInput
        style={appStyles.input}
        placeholder="Apple"
        placeholderTextColor="#95A2B8"
        value={brand}
        onChangeText={setBrand}
      />

      <Text style={appStyles.label}>CATEGORÍA</Text>
      <TextInput
        style={appStyles.input}
        placeholder="Laptop / Phone / Tablet"
        placeholderTextColor="#95A2B8"
        value={category}
        onChangeText={setCategory}
      />

      <View style={appStyles.row}>
        <View style={appStyles.col}>
          <Text style={appStyles.label}>PRECIO</Text>
          <TextInput
            style={appStyles.input}
            placeholder="1999.99"
            placeholderTextColor="#95A2B8"
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />
        </View>

        <View style={appStyles.col}>
          <Text style={appStyles.label}>AÑO DE COMPRA</Text>
          <TextInput
            style={appStyles.input}
            placeholder="2024"
            placeholderTextColor="#95A2B8"
            keyboardType="numeric"
            value={purchaseYear}
            onChangeText={setPurchaseYear}
          />
        </View>
      </View>

      <Text style={appStyles.helperText}>
        Rango permitido: 2000 - 2026
      </Text>

      <TouchableOpacity
        style={isEditMode ? appStyles.buttonSuccess : appStyles.buttonPrimary}
        onPress={handleSave}
      >
        <Text style={appStyles.buttonText}>
          {isEditMode ? "Actualizar Gadget" : "Guardar Gadget"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={appStyles.buttonSecondary}
        onPress={() => navigation.goBack()}
      >
        <Text style={appStyles.buttonText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}