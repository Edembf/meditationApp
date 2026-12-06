import { SafeAreaView, ScrollView, View } from "react-native";
import { COLORS, SIZES } from "../constants/theme";
import ScreenHeaderBtn from "../components/ScreenHeaderBtn";
import Welcome from "../components/Welcome";
import PopularMeditation from "../components/PopularMeditation";
import DailyMeditation from "../components/DailyMeditation";
import { useTheme } from "../context/ThemeProvider";
import DailyQuote from "../components/DailyQuote";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { user } = useAuth();
  const { theme } = useTheme();

  const isDarkMode = theme === "dark";
    return (
     <>
       <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: isDarkMode ? COLORS.darkBackground : COLORS.lightWhite,
      }}
    >
     <ScreenHeaderBtn/>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            flex: 1,
            padding: SIZES.medium,

          }}
          testID="screensDisplay"
        >

<Welcome userDetails={user ? { userName: user.displayName || user.email } : null} isDarkMode={isDarkMode}/>
<DailyQuote/>
<PopularMeditation isDarkMode={isDarkMode}/>
<DailyMeditation isDarkMode={isDarkMode}/>
</View>
      </ScrollView>
    </SafeAreaView>
     </>
    );
  };

  export default Home;
