import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calculator, BookText, Globe2, FlaskConical, Languages, Palette } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';

const materias=[
  { icon:<Calculator size={26}/>, nome:'Matemática', cor:'#FF9A4D' },
  { icon:<BookText size={26}/>,   nome:'Português', cor:'#7FB8D9' },
  { icon:<Globe2 size={26}/>,     nome:'Geografia', cor:'#8FC9A0' },
  { icon:<FlaskConical size={26}/>, nome:'Ciências', cor:'#F5D26B' },
  { icon:<Languages size={26}/>,  nome:'Inglês', cor:'#FF6B9D' },
  { icon:<Palette size={26}/>,    nome:'Artes', cor:'#B89AE8' },
];

export default function Materias() {
  const [ref,inView]=useInView({triggerOnce:true,threshold:0.1});
  const isMobile=useIsMobile();
  return(
    <section id="materias" ref={ref} style={{
      padding:isMobile?'80px 20px':'120px 48px',
      background:'var(--orange-pale)', position:'relative', overflow:'hidden'
    }}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{textAlign:'center',marginBottom:isMobile?44:64}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:10,marginBottom:14}}>
            <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
            <span style={{color:'var(--orange-deep)',fontSize:12,letterSpacing:'0.15em',textTransform:'uppercase',fontWeight:700}}>
              Matérias
            </span>
            <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
          </div>
          <h2 className="quicksand" style={{
            fontSize:isMobile?'clamp(26px,7vw,34px)':'clamp(32px,3.5vw,44px)',
            fontWeight:700, color:'#3A3A3A', lineHeight:1.2
          }}>
            Todas as disciplinas em um só lugar
          </h2>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns: isMobile?'repeat(2,1fr)':'repeat(6,1fr)',
          gap:16
        }}>
          {materias.map((m,i)=>(
            <motion.div key={i}
              initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}}
              transition={{duration:0.5,delay:i*0.08}}
              whileHover={{ y:-6, transition:{duration:0.2} }}
              style={{
                background:'#fff', borderRadius:20, padding:isMobile?'24px 16px':'32px 20px',
                textAlign:'center', boxShadow:'var(--shadow)', cursor:'default'
              }}
            >
              <div style={{
                width:56,height:56,borderRadius:16, margin:'0 auto 14px',
                background:`${m.cor}18`, color:m.cor,
                display:'flex',alignItems:'center',justifyContent:'center'
              }}>{m.icon}</div>
              <div className="quicksand" style={{fontWeight:700,fontSize:14.5,color:'#3A3A3A'}}>{m.nome}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}