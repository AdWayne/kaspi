import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ServicesScreenProps {
  onBack: () => void;
  onSelectIdentity: () => void;
}

export default function ServicesScreen({ onBack, onSelectIdentity }: ServicesScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Шапка */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={26} color="#7F7F7F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Госуслуги</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Переключатель: Все услуги / Мои заявки */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tab, styles.activeTab]}>
          <Text style={[styles.tabText, styles.activeTabText]}>Все услуги</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={styles.tabText}>Мои заявки</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Поисковая строка */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={18}
            color="#B3B3B3"
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Поиск по Госуслугам"
            placeholderTextColor="#B3B3B3"
            style={styles.searchInput}
          />
        </View>

        {/* Цифровые документы */}
        <View style={styles.documentsGrid}>
          {/* Добавили обработчик клика onPress */}
          <TouchableOpacity style={styles.docCard} onPress={onSelectIdentity}>
            <View style={[styles.docIconCard, { backgroundColor: "#E1F0FF" }]}>
              <Ionicons name="card" size={24} color="#007AFF" />
            </View>
            <Text style={styles.docCardText}>Удостоверение{"\n"}личности</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.docCard}>
            <View style={[styles.docIconCard, { backgroundColor: "#F2EFFF" }]}>
              <Ionicons name="school" size={24} color="#5856D6" />
            </View>
            <Text style={styles.docCardText}>Студенческий{"\n"}билет</Text>
          </TouchableOpacity>
        </View>

        {/* Ссылка Все документы */}
        <TouchableOpacity style={styles.allDocsLink}>
          <Text style={styles.allDocsText}>Все документы</Text>
          <Ionicons
            name="chevron-forward"
            size={14}
            color="#007AFF"
            style={{ marginTop: 2 }}
          />
        </TouchableOpacity>

        {/* Горизонтальные категории */}
        <View style={styles.categoriesContainer}>
          <TouchableOpacity style={styles.categoryItem}>
            <View
              style={[
                styles.categoryIconCircle,
                { backgroundColor: "#FEEAEA" },
              ]}
            >
              <Ionicons name="megaphone" size={20} color="#E50012" />
            </View>
            <Text style={[styles.categoryText, styles.activeCategoryText]}>
              Популярные
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <View
              style={[
                styles.categoryIconCircle,
                { backgroundColor: "#EAF7EC" },
              ]}
            >
              <Ionicons name="document-text" size={20} color="#4CD964" />
            </View>
            <Text style={styles.categoryText}>Справки</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <View
              style={[
                styles.categoryIconCircle,
                { backgroundColor: "#FFF4E6" },
              ]}
            >
              <Ionicons name="car" size={20} color="#FF9500" />
            </View>
            <Text style={styles.categoryText}>Авто</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryItem}>
            <View
              style={[
                styles.categoryIconCircle,
                { backgroundColor: "#E6F4FF" },
              ]}
            >
              <Ionicons name="home" size={20} color="#5AC8FA" />
            </View>
            <Text style={styles.categoryText}>Жилье</Text>
          </TouchableOpacity>
        </View>

        {/* Блок Популярные услуги */}
        <Text style={styles.sectionTitle}>Популярные услуги</Text>

        {/* Список услуг */}
        <View style={styles.servicesList}>
          <TouchableOpacity style={styles.serviceRow}>
            <View style={styles.serviceLeft}>
              <Ionicons
                name="person-add-outline"
                size={22}
                color="#E50012"
                style={styles.serviceIcon}
              />
              <View style={styles.serviceTexts}>
                <Text style={styles.serviceName}>Стать самозанятым</Text>
                <Text style={styles.serviceDesc}>
                  Открыть счет и начать принимать оплату в Kaspi.kz
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#CCCCCC" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceRow}>
            <View style={styles.serviceLeft}>
              <Ionicons
                name="car-outline"
                size={22}
                color="#E50012"
                style={styles.serviceIcon}
              />
              <View style={styles.serviceTexts}>
                <Text style={styles.serviceName}>
                  Переоформление автомобиля
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#CCCCCC" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.serviceRow}>
            <View style={styles.serviceLeft}>
              <Ionicons
                name="document-outline"
                size={22}
                color="#E50012"
                style={styles.serviceIcon}
              />
              <View style={styles.serviceTexts}>
                <Text style={styles.serviceName}>Прописка</Text>
                <Text style={styles.serviceDesc}>Временная и постоянная</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#CCCCCC" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingTop: 10,
    height: 50,
    backgroundColor: "#ffffff",
  },
  backButton: { padding: 6 },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#000000" },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#F0F0F2",
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 8,
    padding: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: { fontSize: 14, color: "#7F7F7F", fontWeight: "500" },
  activeTabText: { color: "#000000", fontWeight: "600" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 40 },
  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#F5F5F7",
    borderRadius: 10,
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 16,
    height: 42,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: "#000000" },
  documentsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  docCard: {
    width: "48%",
    backgroundColor: "#F5F5F7",
    borderRadius: 12,
    padding: 14,
    height: 115,
    justifyContent: "space-between",
  },
  docIconCard: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  docCardText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
    lineHeight: 17,
  },
  allDocsLink: { flexDirection: "row", alignItems: "center", marginBottom: 24 },
  allDocsText: {
    color: "#007AFF",
    fontSize: 14,
    fontWeight: "600",
    marginRight: 3,
  },
  categoriesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  categoryItem: { alignItems: "center", width: "23%" },
  categoryIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryText: { fontSize: 12, color: "#7F7F7F", textAlign: "center" },
  activeCategoryText: { color: "#E50012", fontWeight: "600" },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 8,
  },
  servicesList: { marginBottom: 20 },
  serviceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "#EAEAEA",
  },
  serviceLeft: { flexDirection: "row", alignItems: "center", flex: 0.92 },
  serviceIcon: { marginRight: 14 },
  serviceTexts: { flex: 1 },
  serviceName: { fontSize: 15, color: "#000000", fontWeight: "500" },
  serviceDesc: { fontSize: 12, color: "#999999", marginTop: 3, lineHeight: 15 },
});