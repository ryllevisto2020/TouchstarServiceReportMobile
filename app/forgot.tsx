import { Feather } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} 
from "react-native";
import React, { useState } from "react";

export default function Touchstar() {
  const [passwordIsVisible, setPasswordIsVisible] = useState(false);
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
        ></Image>
        <Text style={styles.touchstar}>Touchstar Medical Enterprises Inc.</Text>
        <View style={styles.content}>
          <Text style={styles.title}>Login</Text>
          <View style={styles.inputContainer}>
            <View style={styles.icon}></View>
            <Feather name="mail" size={30} color="#7C8080" />

            <TextInput
              style={styles.input}
              placeholder="Enter Your Email"
              selectionColor="#3662AA"
              placeholderTextColor="#7C8080"
            />
          </View>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Send OTP</Text>
          </TouchableOpacity>
          <View style={styles.Container}>
            <View style={styles.orline} />
            <Text style={styles.orText}></Text>
            <View style={styles.orline} />
          </View>
          <TouchableOpacity style={styles.registerButton}>
            <Text style={styles.requestAcc}>Back To Login</Text>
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
  touchstar:{
    fontSize: 20,
    color: "#1565c0",
    paddingBottom: 20,
    fontFamily: "Times New Roman",
    fontWeight: "bold",
  },
  content: {
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
    justifyContent: "center",
  },
  inputContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    position: "relative",
  },
  icon: {
    marginRight: 15,
  },
  input: {
    borderBottomWidth: 5,
    flex: 1,
    borderRadius: 0,
    paddingBottom: 10,
    borderBottomColor: "#fff",
    fontSize: 15,
    paddingStart: 10,
  },
  passwordVisibleButton: {
    position: "absolute",
    right: 0,
  },
  forgotPasswordButton: {
    alignSelf: "flex-end",
  },
  forgotPasswordButtonText: {
    color: "#3662AA",
    fontSize: 16,
    fontWeight: "500",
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
  googleButton: {
    backgroundColor: "#F2f6f2",
    padding: 14,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  googleButtonText: {
    color: "#4E5867",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
  googleLogo: {
    width: 30.03,
    height: 30.4,
    position: "absolute",
    left: 14,
  },
  registerButton: {
    alignSelf: "center",
    marginTop: 40,
  },
  requestAcc:{
    color: "blue",
  },
});
