import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { ArrowLeft, BarChart3, TrendingUp, Users, Target, TrendingDown, Calendar, UserCheck, Percent, Settings, Calculator, Award, AlertTriangle, Lightbulb, Plus } from 'lucide-react'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  
  // Estados para o módulo de vendas
  const [clientesAtuais, setClientesAtuais] = useState(730)
  const metaFinal = 3000
  const [eventosRealizados, setEventosRealizados] = useState(8)
  const [leadsCapturados, setLeadsCapturados] = useState(240)
  const [conversaoLeads, setConversaoLeads] = useState(30)

  // Estados para controle de eventos
  const [eventosPorMes, setEventosPorMes] = useState(12)
  const [vendasDiretasPorEvento, setVendasDiretasPorEvento] = useState(10)
  const [leadsPorEvento, setLeadsPorEvento] = useState(30)
  const [conversaoEventos, setConversaoEventos] = useState(30)

  // Estados para vendedores
  const [vendedores, setVendedores] = useState([
    { id: 1, nome: 'João Silva', leadsCapturados: 45, conversao: 35, vendasRealizadas: 16, observacoes: 'Excelente performance em eventos' },
    { id: 2, nome: 'Maria Santos', leadsCapturados: 38, conversao: 28, vendasRealizadas: 11, observacoes: 'Foco em follow-up' },
    { id: 3, nome: 'Pedro Costa', leadsCapturados: 52, conversao: 32, vendasRealizadas: 17, observacoes: 'Líder em captação' },
    { id: 4, nome: 'Ana Oliveira', leadsCapturados: 41, conversao: 30, vendasRealizadas: 12, observacoes: 'Boa conversão online' },
    { id: 5, nome: 'Carlos Lima', leadsCapturados: 35, conversao: 25, vendasRealizadas: 9, observacoes: 'Precisa melhorar técnicas' }
  ])

  // Cálculos automáticos
  const progressoPercentual = (clientesAtuais / metaFinal) * 100
  const gapRestante = metaFinal - clientesAtuais

  // Dados de projeção
  const vendasOrganicas = 350
  const vendasDiretasMes = eventosPorMes * vendasDiretasPorEvento
  const vendasLeadsMes = eventosPorMes * leadsPorEvento * (conversaoEventos / 100)
  const totalEventosMes = vendasDiretasMes + vendasLeadsMes
  const totalClientesMes = vendasOrganicas + totalEventosMes

  const projecaoData = [
    {
      mes: 'Agosto',
      vendasOrganicas: vendasOrganicas,
      vendasDiretas: vendasDiretasMes,
      vendasLeads: Math.round(vendasLeadsMes),
      totalEventos: Math.round(totalEventosMes),
      totalMes: Math.round(totalClientesMes),
      acumulado: clientesAtuais + Math.round(totalClientesMes)
    },
    {
      mes: 'Setembro',
      vendasOrganicas: vendasOrganicas,
      vendasDiretas: vendasDiretasMes,
      vendasLeads: Math.round(vendasLeadsMes),
      totalEventos: Math.round(totalEventosMes),
      totalMes: Math.round(totalClientesMes),
      acumulado: clientesAtuais + Math.round(totalClientesMes) * 2
    },
    {
      mes: 'Outubro',
      vendasOrganicas: vendasOrganicas,
      vendasDiretas: vendasDiretasMes,
      vendasLeads: Math.round(vendasLeadsMes),
      totalEventos: Math.round(totalEventosMes),
      totalMes: Math.round(totalClientesMes),
      acumulado: clientesAtuais + Math.round(totalClientesMes) * 3
    }
  ]

  const gapFinal = metaFinal - projecaoData[2].acumulado

  // Dados para gráfico de vendedores
  const vendedoresChartData = vendedores.map(v => ({
    nome: v.nome.split(' ')[0],
    vendas: v.vendasRealizadas,
    leads: v.leadsCapturados,
    conversao: v.conversao
  }))

  const updateVendedor = (id, field, value) => {
    setVendedores(prev => prev.map(v => 
      v.id === id ? { ...v, [field]: value } : v
    ))
  }

  const addVendedor = () => {
    const newId = Math.max(...vendedores.map(v => v.id)) + 1
    setVendedores(prev => [...prev, {
      id: newId,
      nome: 'Novo Vendedor',
      leadsCapturados: 0,
      conversao: 0,
      vendasRealizadas: 0,
      observacoes: ''
    }])
  }

  const HomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Relatório Gabriel – Red Operacional
          </h1>
          <p className="text-lg text-gray-600">
            Sistema de acompanhamento de clientes, vendas e eventos
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Botão Marketing */}
          <Button
            onClick={() => setCurrentView('marketing')}
            className="h-48 bg-blue-500 hover:bg-blue-600 text-white text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center gap-4"
          >
            <BarChart3 size={48} />
            <span>Marketing</span>
          </Button>
          
          {/* Botão Vendas */}
          <Button
            onClick={() => setCurrentView('vendas')}
            className="h-48 bg-green-500 hover:bg-green-600 text-white text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center gap-4"
          >
            <TrendingUp size={48} />
            <span>Vendas</span>
          </Button>
        </div>
      </div>
    </div>
  )

  const MarketingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-8">
          <Button
            onClick={() => setCurrentView('home')}
            variant="outline"
            className="mr-4 flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Voltar
          </Button>
          <h1 className="text-3xl font-bold text-gray-800">Módulo Marketing</h1>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center py-16">
            <BarChart3 size={64} className="mx-auto text-blue-500 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Módulo em Desenvolvimento
            </h2>
            <p className="text-gray-500">
              Esta seção será implementada em breve com métricas e análises de marketing.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const VendasScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Button
              onClick={() => setCurrentView('home')}
              variant="outline"
              className="mr-4 flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              Voltar
            </Button>
            <h1 className="text-3xl font-bold text-gray-800">Painel de Vendas – Meta 3.000 clientes Outubro</h1>
          </div>
        </div>

        {/* Indicador de Progresso */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="text-green-600" />
              Progresso da Meta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Base Atual</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={clientesAtuais}
                    onChange={(e) => setClientesAtuais(Number(e.target.value))}
                    className="w-24 text-right"
                  />
                  <span className="text-sm text-gray-500">clientes</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Meta Final</span>
                <span className="text-lg font-bold text-green-600">{metaFinal.toLocaleString()} clientes</span>
              </div>
              <Progress value={progressoPercentual} className="h-3" />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{progressoPercentual.toFixed(1)}% concluído</span>
                <span>Faltam {gapRestante.toLocaleString()} clientes</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Painel de Métricas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clientes Atuais</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{clientesAtuais.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Base atual editável</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Meta Acumulada</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metaFinal.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Objetivo para Outubro</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gap Restante</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{gapRestante.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Clientes para atingir meta</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Eventos Realizados</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={eventosRealizados}
                  onChange={(e) => setEventosRealizados(Number(e.target.value))}
                  className="text-2xl font-bold border-none p-0 h-auto w-16"
                />
                <span className="text-sm text-gray-500">este mês</span>
              </div>
              <p className="text-xs text-muted-foreground">Eventos no mês atual</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Leads Captados</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={leadsCapturados}
                  onChange={(e) => setLeadsCapturados(Number(e.target.value))}
                  className="text-2xl font-bold border-none p-0 h-auto w-20"
                />
                <span className="text-sm text-gray-500">leads</span>
              </div>
              <p className="text-xs text-muted-foreground">Captados este mês</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversão de Leads</CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={conversaoLeads}
                  onChange={(e) => setConversaoLeads(Number(e.target.value))}
                  className="text-2xl font-bold border-none p-0 h-auto w-16"
                />
                <span className="text-2xl font-bold">%</span>
              </div>
              <p className="text-xs text-muted-foreground">Taxa de conversão</p>
            </CardContent>
          </Card>
        </div>

        {/* Controle de Eventos */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="text-blue-600" />
              Controle de Eventos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label htmlFor="eventos-mes">Eventos por Mês</Label>
                <Input
                  id="eventos-mes"
                  type="number"
                  value={eventosPorMes}
                  onChange={(e) => setEventosPorMes(Number(e.target.value))}
                  className="text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vendas-diretas">Vendas Diretas/Evento</Label>
                <Input
                  id="vendas-diretas"
                  type="number"
                  value={vendasDiretasPorEvento}
                  onChange={(e) => setVendasDiretasPorEvento(Number(e.target.value))}
                  className="text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="leads-evento">Leads/Evento</Label>
                <Input
                  id="leads-evento"
                  type="number"
                  value={leadsPorEvento}
                  onChange={(e) => setLeadsPorEvento(Number(e.target.value))}
                  className="text-center"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="conversao-eventos">Conversão (%)</Label>
                <Input
                  id="conversao-eventos"
                  type="number"
                  value={conversaoEventos}
                  onChange={(e) => setConversaoEventos(Number(e.target.value))}
                  className="text-center"
                />
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calculator className="text-blue-600" size={20} />
                <span className="font-semibold text-blue-800">Cálculos Automáticos</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Vendas Diretas/Mês:</span>
                  <span className="font-bold ml-2">{vendasDiretasMes}</span>
                </div>
                <div>
                  <span className="text-gray-600">Vendas via Leads/Mês:</span>
                  <span className="font-bold ml-2">{Math.round(vendasLeadsMes)}</span>
                </div>
                <div>
                  <span className="text-gray-600">Total Clientes/Mês:</span>
                  <span className="font-bold ml-2 text-green-600">{Math.round(totalClientesMes)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projeção de Vendas */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="text-green-600" />
              Projeção de Vendas Agosto–Outubro
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto mb-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mês</TableHead>
                    <TableHead>Vendas Orgânicas</TableHead>
                    <TableHead>Vendas Diretas</TableHead>
                    <TableHead>Vendas Leads</TableHead>
                    <TableHead>Total Eventos</TableHead>
                    <TableHead>Total Mês</TableHead>
                    <TableHead>Acumulado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projecaoData.map((row, index) => (
                    <TableRow key={index} className={index === 2 ? 'bg-green-50' : ''}>
                      <TableCell className="font-medium">{row.mes}</TableCell>
                      <TableCell>{row.vendasOrganicas}</TableCell>
                      <TableCell>{row.vendasDiretas}</TableCell>
                      <TableCell>{row.vendasLeads}</TableCell>
                      <TableCell className="font-semibold">{row.totalEventos}</TableCell>
                      <TableCell className="font-semibold">{row.totalMes}</TableCell>
                      <TableCell className="font-bold text-green-600">{row.acumulado.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Gráfico de Projeção */}
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projecaoData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="acumulado" stroke="#16a34a" strokeWidth={3} name="Acumulado" />
                  <Line type="monotone" dataKey="totalMes" stroke="#3b82f6" strokeWidth={2} name="Total Mês" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Destaque do Gap */}
            <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  Projeção para Outubro: {projecaoData[2].acumulado.toLocaleString()} clientes
                </h3>
                <p className="text-red-600">
                  Gap final estimado: <span className="font-bold text-xl">{Math.abs(gapFinal).toLocaleString()} clientes</span>
                  {gapFinal > 0 ? ' acima da meta' : ' abaixo da meta'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Painel de Vendedores */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="text-purple-600" />
                Painel de Vendedores
              </div>
              <Button onClick={addVendedor} size="sm" className="flex items-center gap-2">
                <Plus size={16} />
                Adicionar Vendedor
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto mb-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome do Vendedor</TableHead>
                    <TableHead>Leads Captados</TableHead>
                    <TableHead>Conversão (%)</TableHead>
                    <TableHead>Vendas Realizadas</TableHead>
                    <TableHead>Observações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vendedores.map((vendedor) => (
                    <TableRow key={vendedor.id}>
                      <TableCell>
                        <Input
                          value={vendedor.nome}
                          onChange={(e) => updateVendedor(vendedor.id, 'nome', e.target.value)}
                          className="border-none p-0 font-medium"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={vendedor.leadsCapturados}
                          onChange={(e) => updateVendedor(vendedor.id, 'leadsCapturados', Number(e.target.value))}
                          className="w-20 text-center"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={vendedor.conversao}
                          onChange={(e) => updateVendedor(vendedor.id, 'conversao', Number(e.target.value))}
                          className="w-20 text-center"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={vendedor.vendasRealizadas}
                          onChange={(e) => updateVendedor(vendedor.id, 'vendasRealizadas', Number(e.target.value))}
                          className="w-20 text-center"
                        />
                      </TableCell>
                      <TableCell>
                        <Textarea
                          value={vendedor.observacoes}
                          onChange={(e) => updateVendedor(vendedor.id, 'observacoes', e.target.value)}
                          className="min-h-[60px] resize-none"
                          placeholder="Observações..."
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Gráfico Comparativo de Vendedores */}
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vendedoresChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="nome" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="vendas" fill="#16a34a" name="Vendas Realizadas" />
                  <Bar dataKey="leads" fill="#3b82f6" name="Leads Captados" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Resumo Estratégico */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="text-yellow-600" />
              Resumo Estratégico
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Destaques Visuais */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-gradient-to-r from-green-100 to-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="text-green-600" size={24} />
                  <h3 className="text-lg font-semibold text-green-800">Projeção Atual</h3>
                </div>
                <p className="text-2xl font-bold text-green-700 mb-2">
                  {projecaoData[2].acumulado.toLocaleString()} clientes
                </p>
                <p className="text-sm text-green-600">
                  Estimativa para Outubro com configuração atual
                </p>
              </div>

              <div className="p-6 bg-gradient-to-r from-red-100 to-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle className="text-red-600" size={24} />
                  <h3 className="text-lg font-semibold text-red-800">Gap Identificado</h3>
                </div>
                <p className="text-2xl font-bold text-red-700 mb-2">
                  {Math.abs(gapFinal).toLocaleString()} clientes
                </p>
                <p className="text-sm text-red-600">
                  {gapFinal > 0 ? 'Acima da meta' : 'Abaixo da meta estabelecida'}
                </p>
              </div>
            </div>

            {/* Sugestões Automáticas */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Sugestões para Atingir a Meta</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="text-blue-600" size={20} />
                      <span className="font-semibold text-blue-800">Aumentar Eventos</span>
                    </div>
                    <p className="text-sm text-blue-700 mb-2">
                      Aumentar de {eventosPorMes} para {eventosPorMes + 3} eventos/mês
                    </p>
                    <p className="text-xs text-blue-600">
                      Impacto: +{Math.round((3 * vendasDiretasPorEvento + 3 * leadsPorEvento * (conversaoEventos / 100)) * 3)} clientes
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-purple-200 bg-purple-50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <UserCheck className="text-purple-600" size={20} />
                      <span className="font-semibold text-purple-800">Melhorar Captação</span>
                    </div>
                    <p className="text-sm text-purple-700 mb-2">
                      Aumentar leads de {leadsPorEvento} para {leadsPorEvento + 10} por evento
                    </p>
                    <p className="text-xs text-purple-600">
                      Impacto: +{Math.round(10 * eventosPorMes * (conversaoEventos / 100) * 3)} clientes
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-orange-200 bg-orange-50">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Percent className="text-orange-600" size={20} />
                      <span className="font-semibold text-orange-800">Aumentar Conversão</span>
                    </div>
                    <p className="text-sm text-orange-700 mb-2">
                      Melhorar conversão de {conversaoEventos}% para {conversaoEventos + 10}%
                    </p>
                    <p className="text-xs text-orange-600">
                      Impacto: +{Math.round(leadsPorEvento * eventosPorMes * 0.1 * 3)} clientes
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  return (
    <div className="font-sans">
      {currentView === 'home' && <HomeScreen />}
      {currentView === 'marketing' && <MarketingScreen />}
      {currentView === 'vendas' && <VendasScreen />}
    </div>
  )
}

export default App

