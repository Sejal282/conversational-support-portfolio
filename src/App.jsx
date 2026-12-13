
import './index.css'

const problems = [
  {
    number: '01',
    title: 'Repeating the same information',
    description: 'Customers should not have to explain their issue or provide their order ID again and again.'
  },
  {
    number: '02',
    title: 'Generic, irrelevant answers',
    description: 'A useful support system needs relevant policies and an understanding of the actual situation.'
  },
  {
    number: '03',
    title: 'No real issue resolution',
    description: 'Simply replying to a complaint is not the same as investigating it or guiding the next action.'
  },
  {
    number: '04',
    title: 'Getting stuck with a chatbot',
    description: 'When an issue needs human attention, the system should support escalation.'
  }
]

const capabilities = [
  ['01', 'Multi-intent understanding', 'Recognises multiple requests in a single customer message and routes them appropriately.'],
  ['02', 'Context-aware conversations', 'Maintains conversation history and remembers relevant details such as order IDs.'],
  ['03', 'Order and refund workflows', 'Handles order lookups, cancellation checks, refund eligibility and simulated actions.'],
  ['04', 'Delivery investigations', 'Supports delivery investigation, customer verification and resolution workflows.'],
  ['05', 'Policy-grounded RAG', 'Retrieves relevant support policies using embeddings and generates grounded answers with Gemini.'],
  ['06', 'Human escalation', 'Creates and manages support tickets when automated assistance is not enough.']
]

function App() {
  return (
    <main>
      <nav className="navbar">
<a href="#" className="brand">
  <span className="brand-mark">C</span>
  <span>AI-Powered Conversational Support & Resolution Engine</span>
</a>
        <div className="nav-links">
          <a href="#problem">The problem</a>
          <a href="#solution">Capabilities</a>
          <a href="#architecture">Architecture</a>
          <a
            className="nav-button"
            href="https://github.com/Sejal282/ai-powered-conversational-support"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub ↗
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <div className="eyebrow">
            <span className="status-dot"></span>
            BACKEND / AI ENGINEERING PROJECT
          </div>

          <h1
            style={{
              fontSize: 'clamp(32px, 3.5vw, 46px)',
              lineHeight: 1.2,
              letterSpacing: '-1.5px',
              marginBottom: '25px'
            }}
          >
            AI-Powered Conversational
            <span style={{ display: 'block' }}>
              Support & Resolution Engine
            </span>
          </h1>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(34px, 4vw, 52px)',
              lineHeight: 1.15,
              fontWeight: 600,
              letterSpacing: '-1px',
              color: '#252923'
            }}
          >
            Support that
            <span style={{ color: '#d96c3f' }}> solves problems.</span>
            <br />
            Not just chats.
          </h2>

          <p className="hero-description">
            A context-aware customer support and resolution engine that
            understands customer intent, investigates issues, retrieves
            relevant policies and guides the next action.
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#solution">
              Explore the system <span>↗</span>
            </a>

            <a
              className="secondary-button"
              href="https://github.com/Sejal282/ai-powered-conversational-support"
              target="_blank"
              rel="noreferrer"
            >
              GitHub repository
            </a>
          </div>

          <div className="hero-note">
            <span>BUILT WITH</span>
            <span>Python</span>
            <span>FastAPI</span>
            <span>RAG</span>
            <span>Google Gemini</span>
          </div>

        </div>

        {/* CHATBOT VISUAL */}
        <div className="hero-visual chatbot-visual">

          <div className="chat-window">

            <div className="chat-header">
              <div className="bot-avatar">C</div>

              <div>
                <strong>Support Assistant</strong>
                <small>
                  <span className="online-dot"></span>
                  Resolution engine active
                </small>
              </div>

              <span className="chat-menu">•••</span>
            </div>

            <div className="chat-body">

              <div className="chat-date">
                CUSTOMER SUPPORT SESSION
              </div>

              <div className="message customer-message">
                Hi! I want to know where my order is. It hasn't arrived yet.
                <small>CUSTOMER · 10:42 AM</small>
              </div>

              <div className="message bot-message">
                I can help investigate that. Do you have your order ID?
                <small>SUPPORT ASSISTANT · 10:42 AM</small>
              </div>

              <div className="message customer-message short-message">
                It's ORD1025.
                <small>CUSTOMER · 10:43 AM</small>
              </div>

              <div className="context-memory">
                <span className="memory-icon">✦</span>

                <div>
                  <strong>Context remembered</strong>
                  <small>Order ID: ORD1025</small>
                </div>

                <span className="memory-check">✓</span>
              </div>

              <div className="investigation-card">

                <div className="investigation-heading">
                  <span>ISSUE INVESTIGATION</span>
                  <span className="investigation-status">IN PROGRESS</span>
                </div>

                <div className="investigation-step">
                  <span className="step-check">✓</span>
                  <span>Customer intent identified</span>
                </div>

                <div className="investigation-step">
                  <span className="step-check">✓</span>
                  <span>Order information retrieved</span>
                </div>

                <div className="investigation-step pending-step">
                  <span className="step-pending">•</span>
                  <span>Delivery investigation</span>
                </div>

              </div>
            </div>

            <div className="chat-footer">
              <span>Context-aware · Workflow-driven · RAG-enabled</span>
              <span className="chat-footer-icon">↗</span>
            </div>

          </div>

          <div className="visual-caption">
            <span>FROM CUSTOMER MESSAGE</span>
            <span className="caption-line"></span>
            <span>TO ISSUE RESOLUTION</span>
          </div>

        </div>
      </section>

      <section className="intro-strip">
        <p>
          A different approach to customer support:
          <strong> from answering questions to resolving issues.</strong>
        </p>
      </section>

      {/* CUSTOMER PROBLEMS */}
      <section className="section problem-section" id="problem">

        <div className="section-heading">
          <span className="section-label">01 — THE PROBLEM</span>

          <h2>
            Customers need more
            <br />
            than another chatbot.
          </h2>

          <p>
            Traditional chatbot experiences can leave customers repeating
            themselves, receiving generic answers and struggling to get
            their actual problems resolved.
          </p>
        </div>

        <div className="problem-grid">
          {problems.map((problem) => (
            <article className="problem-card" key={problem.number}>
              <span>{problem.number}</span>
              <h3>{problem.title}</h3>
              <p>{problem.description}</p>
            </article>
          ))}
        </div>

      </section>

      {/* SOLUTION */}
      <section className="section solution-section" id="solution">

        <div className="section-heading">
          <span className="section-label">02 — THE SOLUTION</span>

          <h2>
            Designed around
            <br />
            resolution, not replies.
          </h2>

          <p>
            The system combines intent understanding, conversational
            context, deterministic workflows and policy-grounded AI
            responses to handle customer-support scenarios.
          </p>
        </div>

        <div className="capability-list">
          {capabilities.map(([number, title, description]) => (
            <article className="capability-row" key={number}>
              <span className="capability-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="capability-arrow">↗</span>
            </article>
          ))}
        </div>

      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="stats-section">

        <div>
          <span className="section-label">PROJECT VERIFICATION</span>
          <h2>
            Built, tested
            <br />
            and documented.
          </h2>
        </div>

        <div className="stat">
          <strong>57</strong>
          <span>Automated tests passed</span>
        </div>

        <div className="stat">
          <strong>6</strong>
          <span>Core capability areas</span>
        </div>

        <div className="stat">
          <strong>RAG</strong>
          <span>Policy-grounded responses</span>
        </div>

      </section>

      {/* ARCHITECTURE */}
      <section className="section architecture-section" id="architecture">

        <div className="section-heading">
          <span className="section-label">03 — TECHNICAL ARCHITECTURE</span>

          <h2>How the system works.</h2>

          <p>
            A modular backend architecture separates customer intent
            understanding, business workflows, policy retrieval and
            response generation.
          </p>
        </div>

        <div className="architecture-flow">

          <div>Customer message</div>
          <span>↓</span>

          <div>FastAPI message endpoint</div>
          <span>↓</span>

          <div>Intent detection & conversation context</div>
          <span>↓</span>

          <div className="architecture-split">
            <article>
              <strong>Workflow processing</strong>
              <small>Orders · Refunds · Delivery · Tickets</small>
            </article>

            <article>
              <strong>Policy RAG pipeline</strong>
              <small>FastEmbed · NumPy similarity · Gemini</small>
            </article>
          </div>

          <span>↓</span>

          <div className="architecture-final">
            Customer response or human escalation
          </div>

        </div>

        <div className="tech-stack">
          <span>TECH STACK</span>
          <p>
            Python · FastAPI · Pydantic · FastEmbed · NumPy ·
            Google Gemini · Pytest · HTTPX
          </p>
        </div>

      </section>

      {/* TRANSPARENCY */}
      <section className="limitations">

        <span className="section-label">04 — SCOPE & TRANSPARENCY</span>

        <h2>A working prototype, with clear boundaries.</h2>

        <div className="limitations-grid">

          <div>
            <h3>Implemented</h3>
            <p>
              Backend workflows, intent routing, context management,
              policy retrieval, Gemini integration and support ticket
              management.
            </p>
          </div>

          <div>
            <h3>Simulated</h3>
            <p>
              Order records, payment information, cancellations and
              refunds. These are not connected to real customer accounts
              or payment gateways.
            </p>
          </div>

          <div>
            <h3>Future improvements</h3>
            <p>
              Persistent database storage, production deployment,
              real commerce integrations and a live human-agent interface.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div>
          <span className="section-label">HAVE A LOOK AT THE CODE</span>

          <h2>
            Built to move
            <br />
            support forward.
          </h2>
        </div>

        <a
          className="primary-button"
          href="https://github.com/Sejal282/ai-powered-conversational-support"
          target="_blank"
          rel="noreferrer"
        >
          Explore on GitHub ↗
        </a>

        <p>
          AI-Powered Conversational Support & Resolution Engine
          · Backend / AI Project
        </p>

      </footer>
    </main>
  )
}

export default App
