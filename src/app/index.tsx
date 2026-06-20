import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ServicesScreen from "./services"; 
import IdentifyScreen from "./identity"; // 1. Импортируем новый экран

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState("home");

  if (currentScreen === "loading") {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#E50012" />
        <Text style={{ marginTop: 15, color: "#666", fontSize: 16 }}>Загрузка Госуслуг...</Text>
      </View>
    );
  }

  // 2. Обработка экрана удостоверения личности (при клике "назад" вернет на gosuslugi)
  if (currentScreen === "identify") {
    return (
      <IdentifyScreen onBack={() => setCurrentScreen("gosuslugi")} />
    );
  }

  // 3. Передаем в ServicesScreen обработчик открытия удостоверения
  if (currentScreen === "gosuslugi") {
    return (
      <ServicesScreen 
        onBack={() => setCurrentScreen("home")} 
        onSelectIdentity={() => setCurrentScreen("identify")} 
      />
    );
  }

  return (
    // ... код главной страницы Kaspi (остается без изменений) ...
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" />
          <Text style={styles.searchText}>Поиск по Kaspi.kz</Text>
        </View>
        <Ionicons name="cart-outline" size={24} color="#666" />
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>KASPI ЖҰМА</Text>
        <Text style={styles.bannerText}>Сейчас самое время!</Text>
      </View>

      <View style={styles.services}>
        <View style={styles.serviceItem}><Ionicons name="bag-outline" size={28} color="#E50012" /><Text>Магазин</Text></View>
        <View style={styles.serviceItem}><Ionicons name="card-outline" size={28} color="#E50012" /><Text>Мой Банк</Text></View>
        <View style={styles.serviceItem}><Ionicons name="receipt-outline" size={28} color="#E50012" /><Text>Платежи</Text></View>
        <View style={styles.serviceItem}><Ionicons name="swap-horizontal" size={28} color="#E50012" /><Text>Переводы</Text></View>
      </View>

      <View style={styles.services}>
        <View style={styles.serviceItem}><Ionicons name="swap-horizontal" size={28} color="#E50012" /><Text>Magnum</Text></View>
        <View style={styles.serviceItem}><Ionicons name="swap-horizontal" size={28} color="#E50012" /><Text>Travel</Text></View>

        <Pressable
          onPress={() => {
            setCurrentScreen("loading");
            setTimeout(() => {
              setCurrentScreen("gosuslugi");
            }, 1000);
          }}
        >
          <View style={styles.serviceItem}>
            <Ionicons name="document-text-outline" size={28} color="#E50012" />
            <Text style={{ fontWeight: "600" }}>Госуслуги</Text>
          </View>
        </Pressable>

        <View style={styles.serviceItem}><Ionicons name="swap-horizontal" size={28} color="#E50012" /><Text>Работа</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 40, paddingHorizontal: 16 },
  searchRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  searchBox: { flex: 1, height: 40, backgroundColor: "#f3f3f3", borderRadius: 8, flexDirection: "row", alignItems: "center", paddingHorizontal: 12, marginRight: 10 },
  searchText: { marginLeft: 8, color: "#999" },
  banner: { marginTop: 15, backgroundColor: "#E50012", borderRadius: 12, padding: 16 },
  bannerTitle: { color: "white", fontSize: 26, fontWeight: "700" },
  bannerText: { color: "white", marginTop: 5 },
  services: { marginTop: 20, flexDirection: "row", justifyContent: "space-around" },
  serviceItem: { alignItems: "center" },
});