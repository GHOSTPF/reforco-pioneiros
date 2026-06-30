import Nav from './components/Nav';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Materias from './components/Materias';
import Metodologia from './components/Metodologia';
import Depoimentos from './components/Depoimentos';
import CTA from './components/CTA';

export default function App() {
  return (
    <>
      <Nav/>
      <main>
        <Hero/>
        <Sobre/>
        <Materias/>
        <Metodologia/>
        <Depoimentos/>
        <CTA/>
      </main>
      <footer style={{
        background:'#fff', borderTop:'1px solid #FFE4CC',
        padding:'22px 48px', display:'flex',
        justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12
      }}>
        <span style={{ fontSize:13, color:'#8A8A8A' }}>
          © 2026 Reforço Pioneiros. Todos os direitos reservados.
        </span>
        <a href="https://wa.me/5583999999999" target="_blank" rel="noopener noreferrer" style={{
          fontSize:13, color:'var(--orange)', textDecoration:'none', fontWeight:700
        }}>
          Fale conosco →
        </a>
      </footer>
    </>
  );
}