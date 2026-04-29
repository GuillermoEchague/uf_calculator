import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, ActivityIndicator, Pressable, Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import { getUFValue } from '@/services/ufService';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const [ufValue, setUfValue] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [clpInput, setClpInput] = useState('');
  const [ufInput, setUfInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchUF = async () => {
    setLoading(true);
    setError(null);
    try {
      const value = await getUFValue();
      setUfValue(value);
    } catch (_err) {
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUF();
  }, []);

  const handleClpChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, '');
    setClpInput(cleaned);
    if (ufValue && cleaned) {
      const converted = (parseFloat(cleaned) / ufValue).toFixed(4);
      setUfInput(converted);
    } else {
      setUfInput('');
    }
  };

  const handleUfChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, '');
    setUfInput(cleaned);
    if (ufValue && cleaned) {
      const converted = Math.round(parseFloat(cleaned) * ufValue).toString();
      setClpInput(converted);
    } else {
      setClpInput('');
    }
  };

  const formatCLP = (val: string) => {
    if (!val) return '';
    const num = parseInt(val);
    if (isNaN(num)) return '';
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(num);
  };

  const formatUF = (val: string) => {
    if (!val) return '';
    const num = parseFloat(val);
    if (isNaN(num)) return '';
    return new Intl.NumberFormat('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(num) + ' UF';
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>Calculadora UF</ThemedText>
          {loading ? (
            <ActivityIndicator size="small" color={Colors[colorScheme ?? 'light'].tint} />
          ) : error ? (
            <Pressable onPress={fetchUF}>
              <ThemedText style={styles.errorText}>{error} - Reintentar</ThemedText>
            </Pressable>
          ) : (
            <ThemedView style={styles.ufDisplay}>
              <ThemedText type="subtitle">1 UF = {formatCLP(ufValue?.toString() || '0')}</ThemedText>
              <ThemedText style={styles.dateText}>Valor al día de hoy</ThemedText>
            </ThemedView>
          )}
        </ThemedView>

        <ThemedView style={styles.calculator}>
          <ThemedView style={styles.inputGroup}>
            <ThemedText type="defaultSemiBold">Pesos Chilenos (CLP)</ThemedText>
            <TextInput
              style={[
                styles.input,
                { color: Colors[colorScheme ?? 'light'].text, borderColor: Colors[colorScheme ?? 'light'].icon }
              ]}
              value={clpInput}
              onChangeText={handleClpChange}
              placeholder="0"
              placeholderTextColor={Colors[colorScheme ?? 'light'].icon}
              keyboardType="numeric"
            />
            <ThemedText style={styles.formattedPreview}>{formatCLP(clpInput)}</ThemedText>
          </ThemedView>

          <View style={styles.divider} />

          <ThemedView style={styles.inputGroup}>
            <ThemedText type="defaultSemiBold">Unidades de Fomento (UF)</ThemedText>
            <TextInput
              style={[
                styles.input,
                { color: Colors[colorScheme ?? 'light'].text, borderColor: Colors[colorScheme ?? 'light'].icon }
              ]}
              value={ufInput}
              onChangeText={handleUfChange}
              placeholder="0"
              placeholderTextColor={Colors[colorScheme ?? 'light'].icon}
              keyboardType="numeric"
            />
            <ThemedText style={styles.formattedPreview}>{formatUF(ufInput)}</ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.footer}>
          <Pressable style={styles.refreshButton} onPress={fetchUF}>
            <ThemedText style={styles.refreshButtonText}>Actualizar valor</ThemedText>
          </Pressable>
        </ThemedView>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    marginBottom: 10,
  },
  ufDisplay: {
    alignItems: 'center',
  },
  dateText: {
    fontSize: 14,
    opacity: 0.6,
  },
  calculator: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
  },
  formattedPreview: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 10,
    opacity: 0.3,
  },
  errorText: {
    color: '#ff4444',
  },
  footer: {
    marginTop: 'auto',
    marginBottom: 40,
    alignItems: 'center',
  },
  refreshButton: {
    padding: 10,
  },
  refreshButtonText: {
    color: '#0a7ea4',
    fontWeight: '600',
  },
});
