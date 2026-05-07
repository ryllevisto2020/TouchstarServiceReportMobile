import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Touchstar() {
  const [passwordIsVisible, setPasswordIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (email && password) {
      router.push("/service-report");
      alert("Please enter your email and password.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <ScrollView
        contentContainerStyle={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          style={styles.Logo}
          source={require("../assets/images/logoorig.png")}
        />
        <Text style={styles.touchstar}>Touchstar Medical Enterprises Inc.</Text>
        <View style={styles.content}>
          <Text style={styles.title}>Login</Text>

          {/* Email */}
          <View style={styles.inputContainer}>
            <Feather name="mail" size={30} color="#7C8080" />
            <TextInput
              style={styles.input}
              placeholder="Enter Your Email"
              selectionColor="#3662AA"
              placeholderTextColor="#7C8080"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Password */}
          <View style={styles.inputContainer}>
            <Feather name="lock" size={30} color="#7C8080" />
            <TextInput
              style={styles.input}
              placeholder="Enter Your Password"
              secureTextEntry={!passwordIsVisible}
              selectionColor="#3662AA"
              placeholderTextColor="#7C8080"
              autoCorrect={false}
              autoCapitalize="none"
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={styles.passwordVisibleButton}
              onPress={() => setPasswordIsVisible(!passwordIsVisible)}
            >
              <Feather
                name={passwordIsVisible ? "eye-off" : "eye"}
                size={22}
                color="#7C8080"
              />
            </TouchableOpacity>
          </View>

          {/* Login → navigates to ServiceReport (or dashboard) */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  Logo: {
    height: 140,
    width: 140,
    resizeMode: "contain",
    marginTop: 40,
    alignSelf: "center",
  },
  touchstar: {
    fontSize: 20,
    color: "#1565c0",
    paddingBottom: 20,
    fontFamily: "Times New Roman",
    fontWeight: "bold",
  },
  content: {
    paddingHorizontal: 30,
    width: "100%",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    position: "relative",
  },
  input: {
    borderBottomWidth: 5,
    flex: 1,
    borderRadius: 0,
    paddingBottom: 10,
    borderBottomColor: "#eee",
    fontSize: 15,
    paddingStart: 10,
  },
  passwordVisibleButton: {
    position: "absolute",
    right: 0,
  },

  loginButton: {
    backgroundColor: "#3662AA",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  loginButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
  Container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  orline: {
    height: 1,
    backgroundColor: "#eee",
    flex: 1,
  },
  orText: {
    color: "#7c808D",
    marginRight: 10,
    marginLeft: 10,
    fontSize: 14,
  },
  registerButton: {
    alignSelf: "center",
    marginTop: 40,
  },
  requestAcc: {
    color: "blue",
  },
});
