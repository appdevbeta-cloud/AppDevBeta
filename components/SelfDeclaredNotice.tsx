import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function SelfDeclaredNotice() {
  return (
    <View style={styles.row}>
      <Ionicons name="information-circle-outline" size={16} color="#888" />
      <Text style={styles.text}>
        Esta información la ingresas tú bajo tu propia responsabilidad; Waggle no la verifica.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginTop: 16,
  },
  text: {
    flex: 1,
    fontSize: 12,
    color: '#888',
    lineHeight: 18,
  },
});
