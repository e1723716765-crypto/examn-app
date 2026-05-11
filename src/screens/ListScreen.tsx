import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { Gadget } from "../types/gadget";
import { getAllGadgets } from "../services/gadgetService";
import appStyles, { colors } from "../styles/appStyles";

export default function ListScreen({ navigation }: any) {
  const [gadgets, setGadgets] = useState<Gadget[]>([]);
  const [loading, setLoading] = useState(true);

  const loadGadgets = async () => {
    try {
      setLoading(true);
      const data = await getAllGadgets();
      setGadgets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadGadgets();
    }, [])
  );

  const renderItem = ({ item }: { item: Gadget }) => (
    <TouchableOpacity
      style={appStyles.card}
      onPress={() => navigation.navigate("Detail", { id: item.id })}
    >
      <View style={appStyles.cardRow}>
        <View style={appStyles.leftRow}>
          <View style={appStyles.iconBox}>
            <Text style={appStyles.iconText}>📦</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={appStyles.gadgetName}>{item.name}</Text>
            <Text style={appStyles.brand}>{item.brand}</Text>

            <View style={appStyles.categoryPill}>
              <Text style={appStyles.categoryText}>{item.category}</Text>
            </View>
          </View>
        </View>

        <View>
          <Text style={appStyles.price}>${item.price}</Text>
          <Text style={appStyles.year}>{item.purchaseYear}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={appStyles.container}>
      <View style={appStyles.headerRow}>
        <View>
          <Text style={appStyles.title}>Mis Gadgets</Text>
          <Text style={appStyles.subtitle}>Dashboard de Inventario</Text>
        </View>

        <View style={appStyles.badge}>
          <Text style={appStyles.badgeText}>{gadgets.length} items</Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : gadgets.length === 0 ? (
        <Text style={appStyles.emptyText}>No registros encontrados</Text>
      ) : (
        <FlatList
          data={gadgets}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity
        style={appStyles.fab}
        onPress={() => navigation.navigate("Form")}
      >
        <Text style={appStyles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}