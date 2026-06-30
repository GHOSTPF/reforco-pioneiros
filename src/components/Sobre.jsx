import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Heart, Users, Target } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';
import { BookSVG, AppleSVG } from './FloatingDoodles';

export default function Sobre() {
  const [ref,inView]=useInView({triggerOnce:true,threshold:0.15});
  const isMobile=useIsMobile();

  return(
    <section id="sobre" ref={ref} style={{
      padding:isMobile?'80px 20px':'120px 48px',
      background:'#fff', position:'relative'
    }}>
      <div style={{maxWidth:1200,margin:'0 auto'}}>
        <div style={{
          display:'grid',
          gridTemplateColumns:isMobile?'1fr':'1fr 1fr',
          gap:isMobile?48:72, alignItems:'center'
        }}>
          {/* Ilustração */}
          <motion.div
            initial={{opacity:0,x:isMobile?0:-40,y:isMobile?20:0}}
            animate={inView?{opacity:1,x:0,y:0}:{}}
            transition={{duration:0.8}}
            style={{
              background:'var(--orange-pale)', borderRadius:28,
              padding: isMobile?'40px 24px':'56px 40px', position:'relative',
              textAlign:'center', overflow:'hidden'
            }}
          >
            <motion.div
              animate={{ rotate:[0,8,-8,0], y:[0,-8,0] }}
              transition={{ duration:5, repeat:Infinity }}
              style={{ display:'inline-block', marginBottom:20 }}
            >
              <BookSVG size={isMobile?80:110} color="var(--orange)"/>
            </motion.div>
            <motion.div
              animate={{ rotate:[0,-6,6,0] }}
              transition={{ duration:4.5, repeat:Infinity, delay:0.5 }}
              style={{ position:'absolute', top:30, right:30 }}
            >
              <AppleSVG size={isMobile?40:56}/>
            </motion.div>
            <p className="quicksand" style={{
              fontSize: isMobile?16:19, fontWeight:600, color:'#3A3A3A', marginTop:12
            }}>
              "Educar não é encher um balde,<br/>é acender uma chama."
            </p>
          </motion.div>

          {/* Texto */}
          <div>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
              <div style={{width:24,height:3,background:'var(--orange)',borderRadius:2}}/>
              <span style={{color:'var(--orange-deep)',fontSize:12,letterSpacing:'0.15em',textTransform:'uppercase',fontWeight:700}}>
                Sobre Nós
              </span>
            </div>
            <h2 className="quicksand" style={{
              fontSize: isMobile?'clamp(26px,7vw,34px)':'clamp(32px,3.5vw,44px)',
              fontWeight:700, color:'#3A3A3A', lineHeight:1.25, marginBottom:22
            }}>
              Há 15 anos transformando<br/>a relação com o aprender
            </h2>
            <p style={{color:'#8A8A8A',lineHeight:1.85,fontSize:isMobile?14.5:16,marginBottom:32}}>
              Acreditamos que cada criança aprende de um jeito diferente. Por isso,
              nosso método combina acolhimento, paciência e metodologias ativas para
              que o estudo deixe de ser um peso e se torne um prazer.
            </p>

            <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
              {[
                { icon:<Heart size={20}/>, t:'Acolhimento em primeiro lugar', d:'Ambiente seguro onde o erro faz parte do aprendizado.' },
                { icon:<Users size={20}/>, t:'Turmas reduzidas', d:'Atenção individual para cada aluno se desenvolver no seu ritmo.' },
                { icon:<Target size={20}/>, t:'Foco em resultado real', d:'Acompanhamento próximo com a escola e a família.' },
              ].map((item,i)=>(
                <motion.div key={i}
                  initial={{opacity:0,x:20}} animate={inView?{opacity:1,x:0}:{}}
                  transition={{delay:0.2+i*0.12}}
                  style={{ display:'flex', gap:16, alignItems:'flex-start' }}
                >
                  <div style={{
                    width:44,height:44,borderRadius:14,background:'var(--orange-pale)',
                    display:'flex',alignItems:'center',justifyContent:'center',
                    color:'var(--orange)',flexShrink:0
                  }}>{item.icon}</div>
                  <div>
                    <div className="quicksand" style={{fontWeight:700,fontSize:15.5,color:'#3A3A3A',marginBottom:3}}>{item.t}</div>
                    <div style={{fontSize:13.5,color:'#8A8A8A',lineHeight:1.5}}>{item.d}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}