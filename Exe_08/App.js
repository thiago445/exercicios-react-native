import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

// Dados das condições de pagamento
const condicoes = [
  { codigo: '0', nome: 'A VISTA', desconto: 25, icone: '💰' },
  { codigo: '1', nome: 'Cheque (30 dias)', desconto: 20, icone: '📋' },
  { codigo: '2', nome: 'Cartão Crédito (2x)', desconto: 10, icone: '💳' },
  { codigo: '3', nome: 'Cartão Crédito (3x)', desconto: 5, icone: '💳' },
  { codigo: 'outra', nome: 'Negociada com vendedor', desconto: 0, icone: '🤝' },
];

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

// Componente para Botão de condição de pagamento
const CondicaoButton = ({ condicao, isSelected, onSelect }) => (
  <TouchableOpacity
    style={[styles.condicaoBtn, isSelected && styles.condicaoBtnAtivo]}
    onPress={() => onSelect(condicao.codigo)}
  >
    <Text style={styles.condicaoIcon}>{condicao.icone}</Text>
    <Text style={[styles.condicaoText, isSelected && styles.condicaoTextAtivo]}>
      {condicao.nome}
    </Text>
    {condicao.desconto > 0 && (
      <Text style={[styles.condicaoDesconto, isSelected && styles.condicaoDescontoAtivo]}>
        {condicao.desconto}% off
      </Text>
    )}
  </TouchableOpacity>
);

// Componente para Botão de ação
const ActionButton = ({ title, onPress, variant = 'primary' }) => (
  <TouchableOpacity 
    style={[styles.actionButton, styles[`${variant}Button`]]} 
    onPress={onPress}
  >
    <Text style={[styles.actionButtonText, styles[`${variant}ButtonText`]]}>
      {title}
    </Text>
  </TouchableOpacity>
);

// Componente para exibir o resultado
const ResultadoVenda = ({ resultado }) => {
  if (!resultado) return null;
  
  return (
    <View style={styles.resultContainer}>
      <Text style={styles.resultTitle}>Resumo da Compra</Text>
      {resultado.split('\n').map((line, index) => (
        <Text key={index} style={styles.resultText}>{line}</Text>
      ))}
    </View>
  );
};

export default function App() {
  const [valor, setValor] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [codigo, setCodigo] = useState('0');
  const [resultado, setResultado] = useState(null);

  const calcularVenda = () => {
    const valorNum = parseFloat(valor.replace(',', '.'));
    const quantidadeNum = parseInt(quantidade);
    
    if (isNaN(valorNum) || valorNum <= 0 || isNaN(quantidadeNum) || quantidadeNum <= 0) {
      setResultado('Preencha os campos corretamente!');
      return;
    }
    
    const condicao = condicoes.find(c => c.codigo === codigo) || condicoes[4];
    const valorCompra = valorNum * quantidadeNum;
    const valorDesconto = condicao.desconto > 0 ? valorCompra * (condicao.desconto / 100) : 0;
    const valorFinal = valorCompra - valorDesconto;
    
    setResultado(
      `Tipo de pagamento: ${condicao.nome}\nValor da compra: R$ ${valorCompra.toFixed(2)}\nDesconto: R$ ${valorDesconto.toFixed(2)}\nValor final: R$ ${valorFinal.toFixed(2)}`
    );
  };

  const limparCampos = () => {
    setValor('');
    setQuantidade('');
    setCodigo('0');
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🛒</Text>
        <Text style={styles.title}>Calculadora de Venda</Text>
        <Text style={styles.subtitle}>Informe os dados da compra</Text>

        <InputField
          label="Valor do produto (R$)"
          placeholder="Ex: 100"
          value={valor}
          onChangeText={setValor}
          keyboardType="numeric"
        />

        <InputField
          label="Quantidade"
          placeholder="Ex: 2"
          value={quantidade}
          onChangeText={setQuantidade}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Condição de pagamento</Text>
        <ScrollView style={styles.condicoesContainer} horizontal showsHorizontalScrollIndicator={false}>
          {condicoes.map((condicao) => (
            <CondicaoButton
              key={condicao.codigo}
              condicao={condicao}
              isSelected={codigo === condicao.codigo}
              onSelect={setCodigo}
            />
          ))}
        </ScrollView>

        <View style={styles.buttonsContainer}>
          <ActionButton 
            title="Calcular" 
            onPress={calcularVenda} 
          />
          <ActionButton 
            title="Limpar" 
            onPress={limparCampos} 
            variant="secondary" 
          />
        </View>

        <ResultadoVenda resultado={resultado} />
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
  condicoesContainer: {
    width: '100%',
    marginBottom: 16,
    maxHeight: 120,
  },
  condicaoBtn: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginRight: 8,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  condicaoBtnAtivo: {
    backgroundColor: '#4F8EF7',
    borderColor: '#4F8EF7',
  },
  condicaoIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  condicaoText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  condicaoTextAtivo: {
    color: '#fff',
  },
  condicaoDesconto: {
    fontSize: 11,
    color: '#4CAF50',
    marginTop: 4,
    fontWeight: 'bold',
  },
  condicaoDescontoAtivo: {
    color: '#C8E6C9',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
    marginBottom: 10,
    gap: 12,
  },
  actionButton: {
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
  actionButtonText: {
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
    backgroundColor: '#E8F5E9',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  resultTitle: {
    fontSize: 18,
    color: '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  resultText: {
    fontSize: 16,
    color: '#424242',
    marginBottom: 6,
  },
});