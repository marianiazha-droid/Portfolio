import { Shot, Portrait } from '../components/Shot';

// ====== EDIT YOUR CONTENT HERE ======
const EMAIL = 'your-email@example.com';
const WHATSAPP = '60123456789'; // country code, no + or spaces
const WHATSAPP_DISPLAY = '+60 12-345 6789';
const LINKS = [
  { name: 'LinkedIn', url: '#' },
  { name: 'Canva portfolio', url: '#' },
  { name: 'itch.io', url: '#' },
  { name: 'GitHub', url: '#' },
];

const disciplines = [
  { n: '01', title: 'UI/UX & Interactive Multimedia', text: 'Designing app screens, posters and interactive experiences that are clear and easy to use.', tags: ['UI/UX', 'Photoshop', 'Canva'] },
  { n: '02', title: 'Mobile & Web Applications', text: 'Building apps and systems with databases, from student club management to a health app.', tags: ['Flutter', 'Firebase', 'PHP', 'MySQL'] },
  { n: '03', title: 'Games & VR', text: 'Making 3D games and VR simulations that people can play and test.', tags: ['Unity', 'C#', 'Oculus'] },
  { n: '04', title: 'Business & Systems Analysis', text: 'Planning projects, gathering requirements and documenting systems in an Agile way.', tags: ['Agile', 'ClickUp', 'Power BI'] },
];

const tools = ['Flutter', 'Firebase', 'PHP', 'MySQL', 'Unity', 'C#', 'Adobe Photoshop', 'Canva', 'Power BI', 'ClickUp'];

const projects = [
  { title: 'Sail & Stay', color: 'c1', img: 'sailstay.png', label: 'Course project · Multimedia Development Workshop', text: 'A tourism mobile app where users choose an island, book it and pay. I planned the work in an Agile way, tracked milestones on a ClickUp Gantt chart and presented a full demo.', tags: ['UI/UX', 'Agile', 'ClickUp'], link: { text: 'View demo', url: '#' } },
  { title: 'Smart Chronic Care', color: 'c5', img: 'smartchroniccare.png', label: 'Final Year Project · In progress', text: 'Write 1 or 2 lines here: who the app is for, the problem it solves and what you built.', tags: ['Flutter', 'Firebase'] },
  { title: 'VR Housekeeping Simulator', color: 'c2', img: 'vr-kitchen.png', label: 'Team Project · 3 members', text: 'A three-part cleaning simulator in Unity. I developed the kitchen, where players clean and organise. It ran smoothly on an Oculus headset during the presentation.', tags: ['Unity', 'C#', 'Oculus'] },
  { title: '3D Zombie Shooter', color: 'c3', img: 'zombie.png', label: 'Team Project · 3 members', text: 'A survival-style game. I built Level 1, a medieval city, and scripted player controls, shooting and zombie behaviour. The screen shows health and zombies killed.', tags: ['Unity', 'C#', 'Level design'] },
  { title: 'MyFKClub', color: 'c4', img: 'myfkclub.png', label: 'Course project · BCS2243', text: 'A student club and event management system for the Faculty of Computing at UMPSA.', tags: ['PHP', 'MySQL', 'HTML/CSS'] },
];

const others = [
  { title: 'Dapur Kita 1.0', color: 'c4', img: 'dapurkita.png', name: 'Dapur Kita 1.0 poster', sub: 'Yayasan UMPSA, Canva' },
  { title: 'Mazarah Banner', color: 'c3', img: 'banner.png', name: 'Breakfast stall banner', sub: 'SULAM Innovative 2024' },
  { title: 'Deechoqo', color: 'c2', img: 'deechoqo.png', name: 'Deechoqo poster', sub: 'Technopreneurship' },
  { title: 'Blood Donation', color: 'c1', img: 'animation.png', name: '3D animation', sub: '3D Animation course' },
];

const record = [
  { when: '2023–27', title: 'B.CS (Hons) Graphic Technology & Multimedia', text: 'Final year, Faculty of Computing, Universiti Malaysia Pahang Al-Sultan Abdullah', type: 'Study' },
  { when: 'Year 1', title: 'Highest Excellence Award', text: 'Anugerah Tertinggi Kecemerlangan, Bachelor of Computer Science (Graphic Technology & Multimedia)', type: 'Award' },
  { when: 'Add year', title: 'Adobe Photoshop', text: 'Certificate of competency, professional competency training', type: 'Certification' },
  { when: '2025', title: 'Multimedia Committee, Dapur Kita 1.0', text: 'Designed and finalised the programme poster with the Yayasan UMPSA manager', type: 'Leadership' },
  { when: '2024', title: 'SULAM Innovative', text: 'Made a free banner for a local breakfast stall in Pekan, still in use today', type: 'Community' },
];
// ====== END OF CONTENT ======

export default function Home() {
  return (
    <>
      <div className="wrap">
        <nav>
          <b>Mariani</b>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a className="pill" href="/resume.pdf">Resume ↗</a></li>
          </ul>
        </nav>

        <header className="hero">
          <div>
            <span className="status"><i></i>Seeking internship, 22 Feb to 7 Aug 2027</span>
            <h1>Siti Mariani binti Azha</h1>
            <p className="lead">I'm a UI/UX and interactive multimedia student, moving into business and systems analysis.</p>
            <p className="lead">I design and build mobile apps, games and VR experiences, and I like turning user needs into clear, working solutions.</p>
            <div className="btns">
              <a className="btn main" href="#contact">Contact</a>
              <a className="btn alt" href="/resume.pdf">Resume ↗</a>
            </div>
          </div>
          <Portrait />
        </header>

        <section id="about">
          <p className="eyebrow">(01) What I do</p>
          <h2>Core disciplines</h2>
          <p className="sub">Final-year Computer Science (Graphic Technology & Multimedia) student at UMPSA. Highest Excellence Award recipient in Year 1.</p>
          <div className="cards">
            {disciplines.map((d) => (
              <div className="card" key={d.n}>
                <b>{d.n}</b>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <ul className="tags">{d.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="eyebrow">(02) Tools</p>
          <h2>Tools of the trade</h2>
          <ul className="stack">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="langs"><b>Languages:</b> Bahasa Melayu, English</p>
        </section>

        <section id="work">
          <p className="eyebrow">(03) Selected work</p>
          <h2>Projects</h2>
          <p className="sub">Course, final year and community projects. Add your screenshots in public/images.</p>
          <div className="projects">
            {projects.map((p) => (
              <article className="proj" key={p.title}>
                <Shot color={p.color} title={p.title} src={`/images/${p.img}`} alt={`${p.title} preview`} />
                <div className="body">
                  <span className="label">{p.label}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {p.link && <a href={p.link.url}>{p.link.text} ↗</a>}
                </div>
              </article>
            ))}
          </div>

          <h3 style={{ marginTop: '3rem', fontSize: '1.5rem' }}>Other projects</h3>
          <div className="others">
            {others.map((o) => (
              <div className="other" key={o.title}>
                <Shot color={o.color} title={o.title} src={`/images/${o.img}`} alt={o.name} />
                <p>{o.name}<small>{o.sub}</small></p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="eyebrow">(04) Experience & awards</p>
          <h2>Track record</h2>
          <div className="table">
            {record.map((r) => (
              <div className="tr" key={r.title}>
                <div className="when">{r.when}</div>
                <div><b>{r.title}</b><span>{r.text}</span></div>
                <div className="type">{r.type}</div>
              </div>
            ))}
            <div className="tr now">
              <div className="when">Present</div>
              <div><b>Seeking an internship</b><span>Available 22 Feb to 7 Aug 2027 for UI/UX, business analysis, systems analysis and data analysis roles</span></div>
              <div className="type"><a href="#contact">Open to offers ↗</a></div>
            </div>
          </div>
        </section>
      </div>

      <section className="contact" id="contact">
        <div className="wrap">
          <p className="eyebrow">(05) Contact</p>
          <h2>Get in touch</h2>
          <p>Open to internships from 22 February to 7 August 2027.</p>
          <dl className="cgrid">
            <div><dt>Email</dt><dd>{EMAIL}</dd><a className="btn" href={`mailto:${EMAIL}`}>Send an email ↗</a></div>
            <div><dt>WhatsApp</dt><dd>{WHATSAPP_DISPLAY}</dd><a className="btn" href={`https://wa.me/${WHATSAPP}?text=Hi%20Mariani%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.`}>Message on WhatsApp ↗</a></div>
          </dl>
          <div className="links">{LINKS.map((l) => <a key={l.name} href={l.url}>{l.name} ↗</a>)}</div>
        </div>
      </section>
      <footer className="wrap">© 2026 Siti Mariani binti Azha</footer>
    </>
  );
}
