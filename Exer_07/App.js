import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';

// Dados movidos para um arquivo separado (simulado aqui)
const preferencias = [
  'Praias',
  'Montanhas',
  'Cidades Históricas',
  'Aventura',
  'Natureza',
];

const destinos = {
  'Praias': {
    destino: 'Fernando de Noronha',
    atividades: ['Mergulho', 'Passeio de barco', 'Praia do Sancho'],
    icone: '🏖️'
  },
  'Montanhas': {
    destino: 'Campos do Jordão',
    atividades: ['Trilhas', 'Teleférico', 'Parque Amantikir'],
    icone: '⛰️'
  },
  'Cidades Históricas': {
    destino: 'Ouro Preto',
    atividades: ['Museus', 'Igrejas', 'Centro Histórico'],
    icone: '🏛️'
  },
  'Aventura': {
    destino: 'Bonito',
    atividades: ['Rapel', 'Flutuação', 'Cachoeiras'],
    icone: '🧗'
  },
  'Natureza': {
    destino: 'Foz do Iguaçu',
    atividades: ['Cataratas', 'Parque das Aves', 'Passeio de barco'],
    icone: '🌿'
  },
};

// Componente para botão de preferência
const PreferenciaButton = ({ item, isSelected, onSelect }) => (
  <TouchableOpacity
    style={[styles.prefBtn, isSelected && styles.prefBtnAtivo]}
    onPress={() => onSelect(item)}
  >
    <Text style={[styles.prefText, isSelected && styles.prefTextAtivo]}>
      {item}
    </Text>
  </TouchableOpacity>
);

// Componente para botão de ação
const ActionButton = ({ title, onPress, disabled = false }) => (
  <TouchableOpacity 
    style={[styles.actionButton, disabled && styles.actionButtonDisabled]} 
    onPress={onPress}
    disabled={disabled}
  >
    <Text style={styles.actionButtonText}>{title}</Text>
  </TouchableOpacity>
);

// Componente para exibir o resultado
const ResultadoViagem = ({ sugestao, preferencia }) => {
  if (!sugestao) return null;
  
  const info = destinos[preferencia];
  
  return (
    <View style={styles.resultContainer}>
      <Text style={styles.resultIcon}>{info.icone}</Text>
      <Text style={styles.resultTitle}>Destino recomendado:</Text>
      <Text style={styles.resultDestino}>{info.destino}</Text>
      
      <Text style={styles.resultSubtitle}>Atividades sugeridas:</Text>
      {info.atividades.map((atividade, index) => (
        <Text key={index} style={styles.resultAtividade}>• {atividade}</Text>
      ))}
    </View>
  );
};

export default function App() {
  const [preferencia, setPreferencia] = useState(null);
  const [sugestao, setSugestao] = useState(null);

  const selecionarPreferencia = (item) => {
    setPreferencia(item);
    setSugestao(null); // Limpa sugestão anterior ao mudar a preferência
  };

  const gerarSugestao = () => {
    if (!preferencia) {
      setSugestao('Selecione uma preferência para receber recomendações.');
      return;
    }
    setSugestao(preferencia);
  };

  const limparSelecao = () => {
    setPreferencia(null);
    setSugestao(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>✈️</Text>
        <Text style={styles.title}>Planejamento de Viagens</Text>
        <Text style={styles.subtitle}>Escolha sua preferência de viagem:</Text>
        
        <ScrollView style={styles.preferenciasContainer}>
          <View style={styles.preferenciasGrid}>
            {preferencias.map((item) => (
              <PreferenciaButton
                key={item}
                item={item}
                isSelected={preferencia === item}
                onSelect={selecionarPreferencia}
              />
            ))}
          </View>
        </ScrollView>
        
        <View style={styles.buttonsContainer}>
          <ActionButton 
            title="Gerar Sugestão" 
            onPress={gerarSugestao} 
            disabled={!preferencia}
          />
          <ActionButton 
            title="Limpar" 
            onPress={limparSelecao} 
          />
        </View>
        
        {sugestao && (
          <ResultadoViagem sugestao={sugestao} preferencia={preferencia} />
        )}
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
  icon: {
    fontSize: 48,
    marginBottom: 8,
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
    marginBottom: 16,
    textAlign: 'center',
  },
  preferenciasContainer: {
    maxHeight: 150,
    width: '100%',
    marginBottom: 8,
  },
  preferenciasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  prefBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  prefBtnAtivo: {
    backgroundColor: '#4F8EF7',
    borderColor: '#4F8EF7',
  },
  prefText: {
    fontSize: 14,
    color: '#333',
  },
  prefTextAtivo: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 12,
    marginTop: 16,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#4F8EF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonDisabled: {
    backgroundColor: '#BBDEFB',
    opacity: 0.7,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    width: '100%',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  resultIcon: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 8,
  },
  resultTitle: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  resultDestino: {
    fontSize: 20,
    color: '#0D47A1',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  resultSubtitle: {
    fontSize: 16,
    color: '#1976D2',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  resultAtividade: {
    fontSize: 14,
    color: '#424242',
    marginBottom: 4,
  },
});