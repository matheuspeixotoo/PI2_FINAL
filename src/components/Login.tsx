import { useState } from 'react';
import { Lock, User, UserPlus, X } from 'lucide-react';
import { maskCPF } from '../utils/masks';

interface LoginProps {
  onLogin: () => void;
}

interface Usuario {
  nomeCompleto: string;
  usuario: string;
  codigoFuncionario: string;
  cpf: string;
  email: string;
  senha: string;
}

export function Login({ onLogin }: LoginProps) {
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showCadastro, setShowCadastro] = useState(false);
  
  const [cadastroData, setCadastroData] = useState({
    nomeCompleto: '',
    usuario: '',
    codigoFuncionario: '',
    cpf: '',
    email: '',
    senha: '',
    confirmarSenha: '',
  });

  const [usuarios, setUsuarios] = useState<Usuario[]>([
    {
      nomeCompleto: 'Admin Sistema',
      usuario: 'admin',
      codigoFuncionario: '001',
      cpf: '123.456.789-00',
      email: 'admin@kurama.com',
      senha: '123456',
    }
  ]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginIdentifier || !password) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    const usuario = usuarios.find(
      u => (u.email === loginIdentifier || u.usuario === loginIdentifier) && u.senha === password
    );

    if (usuario) {
      onLogin();
    } else {
      setError('Email/usuário ou senha inválidos');
    }
  };

  const handleCadastro = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!cadastroData.nomeCompleto || !cadastroData.usuario || !cadastroData.codigoFuncionario ||
        !cadastroData.cpf || !cadastroData.email || !cadastroData.senha || !cadastroData.confirmarSenha) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    if (!cadastroData.email.includes('@')) {
      setError('Email inválido');
      return;
    }

    if (cadastroData.senha.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    if (cadastroData.senha !== cadastroData.confirmarSenha) {
      setError('As senhas não coincidem');
      return;
    }

    if (usuarios.some(u => u.email === cadastroData.email)) {
      setError('Este email já está cadastrado');
      return;
    }

    if (usuarios.some(u => u.usuario === cadastroData.usuario)) {
      setError('Este nome de usuário já está em uso');
      return;
    }

    const novoUsuario: Usuario = {
      nomeCompleto: cadastroData.nomeCompleto,
      usuario: cadastroData.usuario,
      codigoFuncionario: cadastroData.codigoFuncionario,
      cpf: cadastroData.cpf,
      email: cadastroData.email,
      senha: cadastroData.senha,
    };

    setUsuarios([...usuarios, novoUsuario]);
    
    setCadastroData({
      nomeCompleto: '',
      usuario: '',
      codigoFuncionario: '',
      cpf: '',
      email: '',
      senha: '',
      confirmarSenha: '',
    });
    setShowCadastro(false);
    setError('');
    alert('Cadastro realizado com sucesso! Faça login para continuar.');
  };

  const handleCPFChange = (value: string) => {
    const maskedCPF = maskCPF(value);
    setCadastroData({ ...cadastroData, cpf: maskedCPF });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">Kurama</h1>
          <p className="text-gray-600">Gestão de Medicamentos e Entregas</p>
        </div>

        {!showCadastro ? (
          <>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="loginIdentifier" className="block text-gray-700 mb-2">
                  Email ou Usuário
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="loginIdentifier"
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="seu@email.com ou usuário"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-gray-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Entrar
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setShowCadastro(true)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors mx-auto"
              >
                <UserPlus className="w-5 h-5" />
                Criar nova conta
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-gray-900">Cadastro de Usuário</h2>
              <button
                onClick={() => {
                  setShowCadastro(false);
                  setError('');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleCadastro} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Nome Completo</label>
                <input
                  type="text"
                  required
                  value={cadastroData.nomeCompleto}
                  onChange={(e) => setCadastroData({ ...cadastroData, nomeCompleto: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Usuário</label>
                <input
                  type="text"
                  required
                  value={cadastroData.usuario}
                  onChange={(e) => setCadastroData({ ...cadastroData, usuario: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="nome.usuario"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Código de Funcionário</label>
                <input
                  type="text"
                  required
                  value={cadastroData.codigoFuncionario}
                  onChange={(e) => setCadastroData({ ...cadastroData, codigoFuncionario: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="000"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">CPF</label>
                <input
                  type="text"
                  required
                  value={cadastroData.cpf}
                  onChange={(e) => handleCPFChange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="000.000.000-00"
                  maxLength={14}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">E-mail</label>
                <input
                  type="email"
                  required
                  value={cadastroData.email}
                  onChange={(e) => setCadastroData({ ...cadastroData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Senha</label>
                <input
                  type="password"
                  required
                  value={cadastroData.senha}
                  onChange={(e) => setCadastroData({ ...cadastroData, senha: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Confirmar Senha</label>
                <input
                  type="password"
                  required
                  value={cadastroData.confirmarSenha}
                  onChange={(e) => setCadastroData({ ...cadastroData, confirmarSenha: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Digite a senha novamente"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Cadastrar
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
