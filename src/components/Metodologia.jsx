import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ClipboardCheck, Users2, TrendingUp, Award } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';

const steps=[
  { n:'01', icon:<ClipboardCheck size={22}/>, t:'Avaliação Inicial', d:'Entendemos as dificuldades e pontos fortes de cada aluno.' },
  { n:'02', icon:<Users2 size={22}/>,         t:'Plano Personalizado', d:'Montamos um caminho de estudo sob medida.' },
  { n:'03', icon:<TrendingUp size={22}/>,     t:'Acompanhamento', d:'Relatórios periódicos para a família acompanhar a evolução.' },
  { n:'04', icon:<Award size={22}/>,          t:'Resultados', d:'Notas melhores e, principalmente, mais confiança.' },
];

export default function Metodologia() {
  const [ref,inView]=useInView({triggerOnce:true,threshold:0.1});
  const isMobile=useIsMobile();
  return(
    <section id="metodologia" ref={ref} style={{
      padding:isMobile?'80px 20px':'120px 48px',
      background:'#fff', position:'relative'
    }}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:isMobile?44:64}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:10,marginBottom:14}}>
            <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
            <span style={{color:'var(--orange-deep)',fontSize:12,letterSpacing:'0.15em',textTransform:'uppercase',fontWeight:700}}>
              Como Funciona
            </span>
            <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
          </div>
          <h2 className="quicksand" style={{
            fontSize:isMobile?'clamp(26px,7vw,34px)':'clamp(32px,3.5vw,44px)',
            fontWeight:700, color:'#3A3A3A', lineHeight:1.2
          }}>
            Nossa Metodologia
          </h2>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns: isMobile?'1fr':'repeat(4,1fr)',
          gap:isMobile?16:24, position:'relative'
        }}>
          {!isMobile && (
            <div style={{
              position:'absolute', top:46, left:'12.5%', right:'12.5%', height:2,
              background:'repeating-linear-gradient(to right, var(--orange-soft) 0, var(--orange-soft) 8px, transparent 8px, transparent 16px)',
              zIndex:0
            }}/>
          )}
          {steps.map((s,i)=>(
            <motion.div key={i}
              initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}}
              transition={{duration:0.5,delay:i*0.12}}
              style={{ textAlign:'center', position:'relative', zIndex:1 }}
            >
              <div style={{
                width:80,height:80,borderRadius:'50%',
                background:'var(--orange)', margin:'0 auto 20px',
                display:'flex',alignItems:'center',justifyContent:'center',
                color:'#fff', boxShadow:'var(--shadow-lg)', position:'relative'
              }}>
                {s.icon}
                <div className="quicksand" style={{
                  position:'absolute', top:-6, right:-6, width:26, height:26,
                  borderRadius:'50%', background:'#fff', color:'var(--orange-deep)',
                  fontSize:11, fontWeight:700, display:'flex',
                  alignItems:'center', justifyContent:'center',
                  boxShadow:'var(--shadow)'
                }}>{s.n}</div>
              </div>
              <h3 className="quicksand" style={{fontSize:16,fontWeight:700,color:'#3A3A3A',marginBottom:8}}>{s.t}</h3>
              <p style={{fontSize:13.5,color:'#8A8A8A',lineHeight:1.6,maxWidth:200,margin:'0 auto'}}>{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}