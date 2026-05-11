import React, { useCallback, useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";

import { RootStackParamList } from "../navigation/typesNavigation";
import { Gadget } from "../types/gadget";
import { deleteGadget, getGadgetById } from "../services/gadgetService";
import appStyles from "../styles/appStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export default function DetailScreen({ route, navigation }: Props) {
  const { id } = route.params;

  const [gadget, setGadget] = useState<Gadget | null>(null);

  const loadGadget = async () => {
    try {
      const data = await getGadgetById(id);
      setGadget(data);
    } catch (error) {
      console.error(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadGadget();
    }, [id])
  );

  const handleDelete = () => {
    Alert.alert(
      "Borrar Gadget",
      "¿Estás seguro de que quieres borrar este gadget?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Borrar",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteGadget(id);
              navigation.navigate("List");
            } catch (error) {
              console.error(error);
            }
          },
        },
      ]
    );
  };

  if (!gadget) {
    return (
      <View style={appStyles.container}>
        <Text style={appStyles.emptyText}>Gadget </Text>
      </View>
    );
  }

  return (
    <View style={appStyles.container}>
      <View style={appStyles.heroCard}>
        <Text style={appStyles.heroIcon}>📦</Text>
        <Text style={appStyles.heroTitle}>{gadget.name}</Text>

        <View style={appStyles.categoryPill}>
          <Text style={appStyles.categoryText}>{gadget.category}</Text>
        </View>
      </View>

      <View style={appStyles.row}>
        <View style={[appStyles.infoCard, appStyles.col]}>
          <Text style={appStyles.label}>MARCA</Text>
          <Text style={appStyles.value}>{gadget.brand}</Text>
        </View>

        <View style={[appStyles.infoCard, appStyles.col]}>
          <Text style={appStyles.label}>AÑO DE COMPRA</Text>
          <Text style={appStyles.value}>{gadget.purchaseYear}</Text>
        </View>
      </View>

      <View style={appStyles.infoCard}>
        <Text style={appStyles.label}>PRECIO</Text>
        <Text style={[appStyles.value, { color: "#00D084", fontSize: 28 }]}>
          ${gadget.price}
        </Text>
      </View>

      <TouchableOpacity
        style={appStyles.buttonPrimary}
        onPress={() => navigation.navigate("Form", { id })}
      >
        <Text style={appStyles.buttonText}>Editar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={appStyles.buttonDanger}
        onPress={handleDelete}
      >
        <Text style={appStyles.buttonText}>Borrar</Text>
      </TouchableOpacity>
    </View>
  );
}