import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';

const deps=[
  { nome:'Marina C.', filho:'Mãe do Pedro, 4º ano', texto:'Meu filho tinha pavor de matemática. Hoje ele pede pra fazer exercício a mais!', stars:5 },
  { nome:'Carlos R.',  filho:'Pai da Helena, 7º ano', texto:'A equipe é muito atenciosa. Sentimos que realmente se importam com cada criança.', stars:5 },
  { nome:'Patrícia L.', filho:'Mãe do Théo, 2º ano', texto:'Em 3 meses já vimos diferença na leitura dele. Recomendo de olhos fechados.', stars:5 },
];

export default function Depoimentos() {
  const [ref,inView]=useInView({triggerOnce:true,threshold:0.1});
  const isMobile=useIsMobile();
  return(
    <section id="depoimentos" ref={ref} style={{
      padding:isMobile?'80px 20px':'120px 48px',
      background:'var(--orange-pale)', position:'relative'
    }}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:isMobile?44:64}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:10,marginBottom:14}}>
            <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
            <span style={{color:'var(--orange-deep)',fontSize:12,letterSpacing:'0.15em',textTransform:'uppercase',fontWeight:700}}>
              Depoimentos
            </span>
            <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
          </div>
          <h2 className="quicksand" style={{
            fontSize:isMobile?'clamp(26px,7vw,34px)':'clamp(32px,3.5vw,44px)',
            fontWeight:700, color:'#3A3A3A', lineHeight:1.2
          }}>
            O que as famílias dizem
          </h2>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:isMobile?'1fr':'repeat(3,1fr)',
          gap:20
        }}>
          {deps.map((d,i)=>(
            <motion.div key={i}
              initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}}
              transition={{duration:0.5,delay:i*0.1}}
              style={{
                background:'#fff', borderRadius:20, padding:isMobile?'24px':'30px',
                boxShadow:'var(--shadow)'
              }}
            >
              <div style={{display:'flex',gap:3,marginBottom:14}}>
                {[...Array(d.stars)].map((_,j)=>(
                  <Star key={j} size={14} fill="var(--yellow-chalk)" color="var(--yellow-chalk)"/>
                ))}
              </div>
              <p style={{color:'#5A5A5A',lineHeight:1.7,fontSize:14.5,marginBottom:20,fontStyle:'italic'}}>
                "{d.texto}"
              </p>
              <div style={{display:'flex',alignItems:'center',gap:12}}>
                <div style={{
                  width:38,height:38,borderRadius:'50%',background:'var(--orange-pale)',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  color:'var(--orange-deep)',fontWeight:700
                }} className="quicksand">{d.nome[0]}</div>
                <div>
                  <div className="quicksand" style={{fontWeight:700,fontSize:14,color:'#3A3A3A'}}>{d.nome}</div>
                  <div style={{fontSize:12,color:'#8A8A8A'}}>{d.filho}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}