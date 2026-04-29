import { StyleSheet, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ExternalLink } from '@/components/external-link';

export default function InfoScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>Información</ThemedText>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">¿Qué es la UF?</ThemedText>
          <ThemedText style={styles.text}>
            La Unidad de Fomento (UF) es una unidad de cuenta reajustable de acuerdo con la inflación,
            calculada por el Banco Central de Chile. Se utiliza principalmente en préstamos hipotecarios,
            seguros y otras transacciones financieras.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Fuente de Datos</ThemedText>
          <ThemedText style={styles.text}>
            Los valores mostrados en esta aplicación son obtenidos en tiempo real desde:
          </ThemedText>
          <ExternalLink href="https://mindicador.cl">
            <ThemedText type="link">mindicador.cl</ThemedText>
          </ExternalLink>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">Deslinde de Responsabilidad</ThemedText>
          <ThemedText style={styles.text}>
            Esta aplicación es solo para fines informativos y referenciales. Siempre verifique los
            valores oficiales antes de realizar transacciones financieras.
          </ThemedText>
        </ThemedView>

        <ThemedText style={styles.versionText}>Versión 1.0.0</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
    gap: 24,
  },
  title: {
    marginBottom: 10,
  },
  section: {
    gap: 10,
  },
  text: {
    lineHeight: 22,
    opacity: 0.8,
  },
  versionText: {
    marginTop: 40,
    fontSize: 12,
    opacity: 0.5,
    textAlign: 'center',
  },
});
