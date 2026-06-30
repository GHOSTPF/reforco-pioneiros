import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle, Phone } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';
import { StarSVG, PencilSVG } from './FloatingDoodles';

export default function CTA() {
  const [ref,inView]=useInView({triggerOnce:true,threshold:0.2});
  const isMobile=useIsMobile();
  return(
    <section id="cta" ref={ref} style={{
      padding:isMobile?'80px 20px':'120px 48px',
      background:'linear-gradient(160deg, #FFB87A 0%, #FF9A4D 100%)',
      position:'relative', overflow:'hidden'
    }}>
      {/* Doodles decorativos */}
      <motion.div animate={{rotate:[0,10,-10,0],y:[0,-12,0]}} transition={{duration:5,repeat:Infinity}}
        style={{position:'absolute',top:'10%',left:'6%'}}>
        <StarSVG size={isMobile?24:36} color="rgba(255,255,255,0.5)"/>
      </motion.div>
      <motion.div animate={{rotate:[0,-12,12,0]}} transition={{duration:6,repeat:Infinity}}
        style={{position:'absolute',bottom:'12%',right:'8%'}}>
        <PencilSVG size={isMobile?40:60} color="rgba(255,255,255,0.5)"/>
      </motion.div>

      <div style={{maxWidth:700,margin:'0 auto',textAlign:'center',position:'relative',zIndex:2}}>
        <motion.h2
          className="quicksand"
          initial={{opacity:0,y:30}} animate={inView?{opacity:1,y:0}:{}}
          style={{
            fontSize:isMobile?'clamp(28px,8vw,38px)':'clamp(36px,4vw,52px)',
            fontWeight:700, color:'#fff', lineHeight:1.2, marginBottom:18
          }}
        >
          Vamos cuidar do futuro<br/>do seu filho juntos?
        </motion.h2>
        <motion.p
          initial={{opacity:0}} animate={inView?{opacity:1}:{}} transition={{delay:0.2}}
          style={{color:'rgba(255,255,255,0.9)',fontSize:isMobile?14:16,lineHeight:1.7,marginBottom:40}}
        >
          Agende uma visita sem compromisso e conheça nosso espaço e metodologia.
        </motion.p>

        <motion.div
          initial={{opacity:0,y:16}} animate={inView?{opacity:1,y:0}:{}} transition={{delay:0.3}}
          style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap'}}
        >
          <a href="https://wa.me/5583999999999" target="_blank" rel="noopener noreferrer" style={{
            display:'flex',alignItems:'center',gap:10,
            background:'#fff',color:'var(--orange-deep)',padding:'17px 36px',
            textDecoration:'none',fontWeight:700,fontSize:15,borderRadius:30,
            boxShadow:'0 8px 30px rgba(0,0,0,0.15)',transition:'transform 0.25s'
          }}
            onMouseEnter={e=>e.currentTarget.style.transform='translateY(-3px) scale(1.02)'}
            onMouseLeave={e=>e.currentTarget.style.transform='translateY(0) scale(1)'}
          >
            <MessageCircle size={19}/> Falar no WhatsApp
          </a>
          <a href="tel:+5583999999999" style={{
            display:'flex',alignItems:'center',gap:10,
            border:'2px solid rgba(255,255,255,0.6)',color:'#fff',padding:'17px 36px',
            textDecoration:'none',fontWeight:700,fontSize:15,borderRadius:30,
            transition:'all 0.25s'
          }}
            onMouseEnter={e=>e.currentTarget.style.borderColor='#fff'}
            onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(255,255,255,0.6)'}
          >
            <Phone size={18}/> Ligar Agora
          </a>
        </motion.div>
      </div>
    </section>
  );
}