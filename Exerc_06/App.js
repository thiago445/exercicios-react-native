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
const ResultDisplay = ({ feedback }) => {
  if (!feedback) return null;
  
  return (
    <View style={styles.resultContainer}>
      <Text style={styles.resultText}>{feedback}</Text>
    </View>
  );
};

// Função para sugerir exercícios baseado na meta
const sugerirExercicio = (metaNum) => {
  if (metaNum < 3) return 'Sugestão: Caminhada leve ou alongamento.';
  if (metaNum < 5) return 'Sugestão: Corrida moderada ou bicicleta.';
  if (metaNum < 7) return 'Sugestão: Treino funcional ou HIIT.';
  return 'Sugestão: Descanse ou tente um novo desafio!';
};

export default function App() {
  const [meta, setMeta] = useState('');
  const [realizado, setRealizado] = useState('');
  const [feedback, setFeedback] = useState(null);

  const verificarProgresso = () => {
    const metaNum = parseInt(meta);
    const realizadoNum = parseInt(realizado);
    
    if (isNaN(metaNum) || metaNum < 1 || isNaN(realizadoNum) || realizadoNum < 0) {
      setFeedback('Preencha os campos corretamente!');
      return;
    }
    
    let progresso = (realizadoNum / metaNum) * 100;
    let mensagem = '';
    
    if (progresso >= 100) {
      mensagem = '🎉 Parabéns! Você atingiu sua meta de exercícios.';
    } else if (progresso >= 70) {
      mensagem = '👏 Ótimo progresso! Está quase lá.';
    } else if (progresso >= 40) {
      mensagem = '💪 Continue se esforçando, você está indo bem.';
    } else {
      mensagem = '🔥 Vamos aumentar o ritmo!';
    }
    
    mensagem += '\n' + sugerirExercicio(metaNum);
    setFeedback(`Progresso: ${progresso.toFixed(2)}%\n${mensagem}`);
  };

  const limparCampos = () => {
    setMeta('');
    setRealizado('');
    setFeedback(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Rastreamento de Exercícios</Text>
        <Text style={styles.subtitle}>Acompanhe seu progresso e receba sugestões</Text>

        <InputField
          label="Meta semanal (nº de exercícios)"
          placeholder="Ex: 5"
          value={meta}
          onChangeText={setMeta}
          keyboardType="numeric"
        />

        <InputField
          label="Exercícios realizados"
          placeholder="Ex: 3"
          value={realizado}
          onChangeText={setRealizado}
          keyboardType="numeric"
        />

        <View style={styles.buttonsContainer}>
          <CustomButton 
            title="Verificar Progresso" 
            onPress={verificarProgresso} 
          />
          <CustomButton 
            title="Limpar" 
            onPress={limparCampos} 
            variant="secondary" 
          />
        </View>

        <ResultDisplay feedback={feedback} />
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