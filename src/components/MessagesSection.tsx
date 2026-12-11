import type { Message } from '../data';
import { Heading, Item } from './shared';

export function MessagesSection({ messages, showMessage }: { messages: Message[]; showMessage: (message: Message, index: number) => void }) {
  return (<><Heading eyebrow="COMUNICAÇÃO DIRECIONADA" title="Mensagens" description="Exemplos de informações para diferentes grupos."/><div className="notice">Mensagens fictícias. Não há envio real; a confirmação de leitura dura apenas enquanto a página estiver aberta.</div><div className="stack">{messages.map((m,i)=><Item key={m.title} title={m.title} detail={`Para: ${m.group} · Clique para abrir`} badge={m.read?'Lida':'Não lida'} color={m.read?'':'gold'} onClick={()=>showMessage(m,i)}/>)}</div></>);
}
