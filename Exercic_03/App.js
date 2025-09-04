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
const CustomButton = ({ title, onPress, variant = 'primary' }) => (
  <TouchableOpacity 
    style={[styles.button, styles[`${variant}Button`]]} 
    onPress={onPress}
  >
    <Text style={[styles.buttonText, styles[`${variant}ButtonText`]]}>{title}</Text>
  </TouchableOpacity>
);

// Componente para exibir o resultado
const ResultDisplay = ({ resultado }) => {
  if (!resultado) return null;
  
  return (
    <View style={styles.resultContainer}>
      <Text style={styles.resultText}>{resultado}</Text>
    </View>
  );
};

export default function App() {
  const [receita, setReceita] = useState('');
  const [despesa, setDespesa] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularEconomia = () => {
    const receitaNum = parseFloat(receita.replace(',', '.'));
    const despesaNum = parseFloat(despesa.replace(',', '.'));
    
    if (!receitaNum || !despesaNum) {
      setResultado('Preencha os campos corretamente!');
      return;
    }
    
    if (despesaNum > receitaNum) {
      setResultado('Suas despesas são maiores que sua receita! Revise seus gastos.');
      return;
    }
    
    const economia = receitaNum - despesaNum;
    const porcentagem = (economia / receitaNum) * 100;
    
    let mensagem = '';
    if (porcentagem > 15) {
      mensagem = 'Invista seu dinheiro';
    } else if (porcentagem >= 10) {
      mensagem = 'Vamos investir no próximo mês';
    } else {
      mensagem = 'Vamos continuar tentando';
    }
    
    setResultado(`Você economizou R$ ${economia.toFixed(2)} (${porcentagem.toFixed(2)}%) do seu dinheiro este mês.\n${mensagem}`);
  };

  const limparCampos = () => {
    setReceita('');
    setDespesa('');
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Controle de Despesas</Text>
        <Text style={styles.subtitle}>Insira os valores do mês</Text>

        <InputField
          label="Receita (R$)"
          placeholder="Ex: 3000"
          value={receita}
          onChangeText={setReceita}
          keyboardType="numeric"
        />

        <InputField
          label="Despesa (R$)"
          placeholder="Ex: 2200"
          value={despesa}
          onChangeText={setDespesa}
          keyboardType="numeric"
        />

        <View style={styles.buttonsContainer}>
          <CustomButton 
            title="Calcular Economia" 
            onPress={calcularEconomia} 
          />
          <CustomButton 
            title="Limpar" 
            onPress={limparCampos} 
            variant="secondary" 
          />
        </View>

        <ResultDisplay resultado={resultado} />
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
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    width: '90%',
    maxWidth: 400,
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
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#4F8EF7',
  },
  secondaryButton: {
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  primaryButtonText: {
    color: '#fff',
  },
  secondaryButtonText: {
    color: '#555',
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