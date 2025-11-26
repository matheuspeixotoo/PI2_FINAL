import { Users, Pill, Truck, TrendingUp, Trophy, AlertTriangle, CheckCircle, Clock, AlertCircle, TrendingDown, Calendar, MapPin, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';
import { exportToPDF, exportToExcel } from '../../utils/exportReports';
import { useDarkMode } from '../../contexts/DarkModeContext';

export function DashboardPage() {
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const { isDarkMode } = useDarkMode();

  // Mock data para os cards principais
  const stats = [
    { label: 'Total de Clientes', value: '248', icon: Users, color: 'bg-blue-500' },
    { label: 'Medicamentos Cadastrados', value: '142', icon: Pill, color: 'bg-green-500' },
    { label: 'Entregas este Mês', value: '89', icon: Truck, color: 'bg-purple-500' },
    { label: 'Taxa de Sucesso', value: '97%', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  // Métricas de Urgência e Tempo
  const urgencyStats = [
    { label: 'Entregas Atrasadas', value: '3', icon: AlertCircle, color: 'bg-red-500', trend: 'critical' },
    { label: 'Agendadas Hoje', value: '12', icon: Calendar, color: 'bg-blue-500', trend: 'normal' },
    { label: 'Próximos 3 Dias', value: '24', icon: Clock, color: 'bg-yellow-500', trend: 'normal' },
    { label: 'Tempo Médio Entrega', value: '2.4h', icon: TrendingUp, color: 'bg-green-500', trend: 'good' },
  ];

  // Alertas Críticos com detalhes
  const criticalAlerts = [
    { 
      tipo: 'Medicamentos Vencendo', 
      quantidade: 6, 
      descricao: 'Vencimento nos próximos 30 dias', 
      cor: 'purple',
      detalhes: [
        { nome: 'Amoxicilina 500mg - Lote A123', vencimento: '05/12/2025', dias: 9 },
        { nome: 'Paracetamol 750mg - Lote B456', vencimento: '12/12/2025', dias: 16 },
        { nome: 'Dipirona 1g - Lote C789', vencimento: '18/12/2025', dias: 22 },
        { nome: 'Ibuprofeno 400mg - Lote D012', vencimento: '20/12/2025', dias: 24 },
        { nome: 'Omeprazol 20mg - Lote E345', vencimento: '24/12/2025', dias: 28 },
        { nome: 'Losartana 50mg - Lote F678', vencimento: '26/12/2025', dias: 30 },
      ]
    },
    { 
      tipo: 'Medicamentos Críticos', 
      quantidade: 4, 
      descricao: 'Estoque abaixo do mínimo', 
      cor: 'red',
      detalhes: [
        { nome: 'Amoxicilina', estoqueAtual: 30, estoqueMinimo: 40, deficit: 10 },
        { nome: 'Azitromicina', estoqueAtual: 18, estoqueMinimo: 30, deficit: 12 },
        { nome: 'Metformina', estoqueAtual: 22, estoqueMinimo: 45, deficit: 23 },
        { nome: 'Atenolol', estoqueAtual: 15, estoqueMinimo: 35, deficit: 20 },
      ]
    },
    { 
      tipo: 'Entregas Pendentes >5 dias', 
      quantidade: 2, 
      descricao: 'Requerem atenção urgente', 
      cor: 'orange',
      detalhes: [
        { cliente: 'Roberto Lima', medicamento: 'Losartana 50mg', dias: 7, data: '19/11/2025' },
        { cliente: 'Julia Ferreira', medicamento: 'Metformina 850mg', dias: 6, data: '20/11/2025' },
      ]
    },
    { 
      tipo: 'Clientes Inativos >90 dias', 
      quantidade: 7, 
      descricao: 'Potencial reengajamento', 
      cor: 'yellow',
      detalhes: [
        { nome: 'Carlos Mendes', ultimaEntrega: '15/08/2025', dias: 103 },
        { nome: 'Patricia Rocha', ultimaEntrega: '22/08/2025', dias: 96 },
        { nome: 'Ricardo Alves', ultimaEntrega: '28/08/2025', dias: 90 },
        { nome: 'Fernanda Costa', ultimaEntrega: '10/08/2025', dias: 108 },
        { nome: 'Marcos Silva', ultimaEntrega: '05/08/2025', dias: 113 },
        { nome: 'Luciana Santos', ultimaEntrega: '18/08/2025', dias: 100 },
        { nome: 'Paulo Oliveira', ultimaEntrega: '25/08/2025', dias: 93 },
      ]
    },
  ];

  const toggleAlert = (index: number) => {
    setSelectedAlert(selectedAlert === index ? null : index);
  };

  const getCorClass = (cor: string) => {
    switch(cor) {
      case 'purple': return { border: 'border-purple-500', bg: 'bg-purple-100', text: 'text-purple-800' };
      case 'red': return { border: 'border-red-500', bg: 'bg-red-100', text: 'text-red-800' };
      case 'orange': return { border: 'border-orange-500', bg: 'bg-orange-100', text: 'text-orange-800' };
      case 'yellow': return { border: 'border-yellow-500', bg: 'bg-yellow-100', text: 'text-yellow-800' };
      default: return { border: 'border-gray-500', bg: 'bg-gray-100', text: 'text-gray-800' };
    }
  };

  // Métricas de Performance
  const performanceMetrics = [
    { label: 'Taxa no Prazo', value: '94%', change: '+2%', positive: true },
    { label: 'Taxa de Reentregas', value: '3%', change: '-1%', positive: true },
    { label: 'Satisfação (NPS)', value: '8.7/10', change: '+0.3', positive: true },
    { label: 'Taxa de Cancelamento', value: '2%', change: '0%', positive: true },
  ];

  // Comparativo Mensal
  const comparativoMensal = {
    mesAtual: 89,
    mesAnterior: 71,
    crescimento: '+25%',
    positivo: true,
  };

  // Mock data para gráficos
  const entregasPorMes = [
    { mes: 'Jan', entregas: 45 },
    { mes: 'Fev', entregas: 52 },
    { mes: 'Mar', entregas: 61 },
    { mes: 'Abr', entregas: 58 },
    { mes: 'Mai', entregas: 71 },
    { mes: 'Jun', entregas: 89 },
  ];

  const medicamentosMaisEntregues = [
    { nome: 'Paracetamol', quantidade: 156 },
    { nome: 'Ibuprofeno', quantidade: 134 },
    { nome: 'Amoxicilina', quantidade: 98 },
    { nome: 'Dipirona', quantidade: 87 },
    { nome: 'Omeprazol', quantidade: 76 },
  ];

  // Horários de Pico
  const horariosPico = [
    { horario: '8h-10h', entregas: 23 },
    { horario: '10h-12h', entregas: 18 },
    { horario: '12h-14h', entregas: 12 },
    { horario: '14h-16h', entregas: 28 },
    { horario: '16h-18h', entregas: 8 },
  ];

  // Dias da Semana
  const diasSemana = [
    { dia: 'Seg', entregas: 15 },
    { dia: 'Ter', entregas: 18 },
    { dia: 'Qua', entregas: 12 },
    { dia: 'Qui', entregas: 16 },
    { dia: 'Sex', entregas: 14 },
    { dia: 'Sáb', entregas: 10 },
    { dia: 'Dom', entregas: 4 },
  ];

  // Regiões com Mais Entregas
  const regioesMaisEntregas = [
    { regiao: 'Zona Sul', entregas: 45, tempoMedio: '1.8h' },
    { regiao: 'Centro', entregas: 38, tempoMedio: '2.1h' },
    { regiao: 'Zona Oeste', entregas: 32, tempoMedio: '2.7h' },
    { regiao: 'Zona Norte', entregas: 28, tempoMedio: '3.2h' },
    { regiao: 'Zona Leste', entregas: 24, tempoMedio: '3.5h' },
  ];

  // Status de Entregas (para gráfico de pizza)
  const statusEntregas = [
    { name: 'Entregue', value: 86, color: '#10b981' },
    { name: 'Em Trânsito', value: 8, color: '#3b82f6' },
    { name: 'Pendente', value: 4, color: '#f59e0b' },
    { name: 'Cancelada', value: 2, color: '#ef4444' },
  ];

  // Ranking de clientes frequentes
  const clientesFrequentes = [
    { nome: 'Maria Silva', entregas: 23, ultimaEntrega: '25/11/2025' },
    { nome: 'João Santos', entregas: 19, ultimaEntrega: '24/11/2025' },
    { nome: 'Ana Costa', entregas: 17, ultimaEntrega: '26/11/2025' },
    { nome: 'Pedro Oliveira', entregas: 15, ultimaEntrega: '23/11/2025' },
    { nome: 'Carla Souza', entregas: 14, ultimaEntrega: '25/11/2025' },
    { nome: 'Roberto Lima', entregas: 12, ultimaEntrega: '22/11/2025' },
    { nome: 'Julia Ferreira', entregas: 11, ultimaEntrega: '26/11/2025' },
    { nome: 'Fernando Dias', entregas: 10, ultimaEntrega: '21/11/2025' },
  ];

  // Medicamentos por status de estoque
  const medicamentosEstoqueBom = [
    { nome: 'Paracetamol', estoque: 150, estoqueMinimo: 50, porcentagem: 300 },
    { nome: 'Ibuprofeno', estoque: 120, estoqueMinimo: 50, porcentagem: 240 },
    { nome: 'Dipirona', estoque: 95, estoqueMinimo: 40, porcentagem: 237 },
    { nome: 'Losartana', estoque: 88, estoqueMinimo: 35, porcentagem: 251 },
  ];

  const medicamentosEstoqueCritico = [
    { nome: 'Amoxicilina', estoque: 30, estoqueMinimo: 40, porcentagem: 75 },
    { nome: 'Azitromicina', estoque: 18, estoqueMinimo: 30, porcentagem: 60 },
    { nome: 'Metformina', estoque: 22, estoqueMinimo: 45, porcentagem: 49 },
    { nome: 'Atenolol', estoque: 15, estoqueMinimo: 35, porcentagem: 43 },
  ];

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Visão geral do sistema de entregas</p>
        </div>
        
        {/* Botão de Exportar */}
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FileDown className="w-5 h-5" />
            Exportar Relatório
          </button>
          
          {/* Menu de Exportação */}
          {showExportMenu && (
            <>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <button
                  onClick={() => {
                    exportToPDF();
                    setShowExportMenu(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 rounded-t-lg transition-colors"
                >
                  <FileDown className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="text-gray-900">Exportar PDF</p>
                    <p className="text-gray-500">Relatório completo</p>
                  </div>
                </button>
                <button
                  onClick={() => {
                    exportToExcel();
                    setShowExportMenu(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 rounded-b-lg border-t border-gray-200 transition-colors"
                >
                  <FileDown className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-gray-900">Exportar Excel</p>
                    <p className="text-gray-500">Planilha com dados</p>
                  </div>
                </button>
              </div>
              {/* Backdrop para fechar o menu */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowExportMenu(false)}
              />
            </>
          )}
        </div>
      </div>

      {/* Cards de Estatísticas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">{stat.label}</p>
                <p className="text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alertas Críticos */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-6 mb-6">
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-red-600 mt-1" />
          <div>
            <h2 className="text-gray-900 mb-1">Alertas Críticos</h2>
            <p className="text-gray-600">Itens que requerem atenção imediata - Clique para expandir</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {criticalAlerts.map((alert, index) => {
            const corClasses = getCorClass(alert.cor);
            const isExpanded = selectedAlert === index;
            return (
              <div
                key={index}
                className={`bg-white border-l-4 ${corClasses.border} rounded-lg overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'relative z-50 shadow-2xl' : 'shadow'
                }`}
                style={isExpanded ? {
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '90%',
                  maxWidth: '500px',
                  maxHeight: '80vh'
                } : undefined}
              >
                <button
                  onClick={() => toggleAlert(index)}
                  className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-gray-900">{alert.tipo}</p>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full ${corClasses.bg} ${corClasses.text}`}>
                        {alert.quantidade}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </div>
                  </div>
                  <p className="text-gray-600">{alert.descricao}</p>
                </button>
                
                {isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50 p-4 overflow-y-auto" style={{ maxHeight: 'calc(80vh - 120px)' }}>
                    <ul className="space-y-2">
                      {alert.detalhes.map((detalhe, i) => (
                        <li key={i} className="bg-white rounded p-3 shadow-sm">
                          <div className="text-gray-900">
                            {alert.cor === 'purple' && (
                              <>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-medium">{detalhe.nome}</span>
                                  <span className={`text-sm px-2 py-1 rounded ${
                                    detalhe.dias <= 10 ? 'bg-red-100 text-red-700' :
                                    detalhe.dias <= 20 ? 'bg-orange-100 text-orange-700' :
                                    'bg-yellow-100 text-yellow-700'
                                  }`}>
                                    {detalhe.dias} dias
                                  </span>
                                </div>
                                <p className="text-gray-600">Vencimento: {detalhe.vencimento}</p>
                              </>
                            )}
                            {alert.cor === 'red' && (
                              <>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-medium">{detalhe.nome}</span>
                                  <span className="text-red-600">-{detalhe.deficit} un.</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                  <span>Atual: {detalhe.estoqueAtual}</span>
                                  <span>Mínimo: {detalhe.estoqueMinimo}</span>
                                </div>
                              </>
                            )}
                            {alert.cor === 'orange' && (
                              <>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-medium">{detalhe.cliente}</span>
                                  <span className="text-orange-600">{detalhe.dias} dias</span>
                                </div>
                                <p className="text-gray-600">{detalhe.medicamento}</p>
                                <p className="text-gray-500">Agendada: {detalhe.data}</p>
                              </>
                            )}
                            {alert.cor === 'yellow' && (
                              <>
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-medium">{detalhe.nome}</span>
                                  <span className="text-yellow-700">{detalhe.dias} dias</span>
                                </div>
                                <p className="text-gray-600">Última entrega: {detalhe.ultimaEntrega}</p>
                              </>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Backdrop quando algum card está expandido */}
        {selectedAlert !== null && (
          <div 
            className="fixed inset-0 bg-white/30 backdrop-blur-sm z-40"
            onClick={() => setSelectedAlert(null)}
          />
        )}
      </div>

      {/* Métricas de Urgência e Tempo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {urgencyStats.map((stat, index) => (
          <div key={index} className={`bg-white rounded-lg shadow p-6 ${
            stat.trend === 'critical' ? 'border-l-4 border-red-500' : ''
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">{stat.label}</p>
                <p className={`${
                  stat.trend === 'critical' ? 'text-red-600' : 'text-gray-900'
                }`}>{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparativo Mensal e Métricas de Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Comparativo Mensal */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-900 mb-4">Comparativo Mensal</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Mês Atual</span>
              <span className="text-gray-900">{comparativoMensal.mesAtual} entregas</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Mês Anterior</span>
              <span className="text-gray-600">{comparativoMensal.mesAnterior} entregas</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-900">Crescimento</span>
                <div className="flex items-center gap-2">
                  {comparativoMensal.positivo ? (
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                  <span className={comparativoMensal.positivo ? 'text-green-600' : 'text-red-600'}>
                    {comparativoMensal.crescimento}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Métricas de Performance */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-900 mb-4">Métricas de Performance</h2>
          <div className="grid grid-cols-2 gap-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2">{metric.label}</p>
                <div className="flex items-center justify-between">
                  <p className="text-gray-900">{metric.value}</p>
                  <span className={`flex items-center gap-1 ${
                    metric.positive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.positive ? '↑' : '↓'} {metric.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gráficos Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Entregas por Mês */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-900 mb-4">Entregas por Mês</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={entregasPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="entregas" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status de Entregas (Pizza) */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-900 mb-4">Distribuição por Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusEntregas}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusEntregas.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Análises Temporais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Horários de Pico */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-900 mb-4">Horários de Pico</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={horariosPico}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="horario" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="entregas" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Dias da Semana */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-gray-900 mb-4">Entregas por Dia da Semana</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={diasSemana}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dia" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="entregas" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Medicamentos Mais Entregues */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-gray-900 mb-4">Medicamentos Mais Entregues</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={medicamentosMaisEntregues}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nome" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="quantidade" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Regiões com Mais Entregas */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="w-6 h-6 text-blue-600" />
          <h2 className="text-gray-900">Regiões com Mais Entregas</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Região</th>
                <th className="px-6 py-3 text-left text-gray-600">Entregas</th>
                <th className="px-6 py-3 text-left text-gray-600">Tempo Médio</th>
                <th className="px-6 py-3 text-left text-gray-600">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {regioesMaisEntregas.map((regiao, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{regiao.regiao}</td>
                  <td className="px-6 py-4 text-gray-600">{regiao.entregas}</td>
                  <td className="px-6 py-4 text-gray-600">{regiao.tempoMedio}</td>
                  <td className="px-6 py-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[150px]">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(regiao.entregas / 45) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ranking de Clientes Frequentes e Status de Estoque */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Ranking de Clientes Frequentes */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200 flex items-center gap-3">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <h2 className="text-gray-900">Top Clientes</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {clientesFrequentes.slice(0, 8).map((cliente, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                    index === 0 ? 'bg-yellow-100 text-yellow-700' :
                    index === 1 ? 'bg-gray-100 text-gray-700' :
                    index === 2 ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-50 text-blue-600'
                  }`}>
                    <span className="font-semibold">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">{cliente.nome}</p>
                    <p className="text-gray-500">{cliente.entregas} entregas</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500">Última:</p>
                    <p className="text-gray-600">{cliente.ultimaEntrega}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status de Estoque */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Status de Estoque de Medicamentos</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Estoque Bom */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h3 className="text-gray-900">Estoque Bom</h3>
                </div>
                <div className="space-y-3">
                  {medicamentosEstoqueBom.map((medicamento, index) => (
                    <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-gray-900">{medicamento.nome}</p>
                        <span className="px-2 py-1 bg-green-600 text-white rounded">
                          {medicamento.estoque}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-green-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: '100%' }}
                          />
                        </div>
                        <span className="text-green-700">{medicamento.porcentagem}%</span>
                      </div>
                      <p className="text-gray-600 mt-1">Mínimo: {medicamento.estoqueMinimo}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Estoque Crítico */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <h3 className="text-gray-900">Estoque Crítico</h3>
                </div>
                <div className="space-y-3">
                  {medicamentosEstoqueCritico.map((medicamento, index) => (
                    <div key={index} className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-gray-900">{medicamento.nome}</p>
                        <span className="px-2 py-1 bg-red-600 text-white rounded">
                          {medicamento.estoque}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-red-200 rounded-full h-2">
                          <div
                            className="bg-red-600 h-2 rounded-full"
                            style={{ width: `${medicamento.porcentagem}%` }}
                          />
                        </div>
                        <span className="text-red-700">{medicamento.porcentagem}%</span>
                      </div>
                      <p className="text-gray-600 mt-1">Mínimo: {medicamento.estoqueMinimo}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Entregas Recentes */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-gray-900">Entregas Recentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Cliente</th>
                <th className="px-6 py-3 text-left text-gray-600">Medicamento</th>
                <th className="px-6 py-3 text-left text-gray-600">Data</th>
                <th className="px-6 py-3 text-left text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {[
                { cliente: 'Maria Silva', medicamento: 'Paracetamol 500mg', data: '25/11/2025', status: 'Entregue' },
                { cliente: 'João Santos', medicamento: 'Ibuprofeno 600mg', data: '25/11/2025', status: 'Entregue' },
                { cliente: 'Ana Costa', medicamento: 'Amoxicilina 500mg', data: '24/11/2025', status: 'Pendente' },
                { cliente: 'Pedro Oliveira', medicamento: 'Dipirona 1g', data: '24/11/2025', status: 'Entregue' },
                { cliente: 'Carla Souza', medicamento: 'Omeprazol 20mg', data: '23/11/2025', status: 'Entregue' },
              ].map((entrega, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{entrega.cliente}</td>
                  <td className="px-6 py-4 text-gray-600">{entrega.medicamento}</td>
                  <td className="px-6 py-4 text-gray-600">{entrega.data}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full ${
                        entrega.status === 'Entregue'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {entrega.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}