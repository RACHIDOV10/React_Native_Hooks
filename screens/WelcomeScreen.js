import {
    ScrollView,
    StyleSheet,
    Text,
    useColorScheme,
    View
} from 'react-native';

export default function WelcomeScreen() {
  const colorScheme = useColorScheme();

  // Thème effectif (clair si 'light', sinon sombre)
  const isLight = colorScheme === 'light';

  const palette = isLight
    ? {
        background: '#EDEFEE',
        text: '#333333',
        accent: '#EE9972',
      }
    : {
        background: '#333333',
        text: '#EDEFEE',
        accent: '#EE9972',
      };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: palette.background }]}
    >
      {/* Header */}
      <View style={styles.headerWrapper}>
        {/* Exemple si tu veux ajouter le logo plus tard */}
        {/* 
        <Image
          source={require('../img/logo.png')}
          style={styles.image}
          resizeMode="contain"
        />
        */}
        <Text style={[styles.headerText, { color: palette.text }]}>
          My Bistro
        </Text>
      </View>

      {/* Texte principal */}
      <Text style={[styles.regularText, { color: palette.text }]}>
        My Bistro est une application de démonstration permettant d’explorer
        l’adaptation automatique du thème clair/sombre dans React Native.
      </Text>

      {/* Barre d’accent */}
      <View
        style={[styles.accentBar, { backgroundColor: palette.accent }]}
      />

      {/* Debug (optionnel) */}
      <Text style={[styles.debugText, { color: palette.text }]}>
        colorScheme détecté : {String(colorScheme)}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  headerWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
  },

  headerText: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 10,
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  regularText: {
    fontSize: 20,
    padding: 20,
    marginVertical: 8,
    textAlign: 'center',
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 16,
    marginRight: 10,
  },

  accentBar: {
    height: 8,
    marginHorizontal: 20,
    borderRadius: 6,
    marginBottom: 20,
  },

  debugText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.7,
  },
});
