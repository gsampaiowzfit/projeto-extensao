import { documents, type Modal } from '../data';
import { Heading, Item } from './shared';

export function PoliciesSection({ query, setQuery, setModal }: { query: string; setQuery: (value: string) => void; setModal: (value: Modal) => void }) {
  const shownDocs = documents.filter(d => `${d.title} ${d.category} ${d.text}`.toLocaleLowerCase('pt-BR').includes(query.trim().toLocaleLowerCase('pt-BR')));
  return (<><Heading eyebrow="BASE DE CONHECIMENTO" title="Procedimentos e políticas" description="Informações organizadas para encontrar o que você procura."/><div className="notice">Os textos abaixo são exemplos fictícios e não representam políticas oficiais da faculdade.</div><div className="search"><label htmlFor="search">Buscar por palavra-chave</label><input id="search" type="search" placeholder="Buscar procedimentos..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="stack">{shownDocs.length?shownDocs.map(d=><Item key={d.title} title={d.title} detail="Descrição ilustrativa · clique para consultar" badge={d.category} onClick={()=>setModal({kicker:'DOCUMENTO FICTÍCIO',title:d.title,body:<div className="detail-text"><p>{d.text}</p><p>Este conteúdo não é uma política oficial.</p></div>})}/>):<div className="empty">Nenhum exemplo encontrado. Tente outra palavra.</div>}</div></>);
}
