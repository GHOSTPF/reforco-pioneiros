import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';
import FloatingDoodles, { PencilSVG, StarSVG } from './FloatingDoodles';

export default function Hero() {
  const isMobile = useIsMobile();
  const [tilt, setTilt] = useState({ x:0, y:0 });

  function handleMouseMove(e) {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x*10, y: y*-10 });
  }

  return (
    <section style={{
      minHeight:'100vh', position:'relative', overflow:'hidden',
      background:'linear-gradient(180deg, #FFF8F1 0%, #FFFCF9 60%)',
      display:'flex', alignItems:'center'
    }}>
      {/* Manchas de cor suaves */}
      <div style={{
        position:'absolute', top:'-10%', right:'-5%', width:400, height:400,
        borderRadius:'50%', background:'radial-gradient(circle, rgba(255,154,77,0.12) 0%, transparent 70%)',
        zIndex:0
      }}/>
      <div style={{
        position:'absolute', bottom:'-15%', left:'-10%', width:500, height:500,
        borderRadius:'50%', background:'radial-gradient(circle, rgba(127,184,217,0.1) 0%, transparent 70%)',
        zIndex:0
      }}/>

      <FloatingDoodles isMobile={isMobile}/>

      <div style={{
        maxWidth:1200, margin:'0 auto',
        padding: isMobile?'0 20px':'0 48px',
        position:'relative', zIndex:10, width:'100%',
        paddingTop: isMobile ? 130 : 0
      }}>
        <div style={{
          display:'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1.1fr 0.9fr',
          gap: isMobile?48:60, alignItems:'center'
        }}>

          {/* Texto */}
          <div>
            <motion.div
              initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.1}}
              style={{
                display:'inline-flex',alignItems:'center',gap:8,
                background:'#fff',border:'1.5px solid #FFE4CC',borderRadius:30,
                padding:'8px 18px',marginBottom:26,boxShadow:'var(--shadow)'
              }}
            >
              <Sparkles size={15} color="var(--orange)"/>
              <span style={{color:'var(--orange-deep)',fontSize:13,fontWeight:700}}>
                Matrículas abertas para 2026
              </span>
            </motion.div>

            <motion.h1
              className="quicksand"
              initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}
              transition={{duration:0.7,delay:0.2}}
              style={{
                fontSize: isMobile?'clamp(32px,8vw,42px)':'clamp(42px,4.5vw,58px)',
                fontWeight:700, lineHeight:1.25, color:'#3A3A3A', marginBottom:20
              }}
            >
              Seu filho aprendendo<br/>
              com <span style={{color:'var(--orange)'}}>carinho</span> e{' '}
              <span style={{color:'var(--orange)'}}>dedicação</span>
            </motion.h1>

            <motion.p
              initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4}}
              style={{
                color:'#8A8A8A', lineHeight:1.8, fontSize: isMobile?15:17,
                maxWidth:480, marginBottom:36, fontWeight:400
              }}
            >
              Reforço escolar do 1º ao 9º ano, com turmas pequenas, professores
              acolhedores e um ambiente onde aprender é leve e gostoso.
            </motion.p>

            <motion.div
              initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.55}}
              style={{display:'flex',gap:14,flexWrap:'wrap',marginBottom:44}}
            >
              <a href="#cta" style={{
                display:'flex',alignItems:'center',gap:8,
                background:'var(--orange)',color:'#fff',padding:'16px 32px',
                textDecoration:'none',fontWeight:700,fontSize:15,borderRadius:30,
                boxShadow:'var(--shadow-lg)',transition:'transform 0.25s'
              }}
                onMouseEnter={e=>e.currentTarget.style.transform='translateY(-3px)'}
                onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}
              >
                Agendar Visita <ArrowRight size={17}/>
              </a>
              <a href="#sobre" style={{
                display:'flex',alignItems:'center',gap:8,
                background:'#fff',border:'1.5px solid #FFE4CC',color:'#3A3A3A',padding:'16px 32px',
                textDecoration:'none',fontWeight:700,fontSize:15,borderRadius:30,
                transition:'all 0.25s'
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--orange)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='#FFE4CC'}}
              >
                Conhecer Método
              </a>
            </motion.div>

            {/* Avaliação social */}
            <motion.div
              initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.7}}
              style={{display:'flex',alignItems:'center',gap:12}}
            >
              <div style={{display:'flex',gap:2}}>
                {[...Array(5)].map((_,i)=>(
                  <Star key={i} size={16} fill="var(--yellow-chalk)" color="var(--yellow-chalk)"/>
                ))}
              </div>
              <span style={{fontSize:13,color:'#8A8A8A',fontWeight:600}}>
                4.9/5 — mais de 200 famílias satisfeitas
              </span>
            </motion.div>
          </div>

          {/* Card 3D */}
          <motion.div
            initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}
            transition={{duration:0.8,delay:0.3}}
            onMouseMove={handleMouseMove}
            onMouseLeave={()=>setTilt({x:0,y:0})}
            style={{ perspective:1000 }}
          >
            <motion.div
              animate={{ rotateY: tilt.x, rotateX: tilt.y }}
              transition={{ type:'spring', stiffness:150, damping:20 }}
              style={{
                background:'linear-gradient(160deg, #FFB87A 0%, #FF9A4D 100%)',
                borderRadius:28, padding: isMobile?'32px':'40px',
                boxShadow:'var(--shadow-lg)', position:'relative', overflow:'hidden',
                transformStyle:'preserve-3d'
              }}
            >
              {/* Decorative shapes inside card */}
              <div style={{
                position:'absolute', top:-30, right:-30, width:120, height:120,
                borderRadius:'50%', background:'rgba(255,255,255,0.15)'
              }}/>
              <div style={{
                position:'absolute', bottom:-20, left:-20, width:90, height:90,
                borderRadius:'50%', background:'rgba(255,255,255,0.1)'
              }}/>

              <div style={{ position:'relative', zIndex:2 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:28 }}>
                  <PencilSVG size={isMobile?44:56} color="#fff"/>
                  <StarSVG size={isMobile?28:34} color="#FFE8C9"/>
                </div>

                <h3 className="quicksand" style={{ color:'#fff', fontSize: isMobile?22:26, fontWeight:700, marginBottom:8 }}>
                  Turmas Pequenas
                </h3>
                <p style={{ color:'rgba(255,255,255,0.9)', fontSize:14, lineHeight:1.6, marginBottom:24 }}>
                  Máximo de 8 alunos por turma, garantindo atenção individual
                  e aprendizado no ritmo de cada criança.
                </p>

                <div style={{
                  display:'grid', gridTemplateColumns:'1fr 1fr', gap:14
                }}>
                  {[
                    { n:'8', l:'Alunos/turma' },
                    { n:'15', l:'Anos de história' },
                    { n:'95%', l:'Aprovação' },
                    { n:'1º-9º', l:'Anos atendidos' },
                  ].map((s,i)=>(
                    <div key={i} style={{
                      background:'rgba(255,255,255,0.15)', borderRadius:14,
                      padding:'14px 16px'
                    }}>
                      <div className="quicksand" style={{ fontSize:22, fontWeight:700, color:'#fff' }}>{s.n}</div>
                      <div style={{ fontSize:10.5, color:'rgba(255,255,255,0.85)', marginTop:2 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}