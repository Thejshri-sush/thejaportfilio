import { useState } from 'react'
import photo from './assets/photo.jpg'
import { profile, projects, about, papers, education, skills, certificates, awards, competitions, workshops, conference } from './data.js'

const sections = ['about', 'projects', 'research', 'skills', 'certificates', 'achievements', 'education', 'contact']
const title = (s) => s[0].toUpperCase() + s.slice(1)

function Projects() {
  const [active, setActive] = useState(0)
  const p = projects[active]
  const go = (i) => setActive((i + projects.length) % projects.length)

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + projects.length) % projects.length
    setActive(next)
    document.getElementById(`tab-${projects[next].id}`).focus()
  }

  return (
    <section id="projects" className="bench">
      <div className="wrap">
        <h2>Pick a project to see how it works</h2>
        <div className="tabs" role="tablist" aria-label="Projects" onKeyDown={onKey}>
          {projects.map((item, i) => (
            <button key={item.id} id={`tab-${item.id}`} role="tab" aria-selected={i === active}
              aria-controls="panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
              {item.tab}
            </button>
          ))}
        </div>
        <div id="panel" role="tabpanel" aria-labelledby={`tab-${p.id}`}>
          <h3>{p.title}</h3>
          {p.status && <p className="status">{p.status}</p>}
          <ol className="flow" key={p.id}>
            <li><strong>Sense</strong>{p.sense}</li>
            <li><strong>Decide</strong>{p.decide}</li>
            <li><strong>Act</strong>{p.act}</li>
          </ol>
          <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          {p.paper && (p.paper.url
            ? <p><a href={p.paper.url} target="_blank" rel="noreferrer">Read the {p.paper.label}</a></p>
            : <p>Published: {p.paper.label}</p>)}
        </div>
        <div className="pager">
          <button onClick={() => go(active - 1)}>Previous project</button>
          <span>{active + 1} of {projects.length}</span>
          <button onClick={() => go(active + 1)}>Next project</button>
        </div>
      </div>
    </section>
  )
}

function Certificates() {
  const topics = ['All', ...new Set(certificates.map((c) => c[2]))]
  const [topic, setTopic] = useState('All')
  const shown = certificates.filter((c) => topic === 'All' || c[2] === topic)

  return (
    <section id="certificates" className="wrap split">
      <h2>Certificates</h2>
      <div>
        <div className="filters" role="group" aria-label="Filter certificates">
          {topics.map((t) => <button key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>)}
        </div>
        <ul className="certs">
          {shown.map(([name, year]) => <li key={name}><span>{name}</span><time>{year}</time></li>)}
        </ul>
      </div>
    </section>
  )
}

function Skills() {
  const [pick, setPick] = useState('Python')
  const usedIn = projects.filter((p) => p.tags.includes(pick))

  return (
    <section id="skills" className="wrap">
      <h2>Skills</h2>
      <p>Choose a tile to see which projects use it.</p>
      <div className="table">
        {skills.map(([group, list], g) => (
          <div key={group} className={`group g${g}`}>
            <h3>{group}</h3>
            <div>{list.map((s) => <button key={s} aria-pressed={s === pick} onClick={() => setPick(s)}>{s}</button>)}</div>
          </div>
        ))}
      </div>
      <p className="used" aria-live="polite">
        <strong>{pick}: </strong>
        {usedIn.length ? `used in ${usedIn.map((p) => p.tab).join(', ')}` : 'part of my skill set'}
      </p>
    </section>
  )
}

function CopyEmail() {
  const [status, setStatus] = useState('Copy email address')
  const copy = () => navigator.clipboard.writeText(profile.email)
    .then(() => setStatus('Email address copied'))
    .catch(() => setStatus('Select the address above to copy it'))
  return <button className="copy" onClick={copy}>{status}</button>
}

export default function App() {
  return (
    <>
      <header className="top">
        <div className="wrap nav">
          <a className="brand" href="#home">{profile.name}</a>
          <nav>{sections.map((id) => <a key={id} href={`#${id}`}>{title(id)}</a>)}</nav>
        </div>
      </header>

      <main>
        <section id="home" className="wrap hero">
          <div>
            <h1>I build systems that notice things and respond.</h1>
            <p>I'm Thejashri, an Information Technology student at Alliance University, specialising in Cloud Computing and building with AI, DevOps and IoT.</p>
            <a className="button" href="#projects">See my projects</a>
            <a className="button ghost" href="#contact">Contact me</a>
          </div>
          <img src={photo} alt="Thejashri S" width="350" height="388" />
        </section>

        <section id="about" className="wrap split">
          <h2>About me</h2>
          <div className="prose">{about.map((t) => <p key={t}>{t}</p>)}</div>
        </section>

        <Projects />

        <section id="research" className="wrap split">
          <h2>Research</h2>
          <div className="papers">
            {papers.map((p) => (
              <article key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.where}</p>
                {p.url && <a href={p.url} target="_blank" rel="noreferrer">Read the paper</a>}
              </article>
            ))}
          </div>
        </section>

        <Skills />

        <Certificates />

        <section id="achievements" className="wrap split">
          <h2>Achievements</h2>
          <div>
            <div className="awards">
              {awards.map(([name, where]) => <article key={name}><h3>{name}</h3><p>{where}</p></article>)}
            </div>
            <h3>Research conference</h3>
            <p><strong>{conference.name}.</strong> {conference.title}. {conference.result}.</p>
            <h3>Hackathons and competitions</h3>
            <ul>{competitions.map((e) => <li key={e}>{e}</li>)}</ul>
            <h3>Workshops and technical events</h3>
            <ul>{workshops.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        </section>

        <section id="education" className="wrap split">
          <h2>Education</h2>
          <div>
            <ol className="timeline">
              {education.map(([when, what, where]) => (
                <li key={what}><time>{when}</time><strong>{what}</strong><span>{where}</span></li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Say hello</h2>
          <p>I'm open to internships and roles. Call, write or connect.</p>
          <ul className="contacts">
            {[
              ['Phone', profile.phone, `tel:${profile.phone.replace(/-/g, '')}`],
              ['Email', profile.email, `mailto:${profile.email}`],
              ['College email', profile.collegeEmail, `mailto:${profile.collegeEmail}`],
              ['LinkedIn', 'theja-shri-s-277377286', profile.linkedin],
              ['GitHub', 'github.com', profile.github],
              ['University', 'alliance.edu.in', 'https://www.alliance.edu.in'],
            ].map(([label, text, url]) => (
              <li key={label}>
                <a href={url} {...(url.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                  <span>{label}</span>{text}
                </a>
              </li>
            ))}
          </ul>
          <p className="end"><CopyEmail /><a href="#home">Back to top</a></p>
        </div>
      </footer>
    </>
  )
}
