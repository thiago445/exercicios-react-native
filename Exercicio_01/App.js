import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';

// Componente para Input personalizado
const InputField = ({ label, placeholder, value, onChangeText, keyboardType }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#aaa"
      keyboardType={keyboardType}
      value={value}
      onChangeText={onChangeText}
    />
  </View>
);

// Componente para Botão personalizado
const CustomButton = ({ title, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);

// Componente para exibir o resultado
const ResultDisplay = ({ result }) => (
  result && (
    <View style={styles.resultContainer}>
      <Text style={styles.resultText}>{result}</Text>
    </View>
  )
);

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularIMC = () => {
    const pesoNum = parseFloat(peso.replace(',', '.'));
    const alturaNum = parseFloat(altura.replace(',', '.'));
    
    if (!pesoNum || !alturaNum || alturaNum <= 0) {
      setResultado('Preencha os campos corretamente!');
      return;
    }

    const alturaEmMetros = alturaNum / 100;
    const imc = pesoNum / (alturaEmMetros * alturaEmMetros);
    
    const classificacoes = [
      { limite: 18.5, texto: 'Abaixo do peso' },
      { limite: 25, texto: 'Peso normal' },
      { limite: 30, texto: 'Sobrepeso' },
      { limite: Infinity, texto: 'Obeso' }
    ];

    const classificacao = classificacoes.find(item => imc < item.limite)?.texto || 'Obeso';
    
    setResultado(`Seu IMC é: ${imc.toFixed(2)}\nClassificação: ${classificacao}`);
  };

  const limparCampos = () => {
    setPeso('');
    setAltura('');
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Calculadora de IMC</Text>
        <Text style={styles.subtitle}>Preencha os dados abaixo</Text>

        <InputField
          label="Peso (kg)"
          placeholder="Ex: 70"
          value={peso}
          onChangeText={setPeso}
          keyboardType="numeric"
        />

        <InputField
          label="Altura (cm)"
          placeholder="Ex: 170"
          value={altura}
          onChangeText={setAltura}
          keyboardType="numeric"
        />

        <View style={styles.buttonsContainer}>
          <CustomButton title="Calcular IMC" onPress={calcularIMC} />
          <CustomButton title="Limpar" onPress={limparCampos} />
        </View>

        <ResultDisplay result={resultado} />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    width: '90%',
    maxWidth: 320,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4F8EF7',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F9F9F9',
    fontSize: 16,
    color: '#222',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
    marginBottom: 10,
    gap: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#4F8EF7',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    width: '100%',
    backgroundColor: '#F0F8FF',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  resultText: {
    fontSize: 18,
    color: '#4F8EF7',
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 24,
  },
});