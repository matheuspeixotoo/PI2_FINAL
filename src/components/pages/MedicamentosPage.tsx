import { useEffect, useState } from 'react';
import { Plus, Search, Edit, Trash2, AlertCircle, Eye, X } from 'lucide-react';
import { supabase } from '../../supabaseClient';

interface Medicamento {
  id: string;
  nome: string;
  principio_ativo: string;
  fabricante: string;
  dosagem: string;
  estoque_atual: number;
  estoque_minimo: number;
  categoria: string;
  observacoes: string;
}

export function MedicamentosPage() {
  const [showForm, setShowForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingMedicamento, setEditingMedicamento] = useState<Medicamento | null>(null);
  const [viewingMedicamento, setViewingMedicamento] = useState<Medicamento | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    nome: '',
    principio_ativo: '',
    fabricante: '',
    dosagem: '',
    estoque_atual: '',
    estoque_minimo: '',
    categoria: '',
    observacoes: '',
  });

  async function fetchMedicamentos() {
    setLoading(true);
    const { data, error } = await supabase.from('medicamentos').select('*');
    if (error) alert('Erro ao buscar: ' + error.message);
    setMedicamentos(data ?? []);
    setLoading(false);
  }

  useEffect(() => { fetchMedicamentos(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingMedicamento) {
      const { error } = await supabase.from('medicamentos').update({
        nome: formData.nome,
        principio_ativo: formData.principio_ativo,
        fabricante: formData.fabricante,
        dosagem: formData.dosagem,
        estoque_atual: Number(formData.estoque_atual),
        estoque_minimo: Number(formData.estoque_minimo),
        categoria: formData.categoria,
        observacoes: formData.observacoes,
      }).eq('id', editingMedicamento.id);

      if (error) return alert('Erro ao atualizar: ' + error.message);
      setEditingMedicamento(null);
    } else {
      const { error } = await supabase.from('medicamentos').insert([{
        nome: formData.nome,
        principio_ativo: formData.principio_ativo,
        fabricante: formData.fabricante,
        dosagem: formData.dosagem,
        estoque_atual: Number(formData.estoque_atual),
        estoque_minimo: Number(formData.estoque_minimo),
        categoria: formData.categoria,
        observacoes: formData.observacoes,
      }]);
      if (error) return alert('Erro ao cadastrar: ' + error.message);
    }

    setFormData({
      nome: '', principio_ativo: '', fabricante: '', dosagem: '',
      estoque_atual: '', estoque_minimo: '', categoria: '', observacoes: '',
    });
    setShowForm(false);
    fetchMedicamentos();
  };

  const handleEdit = (medicamento: Medicamento) => {
    setEditingMedicamento(medicamento);
    setFormData({
      nome: medicamento.nome,
      principio_ativo: medicamento.principio_ativo,
      fabricante: medicamento.fabricante,
      dosagem: medicamento.dosagem,
      estoque_atual: medicamento.estoque_atual?.toString() ?? '',
      estoque_minimo: medicamento.estoque_minimo?.toString() ?? '',
      categoria: medicamento.categoria,
      observacoes: medicamento.observacoes,
    });
    setShowForm(true);
  };

  const handleView = (medicamento: Medicamento) => {
    setViewingMedicamento(medicamento);
    setShowViewModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este medicamento?')) {
      const { error } = await supabase.from('medicamentos').delete().eq('id', id);
      if (error) alert('Erro ao excluir: ' + error.message);
      fetchMedicamentos();
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingMedicamento(null);
    setFormData({
      nome: '', principio_ativo: '', fabricante: '', dosagem: '',
      estoque_atual: '', estoque_minimo: '', categoria: '', observacoes: '',
    });
  };

  const filteredMedicamentos = medicamentos.filter((m) =>
    m.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (m.principio_ativo ?? '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.fabricante.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Medicamentos</h1>
          <p className="text-gray-600">Gerencie os medicamentos cadastrados no sistema</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Novo Medicamento
        </button>
      </div>

      {medicamentos.some((m) => m.estoque_atual < m.estoque_minimo) && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="text-yellow-900 mb-2">Atenção: Medicamentos com Estoque Baixo</h3>
              <ul className="text-yellow-800 space-y-1">
                {medicamentos.filter((m) => m.estoque_atual < m.estoque_minimo).map((m) => (
                  <li key={m.id}>
                    {m.nome} - Estoque atual: {m.estoque_atual} (Mínimo: {m.estoque_minimo})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-gray-900 mb-4">
            {editingMedicamento ? 'Editar Medicamento' : 'Cadastrar Novo Medicamento'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Nome Comercial</label>
              <input type="text" required value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nome do medicamento"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Princípio Ativo</label>
              <input type="text" required value={formData.principio_ativo}
                onChange={(e) => setFormData({ ...formData, principio_ativo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Princípio ativo"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Fabricante</label>
              <input type="text" required value={formData.fabricante}
                onChange={(e) => setFormData({ ...formData, fabricante: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nome do fabricante"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Dosagem</label>
              <input type="text" required value={formData.dosagem}
                onChange={(e) => setFormData({ ...formData, dosagem: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: 500mg"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Categoria</label>
              <select required value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione uma categoria</option>
                <option value="Analgésico">Analgésico</option>
                <option value="Anti-inflamatório">Anti-inflamatório</option>
                <option value="Antibiótico">Antibiótico</option>
                <option value="Antidiabético">Antidiabético</option>
                <option value="Anti-hipertensivo">Anti-hipertensivo</option>
                <option value="Protetor Gástrico">Protetor Gástrico</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Estoque Atual</label>
              <input type="number" required value={formData.estoque_atual}
                onChange={(e) => setFormData({ ...formData, estoque_atual: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Quantidade em estoque" min="0"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Estoque Mínimo</label>
              <input type="number" required value={formData.estoque_minimo}
                onChange={(e) => setFormData({ ...formData, estoque_minimo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Estoque mínimo" min="0"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Observações</label>
              <textarea value={formData.observacoes}
                onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Informações adicionais sobre o medicamento"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                {editingMedicamento ? 'Atualizar Medicamento' : 'Salvar Medicamento'}
              </button>
              <button type="button" onClick={handleCancelForm}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {showViewModal && viewingMedicamento && (
        <>
          <div className="fixed inset-0 bg-white/30 backdrop-blur-sm z-40" onClick={() => setShowViewModal(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-gray-900">Detalhes do Medicamento</h2>
                <button onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 mb-1">Nome Comercial</label>
                    <p className="text-gray-900">{viewingMedicamento.nome}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Princípio Ativo</label>
                    <p className="text-gray-900">{viewingMedicamento.principio_ativo}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Fabricante</label>
                    <p className="text-gray-900">{viewingMedicamento.fabricante}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Dosagem</label>
                    <p className="text-gray-900">{viewingMedicamento.dosagem}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Categoria</label>
                    <p className="text-gray-900">{viewingMedicamento.categoria}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Estoque Atual</label>
                    <p className={`${viewingMedicamento.estoque_atual < viewingMedicamento.estoque_minimo ? 'text-red-600' : 'text-green-600'}`}>
                      {viewingMedicamento.estoque_atual} unidades
                    </p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Estoque Mínimo</label>
                    <p className="text-gray-900">{viewingMedicamento.estoque_minimo} unidades</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Status</label>
                    <span className={`inline-block px-3 py-1 rounded-full 
                      ${viewingMedicamento.estoque_atual < viewingMedicamento.estoque_minimo
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'}`}>
                      {viewingMedicamento.estoque_atual < viewingMedicamento.estoque_minimo
                        ? 'Estoque Crítico'
                        : 'Estoque Normal'}
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-500 mb-1">Observações</label>
                    <p className="text-gray-900">{viewingMedicamento.observacoes || 'Nenhuma observação registrada'}</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setShowViewModal(false)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nome, princípio ativo ou fabricante..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Nome</th>
                <th className="px-6 py-3 text-left text-gray-600">Princípio Ativo</th>
                <th className="px-6 py-3 text-left text-gray-600">Fabricante</th>
                <th className="px-6 py-3 text-left text-gray-600">Dosagem</th>
                <th className="px-6 py-3 text-left text-gray-600">Estoque</th>
                <th className="px-6 py-3 text-left text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-6 text-center text-gray-400">Carregando...</td>
                </tr>
              ) : filteredMedicamentos.map((medicamento) => (
                <tr key={medicamento.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{medicamento.nome}</td>
                  <td className="px-6 py-4 text-gray-600">{medicamento.principio_ativo}</td>
                  <td className="px-6 py-4 text-gray-600">{medicamento.fabricante}</td>
                  <td className="px-6 py-4 text-gray-600">{medicamento.dosagem}</td>
                  <td className="px-6 py-4">
                    <span className={`
                      px-3 py-1 rounded-full 
                      ${medicamento.estoque_atual < medicamento.estoque_minimo
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                      }`
                    }>
                      {medicamento.estoque_atual} unidades
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleView(medicamento)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Ver detalhes">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleEdit(medicamento)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" title="Editar">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(medicamento.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Excluir">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
