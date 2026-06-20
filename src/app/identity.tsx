import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Tabs } from "expo-router";

interface IdentifyScreenProps {
  onBack: () => void;
}

export default function IdentifyScreen({ onBack }: IdentifyScreenProps) {
  const [activeTab, setActiveTab] = useState<"document" | "requisites">("document");
  const [photo, setPhoto] = useState<string | null>(null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== "granted") {
      Alert.alert("Ошибка", "Нужен доступ к галерее для загрузки фото");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Tabs.Screen options={{ tabBarStyle: { display: "none" } }} />
      
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#000000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Удостоверение личности</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.tabsContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === "document" && styles.activeTab]}
            onPress={() => setActiveTab("document")}
          >
            <Text style={[styles.tabText, activeTab === "document" && styles.activeTabText]}>
              Документ
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === "requisites" && styles.activeTab]}
            onPress={() => setActiveTab("requisites")}
          >
            <Text style={[styles.tabText, activeTab === "requisites" && styles.activeTabText]}>
              Реквизиты
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === "document" && (
          <View style={styles.photoSection}>
            {photo ? (
              <View style={styles.imageContainer}>
                <Image source={{ uri: photo }} style={styles.previewImage} />
              </View>
            ) : (
              <TouchableOpacity style={styles.uploadPhotoButton} onPress={pickImage}>
                <Text style={styles.uploadPhotoText}>Загрузите фото</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.primaryButton}>
          <Ionicons name="qr-code-outline" size={22} color="#ffffff" style={styles.buttonIcon} />
          <Text style={styles.primaryButtonText}>Предъявить документ</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton}>
          <Ionicons name="share-outline" size={24} color="#005CEE" style={styles.buttonIcon} />
          <Text style={styles.secondaryButtonText}>Отправить документ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
    marginTop: 10,
    height: 56,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#F2F2F7",
    borderRadius: 8,
    padding: 2,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  activeTabText: {
    fontWeight: "600",
  },
  photoSection: {
    alignItems: "center",
    marginTop: 10,
  },
  uploadPhotoButton: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  uploadPhotoText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#000000",
  },
  imageContainer: {
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    borderRadius: 12,
  },
  previewImage: {
    width: "100%",
    height: 500,
    borderRadius: 8,
    resizeMode: "cover",
  },
  bottomContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    backgroundColor: "#ffffff",
  },
  primaryButton: {
    flexDirection: "row",
    backgroundColor: "#005CEE",
    height: 52,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
  secondaryButton: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#005CEE",
    height: 52,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#005CEE",
    fontSize: 15,
    fontWeight: "600",
  },
  buttonIcon: {
    marginRight: 8,
  },
});