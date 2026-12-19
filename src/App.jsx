
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Home,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Pencil,
  Save,
  ShieldCheck,
  Upload,
  User,
  X,
} 
from 'lucide-react'
import './App.css'
const Github = Code2;
const Linkedin = BriefcaseBusiness;
const ADMIN_EMAIL = 'bhuvanendracherukuri365@gmail.com'

const SECTION_NAMES = [
  'profile',
  'about',
  'skills',
  'projects',
  'education',
  'experience',
  'certificates',
  'resume',
  'contact',
  'settings',
]

const DEFAULT_CONTENT = {
  profile: {
    name: 'Bhuvanendra Cherukuri',
    role: 'AI Engineer',
    tagline: 'Building intelligent solutions through AI, software engineering and thoughtful design.',
    location: 'India',
    email: ADMIN_EMAIL,
    github: 'https://github.com/bhuvan0603',
    linkedin: '',
    photo: '',
  },
  about: {
    heading: 'About me',
    description: 'I am an aspiring AI Engineer interested in building practical applications using artificial intelligence, Python and modern web technologies. I enjoy turning ideas into useful software and continuously learning new technologies.',
  },
  skills: {
    items: [
      { name: 'Python', category: 'Programming' },
      { name: 'JavaScript', category: 'Programming' },
      { name: 'React', category: 'Frontend' },
      { name: 'FastAPI', category: 'Backend' },
      { name: 'Machine Learning', category: 'AI & ML' },
      { name: 'Generative AI', category: 'AI & ML' },
      { name: 'Supabase', category: 'Database' },
      { name: 'Git and GitHub', category: 'Tools' },
    ],
  },
  projects: {
    items: [
      {
        title: 'LURA.AI',
        category: 'AI-powered knowledge assistant',
        description: 'An AI-powered knowledge assistant that combines document retrieval, embeddings and language models to answer questions from uploaded files.',
        technologies: ['Python', 'FastAPI', 'React', 'Gemini', 'PostgreSQL'],
        github: 'https://github.com/bhuvan0603/LURA.AI',
        live: 'https://lura-ai-xi.vercel.app/',

      },
      {
        title: 'Face Authentication System',
        category: 'Computer Vision',
        description: 'A face recognition-based authentication application built with a Python backend and React frontend.',
        technologies: ['Python', 'FastAPI', 'React', 'Computer Vision'],
        github: 'https://github.com/bhuvan0603/face-auth-system',
        live: 'https://face-auth-frontend-wine.vercel.app/',
      },
      {
        title: 'Fall and Tremor Detection',
        category: 'AI & Healthcare Technology',
        description: 'An academic project exploring intelligent detection of falls and tremor-related movements.',
        technologies: ['Python', 'Machine Learning', 'Computer Vision'],
        github: '',
        live: '',
      },
    ],
  },
  education: { items: [] },
  experience: { items: [] },
  certificates: { items: [] },
  resume: { url: '', fileName: '', updatedAt: '' },
  contact: {
    email: ADMIN_EMAIL,
    message: 'Have a project or opportunity in mind? I would be happy to hear from you.',
  },
  settings: { showProjects: true, showCertificates: true, showResume: true },
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

function getContent(rows) {
  const result = structuredClone(DEFAULT_CONTENT)
  rows?.forEach((row) => {
    if (SECTION_NAMES.includes(row.section)) {
      result[row.section] = {
        ...result[row.section],
        ...(row.content || {}),
      }
    }
  })
  return result
}

function safeArray(value) {
  return Array.isArray(value) ? value : []
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function PublicPortfolio({ content }) {
  const profile = content.profile || DEFAULT_CONTENT.profile
  const about = content.about || {}
  const skills = safeArray(content.skills?.items)
  const projects = safeArray(content.projects?.items)
  const education = safeArray(content.education?.items)
  const experience = safeArray(content.experience?.items)
  const certificates = safeArray(content.certificates?.items)
  const contact = content.contact || {}
  const resume = content.resume || {}
  const settings = content.settings || {}

  return (
    <main className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#home">
          BC<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a href={`#${item.id}`} key={item.id}>{item.label}</a>
          ))}
        </nav>
        <a className="header-contact" href={`mailto:${contact.email || profile.email}`}>
          Let's talk <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
          <h1>
            {profile.name || 'Bhuvanendra Cherukuri'}
            <span className="hero-role">{profile.role || 'AI Engineer'}.</span>
          </h1>
          <p className="hero-description">
            {profile.tagline || DEFAULT_CONTENT.profile.tagline}
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowDown size={16} />
            </a>
            <a className="button button-outline" href={`mailto:${contact.email || profile.email}`}>
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-socials">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>}
            <span><span className="location-dot" /> {profile.location || 'India'}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} />
            ) : (
              <div className="portrait-placeholder">
                <span>{(profile.name || 'BC').split(' ').map((word) => word[0]).slice(0, 2).join('')}</span>
                <p>YOUR PORTRAIT</p>
              </div>
            )}
          </div>
          <div className="hero-caption">
            <span>01 / INTRODUCTION</span>
            <span>PORTFOLIO — 2026</span>
          </div>
          <div className="hero-decoration">BC</div>
        </div>
        <div className="hero-bottom-note">SCROLL TO DISCOVER <ArrowDown size={14} /></div>
      </section>

      <section className="content-section about-section" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={about.heading || 'Curiosity into creation.'} />
        <div className="about-grid">
          <p className="about-lead">{about.description || DEFAULT_CONTENT.about.description}</p>
          <div className="about-aside">
            <span className="aside-number">01</span>
            <p>Focused on learning, building and creating technology that solves meaningful problems.</p>
          </div>
        </div>
      </section>

      <section className="content-section skills-section" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title="Skills & technologies." description="Tools and technologies I use to bring ideas to life." />
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={`${skill.name}-${index}`}>
              <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{skill.name}</h3>
              <p>{skill.category || 'Technology'}</p>
            </div>
          ))}
        </div>
      </section>

      {settings.showProjects !== false && (
        <section className="content-section projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects & experiments." description="A selection of projects built through curiosity, problem-solving and continuous learning." />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={`${project.title}-${index}`}>
  {project.image && (
    <a
      className="project-image-link"
      href={project.image}
      target="_blank"
      rel="noreferrer"
    >
      <img
        className="project-image"
        src={project.image}
        alt={`${project.title} project cover`}
        loading="lazy"
      />
    </a>
  )}

  <div className="project-topline">
    <span>0{index + 1} / PROJECT</span>
    <ArrowUpRight size={18} />
  </div>

  <p className="project-category">{project.category || 'Development'}</p>
  <h3>{project.title}</h3>
  <p className="project-description">{project.description}</p>

  <div className="tag-list">
    {safeArray(project.technologies).map((technology) => (
      <span key={technology}>{technology}</span>
    ))}
  </div>

  <div className="project-links">
    {project.github && (
      <a href={project.github} target="_blank" rel="noreferrer">
        <Github size={15} /> Source code
      </a>
    )}
    {project.live && (
      <a href={project.live} target="_blank" rel="noreferrer">
        <ExternalLink size={15} /> Live project
      </a>
    )}
  </div>
</article>
            ))}
          </div>
        </section>
      )}

      <section className="content-section timeline-section" id="education">
        <SectionHeading eyebrow="LEARNING JOURNEY" title="Education." />
        {education.length ? education.map((item, index) => (
          <div className="timeline-card" key={index}>
            <GraduationCap size={20} />
            <div><h3>{item.title || item.degree}</h3><p>{item.institution || item.school}</p><span>{item.year || item.duration || ''}</span><p>{item.description || ''}</p></div>
          </div>
        )) : <p className="empty-note">Education details will be added soon.</p>}
      </section>

      <section className="content-section timeline-section" id="experience">
        <SectionHeading eyebrow="PROFESSIONAL JOURNEY" title="Experience." />
        {experience.length ? experience.map((item, index) => (
          <div className="timeline-card" key={index}>
            <BriefcaseBusiness size={20} />
            <div><h3>{item.role || item.title}</h3><p>{item.company || item.organization}</p><span>{item.duration || item.year || ''}</span><p>{item.description || ''}</p></div>
          </div>
        )) : <p className="empty-note">Experience details will be added soon.</p>}
      </section>

      {settings.showCertificates !== false && (
        <section className="content-section certificates-section" id="certificates">
          <SectionHeading eyebrow="MILESTONES" title="Certificates." description="Courses, credentials and milestones along the learning journey." />
          <div className="certificate-grid">
            {certificates.length ? certificates.map((item, index) => (
              <article className="certificate-card" key={index}>
  {item.image && (
    <a
      className="certificate-image-link"
      href={item.url || item.credentialUrl || item.image}
      target="_blank"
      rel="noreferrer"
    >
      <img
        className="certificate-image"
        src={item.image}
        alt={`${item.name || 'Certificate'} preview`}
      />
    </a>
  )}

  <FileText size={22} />

  <div>
    <h3>{item.title || item.name}</h3>
    <p>{item.issuer || item.organization || ''}</p>
    <span>{item.date || item.year || ''}</span>
  </div>

  {(item.url || item.credentialUrl) && (
    <a
      href={item.url || item.credentialUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="View certificate"
    >
      <ExternalLink size={17} />
    </a>
  )}
</article>
            )) : <p className="empty-note">Certificates will be added soon.</p>}
          </div>
        </section>
      )}

      {settings.showResume !== false && (
        <section className="resume-section">
          <div>
            <p className="eyebrow">WANT TO KNOW MORE?</p>
            <h2>Let's make something meaningful.</h2>
            <p>Explore my background and experience in more detail.</p>
          </div>
          {resume.url && (
            <a className="button button-primary" href={resume.url} target="_blank" rel="noreferrer">
              View resume <ExternalLink size={16} />
            </a>
          )}
          {resume.url && (
            <a className="resume-download" href={resume.url} download={resume.fileName || 'Bhuvanendra-Resume.pdf'}>
              <Download size={15} /> Download PDF
            </a>
          )}
        </section>
      )}

      <section className="content-section contact-section" id="contact">
        <SectionHeading eyebrow="LET'S CONNECT" title="Have an idea? Let's talk." description={contact.message || 'I am open to conversations, collaborations and opportunities.'} />
        <a className="contact-email" href={`mailto:${contact.email || profile.email}`}>
          {contact.email || profile.email} <ArrowUpRight size={22} />
        </a>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home">BC<span>.</span></a>
        <p>© {new Date().getFullYear()} {profile.name}. Designed with intention.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
      <a className="admin-shortcut" href="/admin" aria-label="Admin login"><ShieldCheck size={16} /></a>
    </main>
  )
}

function AdminLogin({ onSignOut }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (!cooldown) return
    const timer = setTimeout(() => setCooldown((value) => Math.max(0, value - 1)), 1000)
    return () => clearTimeout(timer)
  }, [cooldown])

  const sendLink = async (event) => {
    event.preventDefault()
    if (loading || cooldown) return
    setLoading(true)
    setError('')
    const { error: authError } = await supabase.auth.signInWithOtp({
      email: ADMIN_EMAIL,
      options: {
        shouldCreateUser: false,
        emailRedirectTo: window.location.origin + '/admin',
      },
    })
    setLoading(false)
    if (authError) {
      setError(authError.message)
      return
    }
    setSent(true)
    setCooldown(60)
  }

  return (
    <main className="admin-login-page">
      <form className="admin-login-card" onSubmit={sendLink}>
        <a className="wordmark" href="/">BC<span>.</span></a>
        <p className="eyebrow">PRIVATE ADMINISTRATION</p>
        <h1>{sent ? 'Check your inbox.' : 'Admin access.'}</h1>
        <p>{sent ? `A secure sign-in link has been sent to ${ADMIN_EMAIL}. Open it in this browser to continue.` : 'Sign in with your administrator email to manage your portfolio.'}</p>
        {!sent && <button className="button button-primary admin-login-button" disabled={loading}>{loading ? 'Sending link...' : 'Send secure sign-in link'} <ArrowUpRight size={16} /></button>}
        {sent && <button className="button button-primary admin-login-button" type="button" disabled={loading || cooldown > 0} onClick={sendLink}>{cooldown ? `Resend available in ${cooldown}s` : 'Resend sign-in link'}</button>}
        {error && <p className="admin-error">{error}</p>}
        <a className="back-home" href="/">← Back to portfolio</a>
      </form>
    </main>
  )
}


function AdminDashboard({ session, content, onContentChange, onSignOut }) {
  const sections = [
    'profile',
    'about',
    'skills',
    'projects',
    'education',
    'experience',
    'certificates',
    'resume',
    'contact',
    'settings',
  ]

  const sectionLabels = {
    overview: 'Overview',
    profile: 'Profile',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    education: 'Education',
    experience: 'Experience',
    certificates: 'Certificates',
    resume: 'Resume',
    contact: 'Contact',
    settings: 'Settings',
  }

  const [activeSection, setActiveSection] = useState('overview')
  const [draft, setDraft] = useState(() =>
    JSON.parse(JSON.stringify(content.profile || {}))
  )
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [assetUrl, setAssetUrl] = useState('')

  useEffect(() => {
    setDraft(
      JSON.parse(
        JSON.stringify(content[activeSection] || {})
      )
    )
    setNotice('')
    setError('')
    setAssetUrl('')
  }, [activeSection, content])

  const updateField = (field, value) => {
    setDraft((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const updateItem = (index, field, value) => {
    setDraft((previous) => {
      const items = [...(previous.items || [])]
      items[index] = {
        ...items[index],
        [field]: value,
      }

      return { ...previous, items }
    })
  }

  const addItem = () => {
    const templates = {
      skills: { name: '', category: '' },
      projects: {
        title: '',
        category: '',
        description: '',
        technologies: [],
        github: '',
        live: '',
        image: '',
      },
      education: {
        institution: '',
        degree: '',
        fieldOfStudy: '',
        startDate: '',
        endDate: '',
        description: '',
      },
      experience: {
        company: '',
        role: '',
        location: '',
        startDate: '',
        endDate: '',
        description: '',
      },
      certificates: {
        name: '',
        issuer: '',
        date: '',
        credentialUrl: '',
      },
    }

    setDraft((previous) => ({
      ...previous,
      items: [...(previous.items || []), templates[activeSection]],
    }))
  }

  const removeItem = (index) => {
    setDraft((previous) => ({
      ...previous,
      items: previous.items.filter((_, itemIndex) => itemIndex !== index),
    }))
  }

  const saveSection = async () => {
    setSaving(true)
    setError('')
    setNotice('')

    const { error: saveError } = await supabase
      .from('portfolio_content')
      .upsert(
        {
          section: activeSection,
          content: draft,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'section' }
      )

    setSaving(false)

    if (saveError) {
      setError(saveError.message)
      return
    }

    onContentChange(activeSection, draft)
    setNotice(`${sectionLabels[activeSection]} saved successfully.`)
  }

    const uploadAsset = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const isImage = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
    const isPdf = file.type === 'application/pdf'

    let isValid = false
    let errorMessage = ''

    if (activeSection === 'profile') {
      isValid = isImage
      errorMessage = 'For your profile, please choose a JPG, PNG, or WebP image.'
    } else if (activeSection === 'certificates') {
      isValid = isImage || isPdf
      errorMessage = 'For certificates, please choose an image or PDF.'
    } else if (activeSection === 'resume') {
      isValid = isPdf
      errorMessage = 'For your resume, please choose a PDF file.'
    } else {
      isValid = isImage
      errorMessage = 'Please choose a JPG, PNG, or WebP image.'
    }

    if (!isValid) {
      setError(errorMessage)
      event.target.value = ''
      return
    }

    if (file.size > 25 * 1024 * 1024) {
      setError('Please choose a file smaller than 25 MB.')
      event.target.value = ''
      return
    }

    setUploading(true)
    setError('')
    setNotice('')
    setAssetUrl('')

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const filePath = `${activeSection}/${Date.now()}-${safeName}`

    const { error: uploadError } = await supabase.storage
      .from('portfolio-assets')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    setUploading(false)
    event.target.value = ''

    if (uploadError) {
      setError(uploadError.message)
      return
    }

    const { data } = supabase.storage
      .from('portfolio-assets')
      .getPublicUrl(filePath)

    const publicUrl = data.publicUrl

    setAssetUrl(publicUrl)

    if (activeSection === 'profile') {
      setDraft((previous) => ({
        ...previous,
        photo: publicUrl,
      }))
      setNotice('Portrait uploaded and preview URL added. Click Save changes to publish it.')
    } else if (activeSection === 'resume') {
      setDraft((previous) => ({
        ...previous,
        url: publicUrl,
        fileName: file.name,
        updatedAt: new Date().toISOString(),
      }))
      setNotice('Resume uploaded and connected. Click Save changes to publish it.')
    } else if (activeSection === 'certificates') {
      const certificateName = file.name
        .replace(/\.[^.]+$/, '')
        .replace(/[-_]/g, ' ')

      setDraft((previous) => ({
        ...previous,
        items: [
          ...(previous.items || []),
          {
            name: certificateName,
            issuer: '',
            date: '',
            url: publicUrl,
            image: isImage ? publicUrl : '',
            credentialUrl: publicUrl,
          },
        ],
      }))

      setNotice('Certificate uploaded and a new certificate entry was created. Add its details and click Save changes.')
    } else if (activeSection === 'projects') {
      setNotice('Image uploaded. You can copy its URL into your project details.')
    } else {
      setNotice('File uploaded successfully.')
    }
  }
    const uploadProjectImage = async (event, index) => {
    const file = event.target.files?.[0]
    if (!file) return

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!allowedTypes.includes(file.type)) {
      setError('Choose a JPG, PNG, or WebP project image.')
      event.target.value = ''
      return
    }

    if (file.size > 25 * 1024 * 1024) {
      setError('Please choose an image smaller than 25 MB.')
      event.target.value = ''
      return
    }

    setUploading(true)
    setError('')
    setNotice('')

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
    const filePath = `projects/${Date.now()}-${safeName}`

    try {
      const { error: uploadError } = await supabase.storage
        .from('portfolio-assets')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        setError(uploadError.message)
        return
      }

      const { data } = supabase.storage
        .from('portfolio-assets')
        .getPublicUrl(filePath)

      updateItem(index, 'image', data.publicUrl)

      setNotice(
        'Project cover uploaded and preview updated. Click Save changes to publish it.'
      )
    } catch (uploadError) {
      setError(uploadError.message || 'Project image upload failed.')
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }
  const copyAssetUrl = async () => {
    try {
      await navigator.clipboard.writeText(assetUrl)
      setNotice('File URL copied.')
    } catch {
      setError('Could not copy automatically. Please select and copy the URL.')
    }
  }

  const renderInput = (label, field, options = {}) => (
    <label className="portfolio-field" key={field}>
      <span>{label}</span>
      {options.multiline ? (
        <textarea
          className="portfolio-form-input portfolio-form-textarea"
          value={draft[field] || ''}
          placeholder={options.placeholder || `Enter ${label.toLowerCase()}`}
          rows={options.rows || 4}
          onChange={(event) => updateField(field, event.target.value)}
        />
      ) : (
        <input
          className="portfolio-form-input"
          type={options.type || 'text'}
          value={draft[field] || ''}
          placeholder={options.placeholder || `Enter ${label.toLowerCase()}`}
          onChange={(event) => updateField(field, event.target.value)}
        />
      )}
    </label>
  )

  const renderItemInput = (index, label, field, options = {}) => {
    const item = draft.items?.[index] || {}
    const value =
      field === 'technologies'
        ? (item.technologies || []).join(', ')
        : item[field] || ''

    return (
      <label className="portfolio-field" key={field}>
        <span>{label}</span>
        {options.multiline ? (
          <textarea
            className="portfolio-form-input portfolio-form-textarea"
            rows={3}
            value={value}
            placeholder={`Enter ${label.toLowerCase()}`}
            onChange={(event) =>
              updateItem(index, field, event.target.value)
            }
          />
        ) : (
          <input
            className="portfolio-form-input"
            type={options.type || 'text'}
            value={value}
            placeholder={`Enter ${label.toLowerCase()}`}
            onChange={(event) =>
              updateItem(
                index,
                field,
                field === 'technologies'
                  ? event.target.value
                      .split(',')
                      .map((value) => value.trim())
                      .filter(Boolean)
                  : event.target.value
              )
            }
          />
        )}
      </label>
    )
  }

  const renderSimpleSection = () => {
    switch (activeSection) {
            case 'profile':
        return (
          <>
            <div className="profile-preview-panel">
              <div className="profile-preview-image">
                {draft.photo ? (
                  <img src={draft.photo} alt="Profile preview" />
                ) : (
                  <User size={38} />
                )}
              </div>

              <div className="profile-preview-details">
                <h3>{draft.name || 'Your name'}</h3>
                <p>{draft.role || 'Your professional role'}</p>
                <span>
                  {draft.photo
                    ? 'Portrait preview — save changes to publish.'
                    : 'Upload a portrait using the Upload an asset panel below.'}
                </span>
              </div>
            </div>

            <div className="portfolio-form-grid">
              {renderInput('Full name', 'name')}
              {renderInput('Professional role', 'role')}
              {renderInput('Location', 'location')}
              {renderInput('Email address', 'email', { type: 'email' })}
              {renderInput('GitHub URL', 'github', { type: 'url' })}
              {renderInput('LinkedIn URL', 'linkedin', { type: 'url' })}
              {renderInput('Profile photo URL', 'photo', { type: 'url' })}
              {renderInput('Short introduction', 'tagline', {
                multiline: true,
              })}
            </div>
          </>
        )

            case 'about':
        return (
          <div className="portfolio-form-grid">
            {renderInput('Section heading', 'heading')}
            {renderInput('About description', 'description', {
              multiline: true,
              rows: 7,
            })}
          </div>
        )

      case 'contact':
        return (
          <div className="portfolio-form-grid">
            {renderInput('Contact email', 'email', { type: 'email' })}
            {renderInput('Contact message', 'message', {
              multiline: true,
              rows: 5,
            })}
          </div>
        )

      case 'resume':
        return (
          <div className="portfolio-form-grid">
            {renderInput('Resume file URL', 'url', { type: 'url' })}
            {renderInput('File name', 'fileName')}
            {renderInput('Last updated', 'updatedAt', {
              placeholder: 'Example: December 2026',
            })}
          </div>
        )

      case 'settings':
        return (
          <div className="portfolio-settings-list">
            {[
              ['showProjects', 'Display projects on the website'],
              ['showCertificates', 'Display certificates on the website'],
              ['showResume', 'Display resume on the website'],
            ].map(([field, label]) => (
              <label className="portfolio-toggle-row" key={field}>
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={draft[field] !== false}
                  onChange={(event) =>
                    updateField(field, event.target.checked)
                  }
                />
              </label>
            ))}
          </div>
        )

      default:
        return null
    }
  }

  const itemFields = {
    skills: [
      ['Skill name', 'name'],
      ['Category', 'category'],
    ],
    projects: [
      ['Project title', 'title'],
      ['Project category', 'category'],
      ['Description', 'description', { multiline: true }],
      ['Technologies (separate with commas)', 'technologies'],
      ['GitHub URL', 'github', { type: 'url' }],
      ['Live project URL', 'live', { type: 'url' }],
      ['Project cover image URL', 'image', { type: 'url' }],
    ],
    education: [
      ['Institution', 'institution'],
      ['Degree', 'degree'],
      ['Field of study', 'fieldOfStudy'],
      ['Start date', 'startDate'],
      ['End date', 'endDate'],
      ['Description', 'description', { multiline: true }],
    ],
    experience: [
      ['Company / Organization', 'company'],
      ['Job title / Role', 'role'],
      ['Location', 'location'],
      ['Start date', 'startDate'],
      ['End date', 'endDate'],
      ['Description', 'description', { multiline: true }],
    ],
    certificates: [
      ['Certificate name', 'name'],
      ['Issuing organization', 'issuer'],
      ['Date', 'date'],
      ['Credential URL', 'credentialUrl', { type: 'url' }],
    ],
  }

    const renderListSection = () => {
    const fields = itemFields[activeSection]
    if (!fields) return null

    return (
      <div className="portfolio-repeat-list">
        {(draft.items || []).map((item, index) => (
          <div
            className="portfolio-repeat-card"
            key={`${activeSection}-${index}`}
          >
            <div className="portfolio-repeat-heading">
              <h3>
                {sectionLabels[activeSection].slice(0, -1)} {index + 1}
              </h3>

              <button
                type="button"
                className="portfolio-remove-button"
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
                        {activeSection === 'projects' && (
              <div className="project-admin-image">
                {item.image && (
                  <img
                    src={item.image}
                    alt={`${item.title || 'Project'} cover preview`}
                  />
                )}

                <label className="project-image-upload-button">
                  {uploading ? 'Uploading image...' : 'Upload project cover'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    hidden
                    disabled={uploading}
                    onChange={(event) => uploadProjectImage(event, index)}
                  />
                </label>

                {item.image && (
                  <span className="project-image-status">
                    Image uploaded — save changes to publish.
                  </span>
                )}
              </div>
            )}
            {activeSection === 'certificates' &&
              (item.image || item.url || item.credentialUrl) && (
                <div className="certificate-admin-preview">
                  {item.image ? (
                    <a
                      href={item.url || item.credentialUrl || item.image}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={item.image}
                        alt={`${item.name || 'Certificate'} preview`}
                      />
                    </a>
                  ) : (
                    <div className="certificate-pdf-preview">
                      <FileText size={30} />
                      <span>PDF certificate uploaded</span>
                    </div>
                  )}

                  <a
                    className="certificate-preview-link"
                    href={item.url || item.credentialUrl || item.image}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open original certificate <ExternalLink size={14} />
                  </a>
                </div>
              )}

            <div className="portfolio-form-grid">
              {fields.map(([label, field, options = {}]) =>
                renderItemInput(index, label, field, options)
              )}
            </div>
          </div>
        ))}

        <button
          type="button"
          className="portfolio-add-button"
          onClick={addItem}
        >
          + Add {sectionLabels[activeSection].slice(0, -1)}
        </button>

        {(!draft.items || draft.items.length === 0) && (
          <p className="portfolio-editor-hint">
            Nothing added yet. Select the button above to create your first entry.
          </p>
        )}
      </div>
    )
  }
    const overviewStats = [
    {
      label: 'Projects',
      value: content.projects?.items?.length || 0,
      section: 'projects',
    },
    {
      label: 'Skills',
      value: content.skills?.items?.length || 0,
      section: 'skills',
    },
    {
      label: 'Certificates',
      value: content.certificates?.items?.length || 0,
      section: 'certificates',
    },
    {
      label: 'Experience',
      value: content.experience?.items?.length || 0,
      section: 'experience',
    },
    {
      label: 'Education',
      value: content.education?.items?.length || 0,
      section: 'education',
    },
  ]

  const overviewSections = [
    { label: 'Profile', section: 'profile', complete: Boolean(content.profile?.name) },
    { label: 'About', section: 'about', complete: Boolean(content.about?.description) },
    { label: 'Skills', section: 'skills', complete: Boolean(content.skills?.items?.length) },
    { label: 'Projects', section: 'projects', complete: Boolean(content.projects?.items?.length) },
    { label: 'Education', section: 'education', complete: Boolean(content.education?.items?.length) },
    { label: 'Experience', section: 'experience', complete: Boolean(content.experience?.items?.length) },
    { label: 'Certificates', section: 'certificates', complete: Boolean(content.certificates?.items?.length) },
    { label: 'Resume', section: 'resume', complete: Boolean(content.resume?.url) },
    { label: 'Contact', section: 'contact', complete: Boolean(content.contact?.email) },
    { label: 'Settings', section: 'settings', complete: true },
  ]
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-mark">B.</span>
          <div>
            <strong>PORTFOLIO</strong>
            <small>ADMIN WORKSPACE</small>
          </div>
        </div>

        <div className="admin-nav-label">CONTENT MANAGEMENT</div>

        <nav className="admin-nav">
          <button
            type="button"
            className={`admin-nav-item ${
              activeSection === 'overview' ? 'active' : ''
            }`}
            onClick={() => setActiveSection('overview')}
          >
            <span>Overview</span>
            <span className="admin-nav-arrow">›</span>
          </button>

          {sections.map((section) => (
            <button
              type="button"
              key={section}
              className={`admin-nav-item ${
                activeSection === section ? 'active' : ''
              }`}
              onClick={() => setActiveSection(section)}
            >
              <span>{sectionLabels[section]}</span>
              <span className="admin-nav-arrow">›</span>
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-user-info">
            <span className="admin-user-dot" />
            <div>
              <strong>Administrator</strong>
              <small>{session.user.email}</small>
            </div>
          </div>

          <button
            type="button"
            className="admin-signout-button"
            onClick={onSignOut}
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">CONTENT EDITOR</span>
            <h1>{sectionLabels[activeSection]}</h1>
          </div>

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="admin-view-site"
          >
            View website ↗
          </a>
        </header>
        
                {activeSection === 'overview' ? (
          <section className="admin-overview">
            <div className="overview-welcome">
              <div>
                <span className="admin-eyebrow">YOUR WORKSPACE</span>
                <h2>Welcome back, {content.profile?.name || 'Administrator'}.</h2>
                <p>Manage your portfolio content and keep your professional presence up to date.</p>
              </div>
              <button
                type="button"
                className="overview-primary-button"
                onClick={() => setActiveSection('profile')}
              >
                Edit profile <ExternalLink size={15} />
              </button>
            </div>

            <div className="overview-stats-grid">
              {overviewStats.map((stat) => (
                <button
                  type="button"
                  className="overview-stat-card"
                  key={stat.section}
                  onClick={() => setActiveSection(stat.section)}
                >
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                  <small>Manage {stat.label.toLowerCase()} <ArrowUpRight size={13} /></small>
                </button>
              ))}
            </div>

            <div className="overview-content-panel">
              <div className="overview-panel-heading">
                <div>
                  <span className="admin-eyebrow">PORTFOLIO CONTENT</span>
                  <h3>Section overview</h3>
                </div>
                <span>{overviewSections.filter((item) => item.complete).length} / 10 configured</span>
              </div>

              <div className="overview-section-list">
                {overviewSections.map((item) => (
                  <div className="overview-section-row" key={item.section}>
                    <div>
                      <span className={`overview-status-dot ${item.complete ? 'complete' : ''}`} />
                      <strong>{item.label}</strong>
                    </div>
                    <span className={item.complete ? 'overview-status-complete' : 'overview-status-empty'}>
                      {item.complete ? 'Configured' : 'Needs content'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSection(item.section)}
                    >
                      Edit <ArrowUpRight size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="overview-bottom-panel">
              <div>
                <span className="admin-eyebrow">PUBLIC WEBSITE</span>
                <h3>Your portfolio is ready to review.</h3>
                <p>Open your public website to check how your latest saved content appears.</p>
              </div>
              <a href="/" target="_blank" rel="noreferrer">
                View portfolio <ExternalLink size={15} />
              </a>
            </div>
          </section>
        ) : (
          <>

        <section className="admin-editor-card">
          <div className="admin-card-heading">
            <div>
              <h2>Edit {sectionLabels[activeSection]}</h2>
              <p>
                Update the information below and save to publish your changes.
              </p>
            </div>
            <span className="admin-connected-label">● Connected</span>
          </div>

          {['skills', 'projects', 'education', 'experience', 'certificates'].includes(
            activeSection
          )
            ? renderListSection()
            : renderSimpleSection()}

          {notice && <div className="admin-success-message">{notice}</div>}
          {error && <div className="admin-error-message">{error}</div>}

          <div className="admin-form-footer">
            <span>Your changes are saved to Supabase.</span>
            <button
              type="button"
              className="admin-save-button"
              onClick={saveSection}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save changes'}
            </button>
          </div>
        </section>

        <section className="admin-upload-card">
          <div>
            <h2>Upload an asset</h2>
            <p>
              Upload a profile photo, resume, certificate, or another portfolio
              file. You can copy its URL into the appropriate field above.
            </p>
          </div>

          <label className="admin-upload-button">
            {uploading ? 'Uploading...' : '+ Choose file'}
            <input
              type="file"
              hidden
              disabled={uploading}
              onChange={uploadAsset}
            />
          </label>

          {assetUrl && (
            <div className="admin-asset-url">
              <input
                aria-label="Uploaded file URL"
                value={assetUrl}
                readOnly
              />
              <button type="button" onClick={copyAssetUrl}>
                Copy URL
              </button>
            </div>
          )}
                </section>
          </>
        )}
      </main>
    </div>
  )
}

function App() {
  const [session, setSession] = useState(null)
  const [content, setContent] = useState(DEFAULT_CONTENT)
  const [loading, setLoading] = useState(true)
  const [dataError, setDataError] = useState('')
  const isAdminRoute = window.location.pathname.replace(/\/+$/, '') === '/admin'

  useEffect(() => {
    let mounted = true

    const loadPortfolio = async () => {
      const { data, error } = await supabase
        .from('portfolio_content')
        .select('section, content')
      if (!mounted) return
      if (error) {
        setDataError(error.message)
      } else {
        setContent(getContent(data))
      }
      setLoading(false)
    }

    loadPortfolio()

    const { data: authData } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return
      if (newSession?.user?.email?.toLowerCase() === ADMIN_EMAIL) {
        setSession(newSession)
      } else {
        setSession(null)
      }
    })

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return
      if (data.session?.user?.email?.toLowerCase() === ADMIN_EMAIL) {
        setSession(data.session)
      } else if (data.session) {
        supabase.auth.signOut()
      }
    })

    return () => {
      mounted = false
      authData.subscription.unsubscribe()
    }
  }, [])

  const updateContent = (section, value) => {
    setContent((previous) => ({ ...previous, [section]: value }))
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setSession(null)
  }

  if (isAdminRoute) {
    if (loading) return <div className="loading-screen">Loading portfolio workspace...</div>
    if (!session) return <AdminLogin />
    return <AdminDashboard session={session} content={content} onContentChange={updateContent} onSignOut={signOut} />
  }

  return (
    <>
      {loading ? (
        <div className="loading-screen">Preparing the portfolio...</div>
      ) : (
        <PublicPortfolio content={content} />
      )}
      {dataError && <div className="data-warning">Showing preview content. Database: {dataError}</div>}
    </>
  )
}

export default App
