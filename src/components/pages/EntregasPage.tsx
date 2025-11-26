import { useEffect, useState } from 'react';
import { Plus, Search, Edit, Trash2, Calendar, Filter } from 'lucide-react';
import { dateToISO, dateFromISO } from '../../utils/masks';
import { supabase } from '../../supabaseClient';

type StatusEntrega = 'Pendente' | 'Em Trânsito' | 'Entregue' | 'Cancelada';

interface Entrega {
  id: string;
  cliente_id: string;
  medicamento_id: string;
  data_entrega: string; // YYYY-MM-DD
  horario: string;
  status: StatusEntrega;
  observacoes: string;
  // campos derivados para exibir
  cliente_nome?: string;
  medicamento_nome?: string;
  endereco?: string;
}

interface Cliente {
  id: string;
  nome: string;
  endereco: string;
}

interface Medicamento {
  id: string;
  nome: string;
  dosagem: string;
}

export function EntregasPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingEntrega, setEditingEntrega] = useState<Entrega | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');

  const [entregas, setEntregas] = useState<Entrega[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [medicamentos, setMedicamentos] = useState<Medicamento[]>([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    cliente_id: '',
    medicamento_id: '',
    endereco: '',
    data: '',
    horario: '',
    observacoes: '',
  });

  async function fetchData() {
    setLoading(true);

    const [{ data: clientesData }, { data: medsData }, { data: entregasData }] =
      await Promise.all([
        supabase.from('clientes').select('id, nome, endereco'),
        supabase.from('medicamentos').select('id, nome, dosagem'),
        supabase.from('entregas').select('*'),
      ]);

    setClientes(clientesData ?? []);
    setMedicamentos(medsData ?? []);

    const entregasDecoradas: Entrega[] = (entregasData ?? []).map((e: any) => {
      const cliente = clientesData?.find((c) => c.id === e.cliente_id);
      const med = medsData?.find((m) => m.id === e.medicamento_id);
      return {
        ...e,
        data_entrega: e.data_entrega,
        cliente_nome: cliente?.nome,
        medicamento_nome: med ? `${med.nome}` : undefined,
        endereco: cliente?.endereco,
      };
    });

    setEntregas(entregasDecoradas);
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.cliente_id || !formData.medicamento_id) {
      alert('Selecione um cliente e um medicamento');
      return;
    }

    if (editingEntrega) {
      const { error } = await supabase.from('entregas').update({
        cliente_id: formData.cliente_id,
        medicamento_id: formData.medicamento_id,
        data_entrega: formData.data,
        status: editingEntrega.status,
        quantidade: 1,
        observacoes: formData.observacoes,
      }).eq('id', editingEntrega.id);

      if (error) {
        alert('Erro ao atualizar entrega: ' + error.message);
        return;
      }
      setEditingEntrega(null);
    } else {
      const { error } = await supabase.from('entregas').insert([{
        cliente_id: formData.cliente_id,
        medicamento_id: formData.medicamento_id,
        data_entrega: formData.data,
        status: 'Pendente' as StatusEntrega,
        quantidade: 1,
        observacoes: formData.observacoes,
      }]);

      if (error) {
        alert('Erro ao cadastrar entrega: ' + error.message);
        return;
      }
    }

    setFormData({
      cliente_id: '',
      medicamento_id: '',
      endereco: '',
      data: '',
      horario: '',
      observacoes: '',
    });
    setShowForm(false);
    fetchData();
  };

  const handleEdit = (entrega: Entrega) => {
    setEditingEntrega(entrega);
    setFormData({
      cliente_id: entrega.cliente_id,
      medicamento_id: entrega.medicamento_id,
      endereco: entrega.endereco || '',
      data: entrega.data_entrega, // YYYY-MM-DD
      horario: entrega.hor
