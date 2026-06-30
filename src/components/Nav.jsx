import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, BookOpen } from 'lucide-react';
import useIsMobile from '../hooks/useIsMobile';

const links=[['Sobre','#sobre'],['Matérias','#materias'],['Metodologia','#metodologia'],['Depoimentos','#depoimentos']];

export default function Nav() {
  const [scrolled,setScrolled]=useState(false);
  const [open,setOpen]=useState(false);
  const isMobile=useIsMobile();

  useEffect(()=>{
    const h=()=>setScrolled(window.scrollY>40);
    window.addEventListener('scroll',h);
    return()=>window.removeEventListener('scroll',h);
  },[]);

  return(
    <>
      <motion.nav
        initial={{y:-80,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.6}}
        style={{
          position:'fixed',top:0,left:0,right:0,zIndex:200,
          padding:isMobile?'14px 20px':'16px 48px',
          display:'flex',alignItems:'center',justifyContent:'space-between',
          background: scrolled||open ? 'rgba(255,255,255,0.95)' : 'transparent',
          backdropFilter: scrolled||open ? 'blur(12px)' : 'none',
          borderBottom: scrolled&&!open ? '1px solid #FFE4CC' : 'none',
          transition:'all 0.3s'
        }}
      >
        <div className="quicksand" style={{display:'flex',alignItems:'center',gap:10,zIndex:201}}>
          <div style={{
            width:38,height:38,borderRadius:12,background:'var(--orange)',
            display:'flex',alignItems:'center',justifyContent:'center',color:'#fff'
          }}><BookOpen size={19}/></div>
          <span style={{fontWeight:700,fontSize:17,color:'#3A3A3A'}}>
            Reforço <span style={{color:'var(--orange)'}}>Pioneiros</span>
          </span>
        </div>

        {!isMobile&&(
          <div style={{display:'flex',gap:30}}>
            {links.map(([l,h])=>(
              <a key={l} href={h} style={{
                color:'#8A8A8A',textDecoration:'none',fontSize:14,fontWeight:600,
                transition:'color 0.25s'
              }}
                onMouseEnter={e=>e.target.style.color='var(--orange)'}
                onMouseLeave={e=>e.target.style.color='#8A8A8A'}
              >{l}</a>
            ))}
          </div>
        )}

        {!isMobile&&(
          <a href="#cta" style={{
            background:'var(--orange)',color:'#fff',padding:'11px 26px',
            textDecoration:'none',fontSize:14,fontWeight:700,borderRadius:30,
            boxShadow:'var(--shadow)',transition:'transform 0.25s'
          }}
            onMouseEnter={e=>e.target.style.transform='translateY(-2px) scale(1.03)'}
            onMouseLeave={e=>e.target.style.transform='translateY(0) scale(1)'}
          >Matricule-se</a>
        )}

        {isMobile&&(
          <button onClick={()=>setOpen(v=>!v)} style={{background:'none',border:'none',cursor:'pointer',color:'var(--orange)',zIndex:201}}>
            {open?<X size={24}/>:<Menu size={24}/>}
          </button>
        )}
      </motion.nav>

      <AnimatePresence>
        {isMobile&&open&&(
          <motion.div
            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            style={{
              position:'fixed',inset:0,background:'rgba(255,255,255,0.98)',
              zIndex:199,display:'flex',flexDirection:'column',
              alignItems:'center',justifyContent:'center',gap:0
            }}
          >
            {links.map(([l,h],i)=>(
              <motion.a key={l} href={h} onClick={()=>setOpen(false)}
                initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}}
                style={{
                  color:'#3A3A3A',textDecoration:'none',fontSize:19,fontWeight:700,
                  padding:'18px 0',width:'100%',textAlign:'center',
                  borderBottom:'1px solid #FFE4CC'
                }}
              >{l}</motion.a>
            ))}
            <motion.a href="#cta" onClick={()=>setOpen(false)}
              initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}
              style={{
                marginTop:32,background:'var(--orange)',color:'#fff',
                padding:'16px 48px',textDecoration:'none',
                fontSize:15,fontWeight:700,borderRadius:30
              }}
            >Matricule-se</motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}