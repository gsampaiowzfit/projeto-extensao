import type { ReactNode } from 'react';

export type Page = 'home' | 'board' | 'meetings' | 'messages' | 'policies';
export type Meeting = { title: string; date: string; time: string; participants: string; status: string; agenda: string; minutes: string };
export type Message = { title: string; group: string; text: string; read: boolean };
export type Modal = { kicker: string; title: string; body: ReactNode } | null;
export const navigation: { id: Page; icon: string; label: string; sub: string }[] = [
  { id:'home', icon:'▦', label:'Visão geral', sub:'' }, { id:'board', icon:'◫', label:'Mural e calendário', sub:'Avisos e eventos' },
  { id:'meetings', icon:'◷', label:'Reuniões e atas', sub:'Encontros e registros' }, { id:'messages', icon:'✉', label:'Mensagens', sub:'Conversas direcionadas' },
  { id:'policies', icon:'▤', label:'Procedimentos', sub:'Orientações e políticas' }
];
export const notices = [
  { category:'Aulas', title:'Ajuste de sala para atividade acadêmica', text:'Exemplo: uma atividade terá mudança de espaço. Consulte os detalhes com a coordenação.', date:'12 mar', color:'' },
  { category:'Infraestrutura', title:'Manutenção programada nos espaços de estudo', text:'Exemplo: uma área estará temporariamente indisponível para manutenção.', date:'14 mar', color:'gold' },
  { category:'Eventos', title:'Encontro de troca de experiências docentes', text:'Exemplo: um convite para compartilhar práticas e ideias com a comunidade acadêmica.', date:'18 mar', color:'blue' }
];
export const events = [{day:'12',title:'Atividade acadêmica',detail:'09h00 · Exemplo de programação'}, {day:'18',title:'Encontro de docentes',detail:'14h00 · Evento ilustrativo'}, {day:'24',title:'Reunião de acompanhamento',detail:'10h00 · Encontro fictício'}];
export const initialMeetings: Meeting[] = [
  { title:'Planejamento do próximo período', date:'2027-03-24', time:'10:00', participants:'Coordenação e professores', status:'Agendada', agenda:'Alinhamento de atividades e organização do calendário acadêmico.', minutes:'Exemplo de ata: os participantes conversaram sobre o planejamento. Conteúdo fictício para apresentação.' },
  { title:'Encontro do núcleo docente', date:'2027-03-16', time:'15:00', participants:'Representantes do NDE', status:'Concluída', agenda:'Discussão de propostas para acompanhamento do curso.', minutes:'Exemplo de ata: foram registradas sugestões para discussão futura. Nenhuma decisão real foi tomada.' }
];
export const initialMessages: Message[] = [
  {title:'Organização do encontro docente',group:'Professores',text:'Exemplo de mensagem: consulte a programação ilustrativa do próximo encontro.',read:false},
  {title:'Acompanhamento de atividades',group:'Coordenação',text:'Exemplo de mensagem: compartilhe observações sobre o planejamento do período.',read:false},
  {title:'Materiais para reunião do núcleo',group:'NDE',text:'Exemplo de mensagem: os tópicos de discussão estão disponíveis para consulta ilustrativa.',read:false}
];
export const documents = [
  {title:'Reembolso',category:'SOLICITAÇÕES',text:'Exemplo fictício de orientação sobre uma solicitação de reembolso. Prazos e regras devem ser definidos pela instituição.'},
  {title:'Prova PAI',category:'ACADÊMICO',text:'Exemplo fictício de conteúdo sobre a Prova PAI. Consulte as regras oficiais nos canais institucionais.'},
  {title:'Licença sabática',category:'DESENVOLVIMENTO',text:'Exemplo fictício de uma página de orientação. Critérios, documentos e etapas ainda precisam ser confirmados.'},
  {title:'Bolsas',category:'OPORTUNIDADES',text:'Exemplo fictício de informações sobre bolsas. Não descreve condições reais de elegibilidade.'},
  {title:'Benefícios',category:'ORIENTAÇÕES',text:'Exemplo fictício de consulta a benefícios. Não representa uma política institucional.'}
];
export const dateBR = (date: string) => date.split('-').reverse().join('/');
