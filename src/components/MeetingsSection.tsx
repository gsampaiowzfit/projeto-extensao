import { dateBR, type Meeting } from '../data';
import { Heading, Item } from './shared';

export function MeetingsSection({ meetings, showMeeting, setScheduling }: { meetings: Meeting[]; showMeeting: (meeting: Meeting) => void; setScheduling: (value: boolean) => void }) {
  return (<><Heading eyebrow="ENCONTROS E REGISTROS" title="Reuniões e atas" description="Pautas, conversas e registros reunidos em um só lugar." action={<button className="button primary" onClick={()=>setScheduling(true)}>+ &nbsp; Simular agendamento</button>}/><div className="notice">Os agendamentos são fictícios e temporários: desaparecem ao atualizar ou fechar a página. Nenhum convite é enviado.</div><div className="section-heading"><div><h2>Encontros</h2><p>Selecione uma reunião para consultar os detalhes.</p></div></div><div className="stack">{meetings.map((m,i)=><Item key={i} title={m.title} detail={`${dateBR(m.date)} às ${m.time} · ${m.participants}`} badge={m.status} onClick={()=>showMeeting(m)}/>)}</div></>);
}
