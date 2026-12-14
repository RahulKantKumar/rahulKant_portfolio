import Portrait from "../components/Portrait.jsx";

export default function AboutContact() {
  return (
    <>
      <section className="about-contact" id="about-contact">
      <div className="ac-inner">
      <div className="ac-photo-wrap">
      <Portrait className="me ac-photo rv"/>
      <span className="ac-photo-note">RAHUL KANT KUMAR · SOFTWARE ENGINEER</span>
      </div>
      <div className="ac-copy">
      <div className="ac-kicker rv">A LITTLE ABOUT ME / GET IN TOUCH</div>
      <h2 className="rv">I build applications, and care about how they work.</h2>
      <p className="ac-lead rv">I’m a software engineer focused on mobile experiences, with hands-on experience taking production features from implementation through release. I enjoy solving the details behind dependable applications — from accessible interfaces to offline-first data flows.</p>
      <div className="ac-facts rv">
      <div><strong>4+</strong><span>years in software development</span></div>
      <div><strong>3</strong><span>platforms: mobile, web &amp; desktop</span></div>
      <div><strong>1,000+</strong><span>SKUs supported in my retail app</span></div>
      </div>
      <div className="ac-education rv">Currently · Software Engineer, Deloitte Consulting India Pvt. Ltd. · Hyderabad<br />Education · BBA (Information Technology), Symbiosis Institute of Computer Studies and Research, Pune · 2019–2022</div>
      <div className="ac-contact rv">
      <span className="ac-kicker">HAVE A PROJECT OR AN OPPORTUNITY?</span>
      <a className="ac-email" href="mailto:rahulkantkumar@gmail.com">rahulkantkumar@gmail.com ↗</a>
      <div className="ac-links"><a aria-label="LinkedIn profile" href="https://www.linkedin.com/in/rahul-kant-kumar/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a aria-label="GitHub profile" href="https://github.com/RahulKantKumar" target="_blank" rel="noreferrer">GitHub ↗</a><a download="" href="Rahul%20Kant_React%20Native.pdf">Resume PDF ↓</a></div>
      </div>
      </div>
      </div>
      </section>
      
      
      
      
      
    </>
  );
}
