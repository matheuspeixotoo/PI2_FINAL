// Funções para exportar relatórios em PDF e Excel

export const exportToPDF = () => {
  // Importação dinâmica do jsPDF
  import('jspdf').then(({ default: jsPDF }) => {
    const doc = new jsPDF();
    
    // Cabeçalho
    doc.setFontSize(20);
    doc.text('Relatório do Dashboard - Kurama', 20, 20);
    
    doc.setFontSize(10);
    doc.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, 20, 30);
    
    // Estatísticas Principais
    doc.setFontSize(14);
    doc.text('Estatísticas Principais', 20, 45);
    doc.setFontSize(10);
    doc.text('Total de Clientes: 248', 20, 55);
    doc.text('Medicamentos Cadastrados: 142', 20, 62);
    doc.text('Entregas este Mês: 89', 20, 69);
    doc.text('Taxa de Sucesso: 97%', 20, 76);
    
    // Urgência e Tempo
    doc.setFontSize(14);
    doc.text('Métricas de Urgência e Tempo', 20, 91);
    doc.setFontSize(10);
    doc.text('Entregas Atrasadas: 3', 20, 101);
    doc.text('Agendadas Hoje: 12', 20, 108);
    doc.text('Próximos 3 Dias: 24', 20, 115);
    doc.text('Tempo Médio de Entrega: 2.4h', 20, 122);
    
    // Performance
    doc.setFontSize(14);
    doc.text('Métricas de Performance', 20, 137);
    doc.setFontSize(10);
    doc.text('Taxa no Prazo: 94% (+2%)', 20, 147);
    doc.text('Taxa de Reentregas: 3% (-1%)', 20, 154);
    doc.text('Satisfação (NPS): 8.7/10 (+0.3)', 20, 161);
    doc.text('Taxa de Cancelamento: 2% (0%)', 20, 168);
    
    // Alertas Críticos
    doc.setFontSize(14);
    doc.text('Alertas Críticos', 20, 183);
    doc.setFontSize(10);
    doc.text('Medicamentos Vencendo: 6 itens', 20, 193);
    doc.text('Medicamentos Críticos: 4 itens', 20, 200);
    doc.text('Entregas Pendentes >5 dias: 2 itens', 20, 207);
    doc.text('Clientes Inativos >90 dias: 7 clientes', 20, 214);
    
    // Nova página para rankings
    doc.addPage();
    doc.setFontSize(14);
    doc.text('Top 5 Clientes Frequentes', 20, 20);
    doc.setFontSize(10);
    doc.text('1. Maria Silva - 23 entregas', 20, 30);
    doc.text('2. João Santos - 19 entregas', 20, 37);
    doc.text('3. Ana Costa - 17 entregas', 20, 44);
    doc.text('4. Pedro Oliveira - 15 entregas', 20, 51);
    doc.text('5. Carla Souza - 14 entregas', 20, 58);
    
    doc.setFontSize(14);
    doc.text('Top 5 Medicamentos Mais Entregues', 20, 73);
    doc.setFontSize(10);
    doc.text('1. Paracetamol - 156 entregas', 20, 83);
    doc.text('2. Ibuprofeno - 134 entregas', 20, 90);
    doc.text('3. Amoxicilina - 98 entregas', 20, 97);
    doc.text('4. Dipirona - 87 entregas', 20, 104);
    doc.text('5. Omeprazol - 76 entregas', 20, 111);
    
    doc.setFontSize(14);
    doc.text('Regiões com Mais Entregas', 20, 126);
    doc.setFontSize(10);
    doc.text('1. Zona Sul - 45 entregas (Tempo médio: 1.8h)', 20, 136);
    doc.text('2. Centro - 38 entregas (Tempo médio: 2.1h)', 20, 143);
    doc.text('3. Zona Oeste - 32 entregas (Tempo médio: 2.7h)', 20, 150);
    doc.text('4. Zona Norte - 28 entregas (Tempo médio: 3.2h)', 20, 157);
    doc.text('5. Zona Leste - 24 entregas (Tempo médio: 3.5h)', 20, 164);
    
    // Salvar PDF
    doc.save(`relatorio-dashboard-${new Date().toISOString().split('T')[0]}.pdf`);
  });
};

export const exportToExcel = () => {
  // Importação dinâmica do xlsx
  import('xlsx').then((XLSX) => {
    // Criar workbook
    const wb = XLSX.utils.book_new();
    
    // Sheet 1: Estatísticas Principais
    const statsData = [
      ['Relatório do Dashboard - Kurama'],
      [`Data: ${new Date().toLocaleDateString('pt-BR')}`],
      [],
      ['Estatísticas Principais'],
      ['Métrica', 'Valor'],
      ['Total de Clientes', '248'],
      ['Medicamentos Cadastrados', '142'],
      ['Entregas este Mês', '89'],
      ['Taxa de Sucesso', '97%'],
      [],
      ['Métricas de Urgência e Tempo'],
      ['Métrica', 'Valor'],
      ['Entregas Atrasadas', '3'],
      ['Agendadas Hoje', '12'],
      ['Próximos 3 Dias', '24'],
      ['Tempo Médio de Entrega', '2.4h'],
      [],
      ['Métricas de Performance'],
      ['Métrica', 'Valor', 'Variação'],
      ['Taxa no Prazo', '94%', '+2%'],
      ['Taxa de Reentregas', '3%', '-1%'],
      ['Satisfação (NPS)', '8.7/10', '+0.3'],
      ['Taxa de Cancelamento', '2%', '0%'],
    ];
    const ws1 = XLSX.utils.aoa_to_sheet(statsData);
    XLSX.utils.book_append_sheet(wb, ws1, 'Estatísticas');
    
    // Sheet 2: Alertas Críticos
    const alertsData = [
      ['Alertas Críticos'],
      [],
      ['Tipo', 'Quantidade', 'Descrição'],
      ['Medicamentos Vencendo', '6', 'Vencimento nos próximos 30 dias'],
      ['Medicamentos Críticos', '4', 'Estoque abaixo do mínimo'],
      ['Entregas Pendentes >5 dias', '2', 'Requerem atenção urgente'],
      ['Clientes Inativos >90 dias', '7', 'Potencial reengajamento'],
    ];
    const ws2 = XLSX.utils.aoa_to_sheet(alertsData);
    XLSX.utils.book_append_sheet(wb, ws2, 'Alertas');
    
    // Sheet 3: Rankings
    const rankingsData = [
      ['Top Clientes Frequentes'],
      ['Posição', 'Nome', 'Entregas', 'Última Entrega'],
      ['1', 'Maria Silva', '23', '25/11/2025'],
      ['2', 'João Santos', '19', '24/11/2025'],
      ['3', 'Ana Costa', '17', '26/11/2025'],
      ['4', 'Pedro Oliveira', '15', '23/11/2025'],
      ['5', 'Carla Souza', '14', '25/11/2025'],
      [],
      ['Top Medicamentos Mais Entregues'],
      ['Posição', 'Nome', 'Quantidade'],
      ['1', 'Paracetamol', '156'],
      ['2', 'Ibuprofeno', '134'],
      ['3', 'Amoxicilina', '98'],
      ['4', 'Dipirona', '87'],
      ['5', 'Omeprazol', '76'],
    ];
    const ws3 = XLSX.utils.aoa_to_sheet(rankingsData);
    XLSX.utils.book_append_sheet(wb, ws3, 'Rankings');
    
    // Sheet 4: Regiões
    const regioesData = [
      ['Regiões com Mais Entregas'],
      ['Posição', 'Região', 'Entregas', 'Tempo Médio'],
      ['1', 'Zona Sul', '45', '1.8h'],
      ['2', 'Centro', '38', '2.1h'],
      ['3', 'Zona Oeste', '32', '2.7h'],
      ['4', 'Zona Norte', '28', '3.2h'],
      ['5', 'Zona Leste', '24', '3.5h'],
    ];
    const ws4 = XLSX.utils.aoa_to_sheet(regioesData);
    XLSX.utils.book_append_sheet(wb, ws4, 'Regiões');
    
    // Sheet 5: Entregas Mensais
    const entregasData = [
      ['Entregas por Mês (2025)'],
      ['Mês', 'Entregas'],
      ['Janeiro', '45'],
      ['Fevereiro', '52'],
      ['Março', '61'],
      ['Abril', '58'],
      ['Maio', '71'],
      ['Junho', '89'],
    ];
    const ws5 = XLSX.utils.aoa_to_sheet(entregasData);
    XLSX.utils.book_append_sheet(wb, ws5, 'Entregas Mensais');
    
    // Salvar arquivo
    XLSX.writeFile(wb, `relatorio-dashboard-${new Date().toISOString().split('T')[0]}.xlsx`);
  });
};
