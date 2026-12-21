import React, {useState, useEffect, memo} from 'react'
import {createRoot} from 'react-dom/client'
import './theme.css'

const categories = ['All','Agentic AI','Robotics','Machine learning','Enterprise AI'] as const
type Category = typeof categories[number]

const Wire = memo(function Wire(){
  return <>{Array.from({length:144}, (_,i) =>
    <ellipse key={i} cx="99" rx={66+17*Math.cos(i*Math.PI/24)} ry="110" transform={`rotate(${i*2.5}) rotate(32 99 0)`}/>
  )}</>
})

const examples = [
  ['Summarize page 4 of this PDF','Document agent','Retrieve relevant text from the PDF and pass it to the model for a summary.'],
  ['What is in this photo?','Vision agent','Send the image and question to a vision model to describe visible objects.'],
  ['What is 18% of 2,500?','Calculator','Evaluate 0.18 times 2,500 and return 450.']
] as const

function RoutingDemo(){
  const [selected, choose] = useState(0)
  const [,agent,answer] = examples[selected]
  return <aside aria-label="Agent routing simulation">
    <small>Routing simulation</small>
    <h2>Where does a request go?</h2>
    <p>Choose a sample request to trace its route.</p>
    <div id="choices">{examples.map(([prompt],i) =>
      <button key={prompt} aria-pressed={selected===i} onClick={()=>choose(i)}>{prompt}</button>
    )}</div>
    <div aria-live="polite"><div key={agent} className="arrive">
      <strong>Planner &rarr; <span>{agent}</span></strong><p id="result">{answer}</p>
    </div></div>
  </aside>
}

function ExternalArrow(){
  return <svg aria-hidden="true" viewBox="0 0 16 16" style={{display:'inline-block',width:'0.9em',height:'0.9em',verticalAlign:'-0.08em'}} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 13 13 3M4 3h9v9"/>
  </svg>
}

function Portfolio(){
  const [filter,setFilter] = useState<Category>('All')
  useEffect(()=>{
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.classList.add('arrive')
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll('article,footer').forEach(node=>observer.observe(node))
    return ()=>observer.disconnect()
  },[filter])
  return <>
<header><nav><a aria-label="Dev Gokha home" className="brand" href="#home">DG<span>.</span></a>
<a href="#work">Projects</a><a href="#about">About</a><a href="#contact">Contact</a></nav></header>
<main id="home">
<section className="hero">
<div><small className="status">Open to opportunities</small>
<h1>Dev Gokha<span>.</span></h1>
<h2 className="roles">AI Engineer <span>&amp; Software Developer</span></h2>
<p>I build AI assistants that search documents and route questions to tools. I also develop Python backends for inspection robots that stream video and sensor data.</p>
<a className="cta" href="#work">View projects &darr;</a><a className="secondary" href="https://www.linkedin.com/in/dev-gokha-44ba90260/">LinkedIn <ExternalArrow/></a></div>
<div className="art" aria-hidden="true">
<svg viewBox="0 0 460 410" fill="none" stroke="currentColor">
<defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="1" fill="#c6cee3" stroke="none"/></pattern></defs>
<rect width="460" height="410" fill="url(#dots)" stroke="none"/>
<path d="M8 18V0M0 9H17M452 18V0M443 9H460M8 410V392M0 401H17M452 410V392M443 401H460"/>
<g transform="translate(230 205) rotate(-32) scale(1 .83)" strokeWidth="1.25" strokeOpacity=".85"><g className="wire"><Wire/>
</g></g></svg>
</div></section>
<section id="work">
<div className="heading"><h2>Selected work<span>.</span></h2><small aria-live="polite">{filter === "All" ? "4 projects" : "1 project"}</small></div>
<div className="filters" role="group" aria-label="Filter projects">{categories.map(label=><button key={label} aria-pressed={filter===label} onClick={()=>setFilter(label)}>{label}</button>)}</div>
{(filter === "All" || filter === categories[1]) && (<article className="featured"><div><small>01 / Agentic AI</small><h2>Multimodal AI assistant</h2>FastAPI · FAISS · React<p>One chat interface handles PDF questions, images, web searches and calculations. I built a planner that routes each request to a specialist. The assistant runs locally with Ollama or in the cloud with Groq.</p>
<details><summary>How I tested routing</summary><p>I wrote 14 test cases to check which agent the planner picked. All 14 routed correctly. These tests measured agent selection only.</p></details>
<a href="https://github.com/DevGokha/agentic-multimodal-rag-assistant">View source ↗</a></div><RoutingDemo/></article>)}
{(filter === "All" || filter === categories[2]) && (<article><div><small>02 / Robotics</small><h2>Ductbot</h2>Flask · SQLite · YOLOv8</div>
<div><p>HVAC inspectors need to see conditions inside narrow ducts. At Roboserv 4i, I worked on software that pairs live video with sensor readings and lets operators replay inspections and export data.</p>
<details><summary>How I handled limited training data</summary><p>We had too few examples of real duct interiors. I gathered footage at field sites, extracted frames with OpenCV and removed near-duplicates before annotation and model training.</p></details></div></article>)}
{(filter === "All" || filter === categories[3]) && (<article><div><small>03 / Machine learning</small><h2>Multimodal analytics</h2>PyTorch · EasyOCR · FastAPI</div>
<div><p>I built a tool that reads text from images, analyzes sentiment and flags toxic language. Users can follow progress as results arrive and export a PDF report.</p>
<details><summary>How I reduced waiting time</summary><p>Independent image and text tasks were waiting on each other. I used asyncio.gather and a thread pool to run them concurrently, then streamed updates to React with server-sent events.</p></details></div></article>)}
{(filter === "All" || filter === categories[4]) && (<article id="enterprise-hr">
<div><small>04 / Enterprise AI</small>
<h2>Enterprise HR Assistant</h2>
LangGraph &middot; Hybrid search &middot; AWS</div>
<div><h3>Enterprise Knowledge Retrieval &amp; RAG System</h3>
<p>I built a retrieval-augmented generation (RAG) system that cut HR policy lookup time from <strong>15 minutes to under 10 seconds</strong> across 100+ documents. The assistant uses LangGraph and hybrid search to find relevant policies and cites its sources so employees can verify each answer.</p>
<details><summary>Retrieval quality and cloud deployment</summary>
<p>I filtered documents by metadata and grounded answers in the retrieved policy text. These changes reduced irrelevant context retrieval by <strong>28%</strong> and improved retrieval precision by <strong>35%</strong>.</p>
<p>I integrated AWS S3, RDS and SES and automated deployments with CI/CD pipelines, cutting manual deployment effort by <strong>50%</strong>.</p></details></div>
</article>)}
</section>
<section id="about"><small>Experience &amp; education</small><article><h2>About me</h2><div>
<p>I develop software for inspection robots and fuel management systems at Roboserv 4i. I earned my B.Tech in Artificial Intelligence and Data Science at MITS Gwalior and researched seismic image denoising at IIT Roorkee.</p>
<a href="https://github.com/DevGokha/Leetcode">Browse my LeetCode solutions ↗</a></div></article></section>
<footer id="contact"><small>Contact</small><h2>Let’s talk about AI engineering and software development roles.</h2>
<address className="contact-links">
<a href="tel:+918319848434"><small>Phone</small>+91 83198 48434</a>
<a href="mailto:devgokha434@gmail.com"><small>Email</small>devgokha434@gmail.com</a>
</address>

<a className="cta" href="https://www.linkedin.com/in/dev-gokha-44ba90260/">Connect on LinkedIn <ExternalArrow/></a> <a href="#home">Back to top ↑</a></footer>
</main>
</>
}
createRoot(document.getElementById('root')!).render(<Portfolio/>)
