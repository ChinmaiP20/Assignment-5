import { useState } from 'react'
import './ResumeBuilder.css'

const TABS = ['Basics', 'Education', 'Experience', 'Skills', 'Achievements']

function Field({ label, children }) {
  return (
    <div className="rb-field">
      <label>{label}</label>
      {children}
    </div>
  )
}

function Card({ onDelete, children }) {
  return (
    <div className="rb-card">
      <button className="rb-del" onClick={onDelete}>✕</button>
      {children}
    </div>
  )
}

export default function ResumeBuilder() {
  const [tab, setTab]     = useState('Basics')
  const [basics, setBasics] = useState({
    name: '', email: '', phone: '', location: '', link: '',
    objective: '', summary: '',
  })
  const [edu,    setEdu]    = useState([])
  const [exp,    setExp]    = useState([])
  const [acad,   setAcad]   = useState('')
  const [soft,   setSoft]   = useState('')
  const [ach,    setAch]    = useState([])

  // Basics
  function onBasics(e) {
    const { name, value } = e.target
    setBasics(b => ({ ...b, [name]: value }))
  }

  // Education
  function addEdu() { setEdu(e => [...e, { id: Date.now(), inst: '', deg: '', year: '', gpa: '' }]) }
  function updEdu(id, key, val) { setEdu(e => e.map(x => x.id === id ? { ...x, [key]: val } : x)) }
  function delEdu(id) { setEdu(e => e.filter(x => x.id !== id)) }

  // Experience
  function addExp() { setExp(e => [...e, { id: Date.now(), company: '', role: '', duration: '', desc: '' }]) }
  function updExp(id, key, val) { setExp(e => e.map(x => x.id === id ? { ...x, [key]: val } : x)) }
  function delExp(id) { setExp(e => e.filter(x => x.id !== id)) }

  // Achievements
  function addAch() { setAch(a => [...a, { id: Date.now(), text: '' }]) }
  function updAch(id, val) { setAch(a => a.map(x => x.id === id ? { ...x, text: val } : x)) }
  function delAch(id) { setAch(a => a.filter(x => x.id !== id)) }

  const acadList = acad.split(',').map(s => s.trim()).filter(Boolean)
  const softList = soft.split(',').map(s => s.trim()).filter(Boolean)

  return (
    <div className="rb-wrap">
      {/* ── Left Editor ── */}
      <div className="rb-editor">
        <div className="rb-tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={`rb-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >{t}</button>
          ))}
        </div>

        <div className="rb-pane">
          {tab === 'Basics' && (
            <>
              <div className="rb-row2">
                <Field label="Full Name">
                  <input name="name" value={basics.name} onChange={onBasics} placeholder="Jane Doe" />
                </Field>
                <Field label="Email">
                  <input name="email" value={basics.email} onChange={onBasics} placeholder="jane@email.com" />
                </Field>
              </div>
              <div className="rb-row2">
                <Field label="Phone">
                  <input name="phone" value={basics.phone} onChange={onBasics} placeholder="+91 98765 43210" />
                </Field>
                <Field label="Location">
                  <input name="location" value={basics.location} onChange={onBasics} placeholder="Pune, Maharashtra" />
                </Field>
              </div>
              <Field label="LinkedIn / Portfolio">
                <input name="link" value={basics.link} onChange={onBasics} placeholder="linkedin.com/in/janedoe" />
              </Field>
              <Field label="Career Objective">
                <textarea name="objective" value={basics.objective} onChange={onBasics} rows={3}
                  placeholder="A brief 2–3 sentence career goal…" />
              </Field>
              <Field label="Professional Summary">
                <textarea name="summary" value={basics.summary} onChange={onBasics} rows={4}
                  placeholder="Highlight your core strengths and experience…" />
              </Field>
            </>
          )}

          {tab === 'Education' && (
            <>
              {edu.map(e => (
                <Card key={e.id} onDelete={() => delEdu(e.id)}>
                  <Field label="Institution">
                    <input value={e.inst} onChange={ev => updEdu(e.id, 'inst', ev.target.value)} placeholder="IIT Bombay" />
                  </Field>
                  <div className="rb-row2">
                    <Field label="Degree">
                      <input value={e.deg} onChange={ev => updEdu(e.id, 'deg', ev.target.value)} placeholder="B.Tech CSE" />
                    </Field>
                    <Field label="Year">
                      <input value={e.year} onChange={ev => updEdu(e.id, 'year', ev.target.value)} placeholder="2020–2024" />
                    </Field>
                  </div>
                  <Field label="CGPA / %">
                    <input value={e.gpa} onChange={ev => updEdu(e.id, 'gpa', ev.target.value)} placeholder="8.6 / 10" />
                  </Field>
                </Card>
              ))}
              <button className="rb-add" onClick={addEdu}>+ Add Education</button>
            </>
          )}

          {tab === 'Experience' && (
            <>
              {exp.map(e => (
                <Card key={e.id} onDelete={() => delExp(e.id)}>
                  <Field label="Company / Organisation">
                    <input value={e.company} onChange={ev => updExp(e.id, 'company', ev.target.value)} placeholder="Google" />
                  </Field>
                  <div className="rb-row2">
                    <Field label="Role">
                      <input value={e.role} onChange={ev => updExp(e.id, 'role', ev.target.value)} placeholder="Software Intern" />
                    </Field>
                    <Field label="Duration">
                      <input value={e.duration} onChange={ev => updExp(e.id, 'duration', ev.target.value)} placeholder="May–Aug 2023" />
                    </Field>
                  </div>
                  <Field label="Description">
                    <textarea value={e.desc} onChange={ev => updExp(e.id, 'desc', ev.target.value)}
                      rows={2} placeholder="Key responsibilities and achievements…" />
                  </Field>
                </Card>
              ))}
              <button className="rb-add" onClick={addExp}>+ Add Experience / Internship</button>
            </>
          )}

          {tab === 'Skills' && (
            <>
              <Field label="Academic Skills (comma-separated)">
                <textarea value={acad} onChange={e => setAcad(e.target.value)} rows={3}
                  placeholder="Data Structures, Algorithms, Machine Learning…" />
              </Field>
              <Field label="Non-Academic Skills (comma-separated)">
                <textarea value={soft} onChange={e => setSoft(e.target.value)} rows={3}
                  placeholder="Leadership, Public Speaking, Photography…" />
              </Field>
            </>
          )}

          {tab === 'Achievements' && (
            <>
              {ach.map(a => (
                <Card key={a.id} onDelete={() => delAch(a.id)}>
                  <Field label="Achievement / Award">
                    <input value={a.text} onChange={e => updAch(a.id, e.target.value)}
                      placeholder="1st Place – Hackathon 2023" />
                  </Field>
                </Card>
              ))}
              <button className="rb-add" onClick={addAch}>+ Add Achievement</button>
            </>
          )}
        </div>
      </div>

      {/* ── Right Preview ── */}
      <div className="rb-preview">
        {!basics.name && (
          <p className="rb-empty">Fill in your details on the left to see the preview here.</p>
        )}
        {basics.name && (
          <div className="pv">
            <div className="pv-name">{basics.name}</div>
            <div className="pv-contact">
              {[basics.email, basics.phone, basics.location, basics.link].filter(Boolean).join(' · ')}
            </div>

            {basics.objective && (
              <div className="pv-obj">{basics.objective}</div>
            )}

            {basics.summary && (
              <Section title="Professional Summary">
                <p className="pv-text">{basics.summary}</p>
              </Section>
            )}

            {edu.filter(e => e.inst || e.deg).length > 0 && (
              <Section title="Education">
                {edu.filter(e => e.inst || e.deg).map(e => (
                  <div key={e.id} className="pv-item">
                    <div className="pv-item-head">
                      <span>{e.deg}</span><span>{e.year}</span>
                    </div>
                    <div className="pv-item-sub">{e.inst}{e.gpa ? ` · ${e.gpa}` : ''}</div>
                  </div>
                ))}
              </Section>
            )}

            {exp.filter(e => e.company || e.role).length > 0 && (
              <Section title="Experience &amp; Internships">
                {exp.filter(e => e.company || e.role).map(e => (
                  <div key={e.id} className="pv-item">
                    <div className="pv-item-head">
                      <span>{e.role}</span><span>{e.duration}</span>
                    </div>
                    <div className="pv-item-sub">{e.company}</div>
                    {e.desc && <div className="pv-text">{e.desc}</div>}
                  </div>
                ))}
              </Section>
            )}

            {(acadList.length > 0 || softList.length > 0) && (
              <Section title="Skills">
                {acadList.length > 0 && (
                  <div className="pv-skill-group">
                    <div className="pv-skill-label">Academic</div>
                    <div className="pv-tags">
                      {acadList.map(s => <span key={s} className="pv-tag">{s}</span>)}
                    </div>
                  </div>
                )}
                {softList.length > 0 && (
                  <div className="pv-skill-group">
                    <div className="pv-skill-label">Non-Academic</div>
                    <div className="pv-tags">
                      {softList.map(s => <span key={s} className="pv-tag">{s}</span>)}
                    </div>
                  </div>
                )}
              </Section>
            )}

            {ach.filter(a => a.text).length > 0 && (
              <Section title="Skills &amp; Achievements">
                {ach.filter(a => a.text).map(a => (
                  <div key={a.id} className="pv-ach">• {a.text}</div>
                ))}
              </Section>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="pv-section">
      <div className="pv-sh" dangerouslySetInnerHTML={{ __html: title }} />
      {children}
    </div>
  )
}
