import { useEffect, useRef, type ReactNode } from 'react';
import { events } from '../data';

export function Brand() { return <div className="brand"><span className="brand-mark">✳</span><span>Portal Acadêmico <small>DEMO</small></span></div>; }
export function Heading({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:ReactNode}) { return <div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{action}</div>; }
export function EventRow({event}:{event:typeof events[number]}) { return <div className="list-row"><div className="date-box"><b>{event.day}</b>MAR</div><div className="row-copy"><strong>{event.title}</strong><p>{event.detail}</p></div><span className="arrow">↗</span></div>; }
export function Item({title,detail,badge,color='',onClick}:{title:string;detail:string;badge:string;color?:string;onClick:()=>void}) { return <button className="item-button" onClick={onClick}><span><strong>{title}</strong><p>{detail}</p></span><span className={'tag '+color}>{badge}</span></button>; }
export function ModalDialog({children,onClose}:{children:ReactNode;onClose:()=>void}) { const ref=useRef<HTMLDialogElement>(null); useEffect(()=>{ref.current?.showModal();},[]); return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();onClose();}}>{children}</dialog>; }
