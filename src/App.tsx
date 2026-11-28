import { useEffect, useMemo, useState } from 'react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, ChevronDown, ChevronRight, Eye, EyeOff, Home, Layers3, Moon, Newspaper, Plus, Settings2, ShieldCheck, Sun, TrendingUp, Wallet } from 'lucide-react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { eur, history, positions } from './demo'

const periods = ['1D', '1S', '1M', '3M', '6M', 'YTD', '1A', 'Tudo']
const nav = [
  { to: '/', label: 'Carteira', icon: Home },
  { to: '/investimentos', label: 'Investimentos', icon: Layers3 },
  { to: '/noticias', label: 'Notícias', icon: Newspaper },
  { to: '/definicoes', label: 'Definições', icon: Settings2 }
]

function DisplayMoney({ value, hidden }: { value: number, hidden: boolean }) {
  return <>{hidden ? '••••••' : eur(value)}</>
}

function Header({ hidden, onToggle }: { hidden: boolean, onToggle: () => void }) {
  return <header className="topbar shell">
    <div className="brand"><div className="brand-mark"><Activity size={20} strokeWidth={2.7} /></div><span>INVEST<span className="brand-dot">.</span></span></div>
    <div className="header-actions"><span className="demo-pill"><span className="status-dot" /> MODO DEMO</span><button className="icon-button eye-button" onClick={onToggle} aria-label={hidden ? 'Mostrar valores' : 'Ocultar valores'}>{hidden ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>
  </header>
}

function ChartTooltip({ active, payload, hidden }: { active?: boolean, payload?: { value?: number }[], hidden: boolean }) {
  if (!active || !payload?.length) return null
  return <div className="chart-tooltip">{hidden ? '••••••' : eur(Number(payload[0].value))}</div>
}

function Portfolio({ hidden }: { hidden: boolean }) {
  const [period, setPeriod] = useState('1M')
  const chartData = useMemo(() => history[period].map((value, index) => ({ name: String(index + 1), value: 35000 + value * 220 })), [period])
  return <div className="page-content">
    <div className="page-heading"><div><div className="eyebrow">A TUA VISÃO GERAL</div><h1>Carteira<span className="title-period">.</span></h1><p>O teu património, num só lugar.</p></div><button className="round-action" aria-label="Notificações de demonstração" title="Alertas disponíveis numa fase posterior"><Bell size={19} /></button></div>
    <section className="hero-card" aria-label="Resumo da carteira demonstrativa">
      <div className="hero-glow" />
      <div className="hero-top"><span>VALOR TOTAL DA CARTEIRA</span><div className="hero-badge"><span className="pulse-dot" /> Dados de demonstração</div></div>
      <div className="total-value"><DisplayMoney value={48247.35} hidden={hidden} /></div>
      <div className="hero-performance"><span className="gain-chip"><ArrowUpRight size={15} /> +8,34%</span><span><DisplayMoney value={3712.68} hidden={hidden} /> desde o início</span></div>
      <div className="hero-divider" />
      <div className="hero-stats"><div><span>CAPITAL INVESTIDO</span><strong><DisplayMoney value={44534.67} hidden={hidden} /></strong></div><div><span>VARIAÇÃO HOJE</span><strong className="positive">+<DisplayMoney value={264.82} hidden={hidden} /> <small>+0,55%</small></strong></div></div>
    </section>
    <section className="panel chart-panel"><div className="section-head"><div><div className="eyebrow">EVOLUÇÃO</div><h2>Desempenho</h2></div><button className="subtle-control" aria-label="Moeda Euro">EUR <ChevronDown size={15} /></button></div>
      <div className="chart-summary"><strong className="positive">+8,34%</strong><span>no período selecionado</span></div>
      <div className="chart-wrap" role="img" aria-label={`Gráfico ilustrativo da carteira no período ${period}`}><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 12, right: 3, left: 3, bottom: 0 }}><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b8ef75" stopOpacity={0.34} /><stop offset="100%" stopColor="#b8ef75" stopOpacity={0} /></linearGradient></defs><XAxis dataKey="name" hide /><Tooltip content={<ChartTooltip hidden={hidden} />} cursor={{ stroke: '#8da462', strokeDasharray: '4 4' }} /><Area type="monotone" dataKey="value" stroke="#b8ef75" strokeWidth={3} fill="url(#chartFill)" dot={false} activeDot={{ r: 5, fill: '#b8ef75', stroke: '#161d22', strokeWidth: 3 }} /></AreaChart></ResponsiveContainer></div>
      <div className="periods" aria-label="Período do gráfico">{periods.map(item => <button key={item} className={period === item ? 'selected' : ''} onClick={() => setPeriod(item)}>{item}</button>)}</div>
    </section>
    <div className="two-col"><section className="panel distribution-panel"><div className="section-head"><div><div className="eyebrow">COMPOSIÇÃO</div><h2>Distribuição</h2></div><span className="circle-icon"><Layers3 size={17} /></span></div><div className="distribution-bar">{positions.map(p => <span key={p.symbol} style={{ width: `${p.allocation}%`, background: p.color }} />)}</div><div className="distribution-list">{positions.map(p => <div key={p.symbol}><span><i style={{ background: p.color }} />{p.type}</span><strong>{p.allocation}%</strong></div>)}</div></section>
      <section className="panel highlights-panel"><div className="section-head"><div><div className="eyebrow">DESTAQUES</div><h2>Em foco</h2></div><span className="circle-icon"><TrendingUp size={17} /></span></div><div className="highlight"><div className="highlight-icon up"><ArrowUpRight size={19} /></div><div><span>MELHOR DESEMPENHO</span><strong>Bitcoin <small>+12,68%</small></strong></div></div><div className="highlight"><div className="highlight-icon down"><ArrowDownRight size={19} /></div><div><span>MENOR DESEMPENHO</span><strong>Obrigações Europa <small>−1,24%</small></strong></div></div><div className="highlight-note"><ShieldCheck size={16} /> Valores ilustrativos, sem ligação ao mercado.</div></section></div>
    <section className="panel positions-panel"><div className="section-head"><div><div className="eyebrow">OS TEUS ATIVOS</div><h2>Posições</h2></div><NavLink className="text-link" to="/investimentos">Ver todos <ArrowRight size={16} /></NavLink></div><div className="position-list">{positions.slice(0, 4).map(p => <div className="position-row" key={p.symbol}><div className="asset-icon" style={{ background: p.color + '22', color: p.color }}>{p.icon}</div><div className="asset-name"><strong>{p.name}</strong><span>{p.symbol} · {p.type}</span></div><div className="asset-value"><strong><DisplayMoney value={p.value} hidden={hidden} /></strong><span className={p.change < 0 ? 'negative' : 'positive'}>{p.change > 0 ? '+' : ''}{p.change.toFixed(2).replace('.', ',')}%</span></div><ChevronRight className="row-chevron" size={17} /></div>)}</div></section>
    <p className="footnote">Dados fictícios para testar a interface. Nenhuma cotação ou rentabilidade é real.</p>
  </div>
}

function Investments({ hidden }: { hidden: boolean }) {
  const [filter, setFilter] = useState('Todos')
  const types = ['Todos', 'ETF', 'Cripto', 'Ação', 'Obrigações', 'Liquidez']
  const filtered = filter === 'Todos' ? positions : positions.filter(p => p.type === filter)
  return <div className="page-content"><div className="page-heading"><div><div className="eyebrow">A TUA CARTEIRA</div><h1>Investimentos<span className="title-period">.</span></h1><p>Uma vista clara de cada posição.</p></div><button className="round-action" title="Registo de transações na Fase 2" aria-label="Adicionar investimento na Fase 2"><Plus size={21} /></button></div><div className="summary-strip"><div><span>5 POSIÇÕES</span><strong><DisplayMoney value={48247.35} hidden={hidden} /></strong></div><div><span>RENTABILIDADE</span><strong className="positive">+8,34%</strong></div></div><div className="filter-scroll">{types.map(type => <button key={type} onClick={() => setFilter(type)} className={filter === type ? 'active' : ''}>{type}</button>)}</div><section className="panel investment-panel"><div className="section-head"><div><div className="eyebrow">LISTA DE ATIVOS</div><h2>{filter === 'Todos' ? 'Todas as posições' : filter}</h2></div><span className="count-pill">{filtered.length}</span></div><div className="position-list">{filtered.map(p => <div className="position-row" key={p.symbol}><div className="asset-icon" style={{ background: p.color + '22', color: p.color }}>{p.icon}</div><div className="asset-name"><strong>{p.name}</strong><span>{p.symbol} · {p.type}</span></div><div className="asset-value"><strong><DisplayMoney value={p.value} hidden={hidden} /></strong><span className={p.change < 0 ? 'negative' : 'positive'}>{p.change > 0 ? '+' : ''}{p.change.toFixed(2).replace('.', ',')}%</span></div></div>)}</div></section><div className="info-banner"><Wallet size={20} /><div><strong>Pronto para a próxima fase</strong><span>O registo de compras, vendas e contas será adicionado na Fase 2.</span></div></div></div>
}

function News() {
  return <div className="page-content"><div className="page-heading"><div><div className="eyebrow">O QUE MOVE O MERCADO</div><h1>Notícias<span className="title-period">.</span></h1><p>Contexto para os teus investimentos.</p></div><div className="round-action static"><Newspaper size={19} /></div></div><div className="empty-panel"><div className="empty-art"><div className="empty-art-inner"><Newspaper size={34} /></div></div><span className="demo-pill">EM PREPARAÇÃO</span><h2>Notícias que importam</h2><p>Quando forem ligadas fontes de notícias, esta área mostrará artigos relacionados com os ativos da tua carteira. Não mostramos notícias inventadas.</p><div className="empty-tags"><span>Os teus ativos</span><span>Fontes verificadas</span><span>Atualizações</span></div></div></div>
}

function Settings({ theme, setTheme, hidden, onToggle }: { theme: string, setTheme: (theme: string) => void, hidden: boolean, onToggle: () => void }) {
  return <div className="page-content"><div className="page-heading"><div><div className="eyebrow">À TUA MEDIDA</div><h1>Definições<span className="title-period">.</span></h1><p>Personaliza a tua experiência.</p></div><div className="round-action static"><Settings2 size={19} /></div></div><section className="panel settings-panel"><div className="section-head"><div><div className="eyebrow">APARÊNCIA</div><h2>Visualização</h2></div></div><div className="setting-line"><div className="setting-icon"><Sun size={19} /></div><div><strong>Tema</strong><span>Escolhe como queres ver a aplicação</span></div></div><div className="segmented">{['Automático', 'Claro', 'Escuro'].map(t => <button key={t} className={theme === t ? 'active' : ''} onClick={() => setTheme(t)}>{t === 'Escuro' && <Moon size={14} />}{t === 'Claro' && <Sun size={14} />}{t}</button>)}</div><div className="setting-line border-top"><div className="setting-icon"><EyeOff size={19} /></div><div><strong>Ocultar valores</strong><span>Esconde montantes na interface</span></div><button className={`toggle ${hidden ? 'on' : ''}`} onClick={onToggle} role="switch" aria-checked={hidden} aria-label="Ocultar valores"><i /></button></div></section><section className="panel settings-panel"><div className="section-head"><div><div className="eyebrow">PREFERÊNCIAS</div><h2>A tua conta</h2></div></div><div className="setting-line"><div className="setting-icon"><Wallet size={19} /></div><div><strong>Moeda principal</strong><span>Euro (EUR)</span></div><span className="setting-end">EUR</span></div><div className="setting-line border-top"><div className="setting-icon"><ShieldCheck size={19} /></div><div><strong>Privacidade</strong><span>Esta versão usa apenas dados demonstrativos</span></div></div></section><div className="version-note">INVEST · Versão 0.1.0 demo<br />A autenticação e a persistência serão implementadas na Fase 3.</div></div>
}

function App() {
  const [hidden, setHidden] = useState(() => localStorage.getItem('invest-hidden') === 'true')
  const [theme, setTheme] = useState(() => localStorage.getItem('invest-theme') || 'Automático')
  const location = useLocation()
  useEffect(() => { localStorage.setItem('invest-hidden', String(hidden)) }, [hidden])
  useEffect(() => { localStorage.setItem('invest-theme', theme); document.documentElement.dataset.theme = theme === 'Automático' ? 'auto' : theme === 'Claro' ? 'light' : 'dark' }, [theme])
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return <div className="app"><Header hidden={hidden} onToggle={() => setHidden(v => !v)} /><main className="shell"><Routes><Route path="/" element={<Portfolio hidden={hidden} />} /><Route path="/investimentos" element={<Investments hidden={hidden} />} /><Route path="/noticias" element={<News />} /><Route path="/definicoes" element={<Settings theme={theme} setTheme={setTheme} hidden={hidden} onToggle={() => setHidden(v => !v)} />} /></Routes></main><nav className="bottom-nav" aria-label="Navegação principal"><div className="nav-inner">{nav.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><Icon size={21} strokeWidth={2} /><span>{label}</span></NavLink>)}</div></nav></div>
}

export default App
