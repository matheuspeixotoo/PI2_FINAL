import { useEffect, useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye, X } from 'lucide-react';
import { maskCPF, maskDate, maskPhone } from '../../utils/masks';
import { supabase } from '../../supabaseClient';

interface Cliente {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  endereco: string;
  email: string;
  data_nascimento: string;
  observacoes: string;
}

export function ClientesPage() {
  const [showForm, setShowForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);
  const [viewingCliente, setViewingCliente] = useState<Cliente | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    telefone: '',
    endereco: '',
    email: '',
    dataNascimento: '',
    observacoes: '',
  });

  // Carregar clientes do Supabase ao abrir a tela
  async function fetchClientes() {
    setLoading(true);
    const { data, error } = await supabase.from('clientes').select('*');
    if (error) alert('Erro ao buscar clientes: ' + error.message);
    setClientes(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    fetchClientes();
  }, []);

  // CADASTRAR/EDITAR
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Se editar
    if (editingCliente) {
      const { error } = await supabase
        .from('clientes')
        .update({
          nome: formData.nome,
          cpf: formData.cpf,
          telefone: formData.telefone,
          endereco: formData.endereco,
          email: formData.email,
          data_nascimento: formData.dataNascimento,
          observacoes: formData.observacoes,
        })
        .eq('id', editingCliente.id);

      if (error) {
        alert('Erro ao atualizar: ' + error.message);
        return;
      }
      setEditingCliente(null);
    } else {
      // Novo cadastro
      const { error } = await supabase
        .from('clientes')
        .insert([{
          nome: formData.nome,
          cpf: formData.cpf,
          telefone: formData.telefone,
          endereco: formData.endereco,
          email: formData.email,
          data_nascimento: formData.dataNascimento,
          observacoes: formData.observacoes,
        }]);
      if (error) {
        alert('Erro ao cadastrar: ' + error.message);
        return;
      }
    }

    setFormData({ nome: '', cpf: '', telefone: '', endereco: '', email: '', dataNascimento: '', observacoes: '' });
    setShowForm(false);
    fetchClientes();
  };

  // EDITAR
  const handleEdit = (cliente: Cliente) => {
    setEditingCliente(cliente);
    setFormData({
      nome: cliente.nome,
      cpf: cliente.cpf,
      telefone: cliente.telefone,
      endereco: cliente.endereco,
      email: cliente.email,
      dataNascimento: cliente.data_nascimento || '',
      observacoes: cliente.observacoes,
    });
    setShowForm(true);
  };

  // VER DETALHES
  const handleView = (cliente: Cliente) => {
    setViewingCliente(cliente);
    setShowViewModal(true);
  };

  // EXCLUIR
  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      const { error } = await supabase.from('clientes').delete().eq('id', id);
      if (error) alert('Erro ao excluir: ' + error.message);
      fetchClientes();
    }
  };

  // CANCELAR FORM
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingCliente(null);
    setFormData({ nome: '', cpf: '', telefone: '', endereco: '', email: '', dataNascimento: '', observacoes: '' });
  };

  const filteredClientes = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.cpf.includes(searchTerm) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Clientes</h1>
          <p className="text-gray-600">Gerencie os clientes cadastrados no sistema</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          Novo Cliente
        </button>
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-gray-900 mb-4">
            {editingCliente ? 'Editar Cliente' : 'Cadastrar Novo Cliente'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Campos, mantenha seus handlers de masking e campos */}
            <div>
              <label className="block text-gray-700 mb-2">Nome Completo</label>
              <input type="text" required value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nome completo do cliente"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">CPF</label>
              <input type="text" required value={formData.cpf}
                onChange={(e) => setFormData({ ...formData, cpf: maskCPF(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="000.000.000-00" maxLength={14}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Data de Nascimento</label>
              <input
                type="text" required value={formData.dataNascimento}
                onChange={(e) => setFormData({ ...formData, dataNascimento: maskDate(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="DD/MM/AAAA" maxLength={10}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Telefone</label>
              <input
                type="text" required value={formData.telefone}
                onChange={(e) => setFormData({ ...formData, telefone: maskPhone(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="(00) 00000-0000" maxLength={15}
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input type="email" required value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="cliente@email.com"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Endereço Completo</label>
              <input type="text" required value={formData.endereco}
                onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Rua, número, bairro, cidade, estado"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Observações</label>
              <textarea value={formData.observacoes}
                onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Informações adicionais sobre o cliente"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                {editingCliente ? 'Atualizar Cliente' : 'Salvar Cliente'}
              </button>
              <button type="button" onClick={handleCancelForm}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Visualização */}
      {showViewModal && viewingCliente && (
        <>
          <div
            className="fixed inset-0 bg-white/30 backdrop-blur-sm z-40"
            onClick={() => setShowViewModal(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-gray-900">Detalhes do Cliente</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 mb-1">Nome Completo</label>
                    <p className="text-gray-900">{viewingCliente.nome}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">CPF</label>
                    <p className="text-gray-900">{viewingCliente.cpf}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Data de Nascimento</label>
                    <p className="text-gray-900">{viewingCliente.data_nascimento}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Telefone</label>
                    <p className="text-gray-900">{viewingCliente.telefone}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Email</label>
                    <p className="text-gray-900">{viewingCliente.email}</p>
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Endereço</label>
                    <p className="text-gray-900">{viewingCliente.endereco}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-500 mb-1">Observações</label>
                    <p className="text-gray-900">{viewingCliente.observacoes || 'Nenhuma observação registrada'}</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setShowViewModal(false)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Tabela de clientes */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nome, CPF ou email..."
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
                <th className="px-6 py-3 text-left text-gray-600">CPF</th>
                <th className="px-6 py-3 text-left text-gray-600">Telefone</th>
                <th className="px-6 py-3 text-left text-gray-600">Email</th>
                <th className="px-6 py-3 text-left text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-6 text-center text-gray-400">Carregando...</td></tr>
              ) : filteredClientes.map((cliente) => (
                <tr key={cliente.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{cliente.nome}</td>
                  <td className="px-6 py-4 text-gray-600">{cliente.cpf}</td>
                  <td className="px-6 py-4 text-gray-600">{cliente.telefone}</td>
                  <td className="px-6 py-4 text-gray-600">{cliente.email}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleView(cliente)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Ver detalhes"
                      ><Eye className="w-4 h-4" /></button>
                      <button
                        onClick={() => handleEdit(cliente)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Editar"
                      ><Edit className="w-4 h-4" /></button>
                      <button
                        onClick={() => handleDelete(cliente.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Excluir"
                      ><Trash2 className="w-4 h-4" /></button>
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
