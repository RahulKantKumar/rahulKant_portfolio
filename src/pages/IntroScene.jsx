import Portrait from "../components/Portrait.jsx";
import TodoNote from "../components/TodoNote.jsx";

export default function IntroScene() {
  return (
    <>
      
      
      <div id="cur"></div>
      
      
      <main className="intro"><div className="pin">
      <div id="wrap">
      <div aria-hidden="true" className="ghost">REACT NATIVE TYPESCRIPT NODE.JS OFFLINE-FIRST REACT NATIVE TYPESCRIPT NODE.JS OFFLINE-FIRST</div>
      <div className="px cloud" data-d="-30" style={{left:"90px",top:"150px",width:"260px",height:"70px"}}></div>
      <div className="px cloud" data-d="40" style={{left:"880px",top:"340px",width:"240px",height:"60px"}}></div>
      <div aria-hidden="true" className="hi" id="hi"><small>Hi, I’m</small><h1>Rahul Kant Kumar</h1><p>Mobile-first engineer · React Native · React · TypeScript</p></div>
      <div className="px top"></div><div className="px front"></div><div className="px shadow"></div>
      <div className="px" data-d="26" style={{left:"210px",top:"270px",fontSize:"60px",color:"#34d3c0"}}>✦</div>
      <TodoNote />
      <div className="rig"><div className="lid"><div className="scr" id="scr"></div></div><div className="base"></div></div>
      <div className="px mug" data-d="-10"><div className="rim"></div><div className="hd"></div><div className="ey" style={{left:"14px"}}><b className="pup"></b></div><div className="ey" style={{right:"14px"}}><b className="pup"></b></div></div>
      <div className="px" data-d="14" style={{left:"1020px",top:"392px",width:"130px",height:"190px"}}>
      <i className="lf2" style={{bottom:"60px",width:"50px",height:"120px",marginLeft:"-25px",background:"#2f9e55",transform:"rotate(-8deg)"}}></i><i className="lf2" style={{bottom:"58px",width:"44px",height:"100px",marginLeft:"-40px",background:"#3fbf6a",transform:"rotate(-34deg)"}}></i><i className="lf2" style={{bottom:"58px",width:"44px",height:"104px",marginLeft:"-6px",background:"#26874a",transform:"rotate(30deg)"}}></i><i className="lf2" style={{bottom:"56px",width:"40px",height:"78px",marginLeft:"-52px",background:"#58c26b",transform:"rotate(-62deg)"}}></i><i className="lf2" style={{bottom:"56px",width:"40px",height:"80px",marginLeft:"12px",background:"#3fbf6a",transform:"rotate(60deg)"}}></i>
      <div className="pp" style={{left:"25px",width:"80px",height:"64px",background:"linear-gradient(90deg,#fff,#e4e1f5)",boxShadow:"inset -8px -6px 12px #0002"}}><div style={{position:"absolute",left:"0",right:"0",top:"14px",height:"10px",background:"#ff7a9c"}}></div></div></div>
      </div>
      <div aria-hidden="true" id="wrapM">
      <div className="ghost">REACT NATIVE TYPESCRIPT NODE.JS OFFLINE-FIRST REACT NATIVE TYPESCRIPT NODE.JS OFFLINE-FIRST</div>
      <div className="px cloud" style={{left:"24px",top:"120px",width:"170px",height:"50px"}}></div><div className="px cloud" style={{left:"240px",top:"470px",width:"160px",height:"44px"}}></div>
      <div className="hi" id="hiM"><small>Hi, I’m</small><h1>Rahul Kant<br />Kumar</h1><p>Mobile-first engineer · React Native · React · TypeScript</p></div>
      <div className="px top"></div><div className="px front"></div><div className="px shadow"></div>
      <div className="rig"><div className="phone"><div className="scr" id="scrM"></div></div></div>
      <div className="mprop" style={{left:"26px",bottom:"84px",width:"96px",height:"104px",transform:"scale(.8)",transformOrigin:"0 100%"}}><div className="px mug" style={{left:"0",top:"0"}}><div className="rim"></div><div className="hd"></div><div className="ey" style={{left:"14px"}}><b className="pup"></b></div><div className="ey" style={{right:"14px"}}><b className="pup"></b></div></div></div>
      <div className="mprop" style={{left:"338px",bottom:"78px",width:"130px",height:"190px",transform:"scale(.62)",transformOrigin:"0 100%"}}>
      <i className="lf2" style={{bottom:"60px",width:"50px",height:"120px",marginLeft:"-25px",background:"#2f9e55",transform:"rotate(-8deg)"}}></i><i className="lf2" style={{bottom:"58px",width:"44px",height:"100px",marginLeft:"-40px",background:"#3fbf6a",transform:"rotate(-34deg)"}}></i><i className="lf2" style={{bottom:"58px",width:"44px",height:"104px",marginLeft:"-6px",background:"#26874a",transform:"rotate(30deg)"}}></i><i className="lf2" style={{bottom:"56px",width:"40px",height:"78px",marginLeft:"-52px",background:"#58c26b",transform:"rotate(-62deg)"}}></i><i className="lf2" style={{bottom:"56px",width:"40px",height:"80px",marginLeft:"12px",background:"#3fbf6a",transform:"rotate(60deg)"}}></i>
      <div className="pp" style={{left:"25px",width:"80px",height:"64px",background:"linear-gradient(90deg,#fff,#e4e1f5)",boxShadow:"inset -8px -6px 12px #0002"}}><div style={{position:"absolute",left:"0",right:"0",top:"14px",height:"10px",background:"#ff7a9c"}}></div></div></div>
      <TodoNote mobile />
      </div>
      <button aria-label="Enter the portfolio" aria-live="polite" aria-atomic="true" className="cue" id="cue">Scroll to enter · press Enter</button>
      <div className="fl folio" id="folio">
      <div className="nav"><a aria-label="Back to top" href="#">Rahul Kant Kumar</a><div><a href="#work">Work</a><a href="#personal">Projects</a><a href="#skills">Skills</a><a href="#about-contact">Contact</a></div></div>
      <div>
      <div className="who rise"><Portrait className="me av"/><span>Software Engineer <small>Deloitte Consulting India · Hyderabad</small></span></div>
      <h1 className="rise">I build applications that keep working, even offline.</h1>
      <p className="rise">Software engineer with 4+ years of experience taking products from implementation to production across mobile, web and desktop. My strongest focus is React Native, reliable app architecture and thoughtful frontend experiences.</p>
      <div className="btns rise"><a className="pillbtn" download="" href="Rahul%20Kant_React%20Native.pdf">Download resume</a></div>
      </div>
      <div className="mkwrap rise">
      <div className="mk"><div className="stage">
      <div className="pl l0"><h5>On-device storage</h5><div className="layer-art storage-art"><i></i><i></i><i></i></div><p>Saved locally, ready when connectivity returns.</p><em>storage</em></div>
      <div className="pl l1"><h5>Background sync</h5><div className="layer-art sync-art"><i>↗</i><b>↔</b><i>↙</i></div><p>Queued changes travel safely between device and services.</p><em>api + sync</em></div>
      <div className="pl l2"><h5>Application state</h5><div className="layer-art state-art"><i></i><i></i><i></i><b></b></div><p>One clear picture of what is loading, saved or waiting.</p><em>state</em></div>
      <div className="pl l3"><h5>App experience</h5><div className="layer-art screen-art">
      <div className="screen-status"><i></i><i></i></div>
      <div className="screen-greeting">Good morning</div>
      <div className="screen-balance"><small>OVERVIEW</small><b>₹24,850</b><i></i></div>
      <div className="screen-actions"><i>＋</i><i>↗</i><i>⌕</i></div>
      <div className="screen-lines"><i></i><i></i></div>
      </div><p>Simple screens that make complex work feel clear.</p><em>screens</em></div>
      </div></div>
      </div>
      <div className="mlayers rise" id="mlayers"><div className="mtrack"></div><div className="mdots"></div></div>
      </div>
      </div></main>
      
      
    </>
  );
}
