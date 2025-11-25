import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  HomeContainer: {
    flex: 1,
    paddingTop: 0,
    backgroundColor: "#FFFFFFFF",
  },
  HomeContent: {
    flex: 1,
    // alignItems: "center",
    // justifyContent: "center",
  },
  HeaderContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 0,
    backgroundColor: "#fff",
  },
  HeaderNav: {
    fontSize: 30,
    color: '#007AFF',
    paddingLeft: 4,
  },
  HeaderLogo: {
    height: 40,
    flex: 1,
    marginHorizontal: 16,
  },

  LoginContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  LoginTitle: {
    fontSize: 24,
    marginBottom: 25,
    textAlign: "center",
  },
  LoginInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 10,
    marginBottom: 12,
    marginHorizontal: 60,
  },
  LoginButton: {
    marginTop: 20,
    marginHorizontal: 140,
  },
  BackButton: {
    position: "absolute",
    top: 15,
    zIndex: 10,
  },
  BackText: {
    fontSize: 18,
    color: "gray",
  },
});
export default styles;
