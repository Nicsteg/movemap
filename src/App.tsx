import { useEffect, useMemo, useState } from 'react';

type DestinationKey = 'japan' | 'australia' | 'canada' | 'germany';
type Category = 'Docs' | 'Money' | 'Housing' | 'Work' | 'Arrival';

type Task = {
  id: string;
  title: string;
  detail: string;
  category: Category;
  phase: 'Now' | 'This month' | 'Before flight';
  impact: 'High' | 'Medium';
};

type Destination = {
  name: string;
  region: string;
  vibe: string;
  visaHint: string;
  salaryRange: string;
  housingRange: string;
  arrivalFocus: string;
  color: string;
  heroMetric: string;
};

const destinations: Record<DestinationKey, Destination> = {
  japan: {
    name: 'Japan',
    region: 'East Asia',
    vibe: 'Structured, urban, transit-friendly move',
    visaHint: 'Best for language prep, employer research, and document organization.',
    salaryRange: '$1,700–$2,900/mo starter income',
    housingRange: '$450–$900/mo shared housing',
    arrivalFocus: 'Transit card, bank setup, phone plan, and local registration.',
    color: 'var(--pink)',
    heroMetric: 'Strongest for language-driven prep',
  },
  australia: {
    name: 'Australia',
    region: 'Oceania',
    vibe: 'Flexible working holiday and outdoor lifestyle move',
    visaHint: 'Best for WHV planning, savings runway, and job timing.',
    salaryRange: '$2,700–$4,300/mo starter income',
    housingRange: '$700–$1,400/mo shared housing',
    arrivalFocus: 'TFN, bank account, SIM card, and first-week accommodation.',
    color: 'var(--teal)',
    heroMetric: 'Great for working holiday launches',
  },
  canada: {
    name: 'Canada',
    region: 'North America',
    vibe: 'Reliable systems with weather and housing planning pressure',
    visaHint: 'Best for weather prep, housing budgeting, and job-market timing.',
    salaryRange: '$2,300–$3,800/mo starter income',
    housingRange: '$850–$1,600/mo shared housing',
    arrivalFocus: 'SIN, health coverage timing, winter gear, and transit.',
    color: 'var(--violet)',
    heroMetric: 'Best when budgeting discipline matters',
  },
  germany: {
    name: 'Germany',
    region: 'Europe',
    vibe: 'Paperwork-heavy move with strong long-term upside',
    visaHint: 'Best for admin readiness, language basics, and city research.',
    salaryRange: '$2,500–$4,100/mo starter income',
    housingRange: '$650–$1,250/mo shared housing',
    arrivalFocus: 'Registration appointment, insurance, banking, and residence steps.',
    color: 'var(--amber)',
    heroMetric: 'Best for organized, process-driven movers',
  },
};

const baseTasks: Record<DestinationKey, Task[]> = {
  japan: [
    { id: 'jp-1', title: 'Gather passport, degree, and ID scans', detail: 'Create a shared folder with clear filenames for applications and visa steps.', category: 'Docs', phase: 'Now', impact: 'High' },
    { id: 'jp-2', title: 'Build a simple Japanese daily study loop', detail: 'Focus on hiragana, self-intros, addresses, and transit language.', category: 'Arrival', phase: 'Now', impact: 'Medium' },
    { id: 'jp-3', title: 'Shortlist 3 target cities', detail: 'Compare rent, transit convenience, and job availability.', category: 'Housing', phase: 'This month', impact: 'High' },
    { id: 'jp-4', title: 'Estimate first 60 days of cash runway', detail: 'Cover housing deposits, transit, food, and setup costs.', category: 'Money', phase: 'This month', impact: 'High' },
    { id: 'jp-5', title: 'Create an arrival checklist', detail: 'Include resident registration, SIM card, Suica/Pasmo, and bank setup.', category: 'Arrival', phase: 'Before flight', impact: 'High' },
    { id: 'jp-6', title: 'Prepare a tailored job packet', detail: 'Resume, portfolio, and a short intro focused on your strongest stack.', category: 'Work', phase: 'This month', impact: 'High' },
  ],
  australia: [
    { id: 'au-1', title: 'Map WHV timing and eligibility', detail: 'Lock in age, passport, and application timing requirements.', category: 'Docs', phase: 'Now', impact: 'High' },
    { id: 'au-2', title: 'Plan your landing budget', detail: 'Include hostel/housing runway, transport, and initial setup spend.', category: 'Money', phase: 'Now', impact: 'High' },
    { id: 'au-3', title: 'Research 3 job-friendly landing cities', detail: 'Compare hospitality, seasonal, and entry tech opportunities.', category: 'Work', phase: 'This month', impact: 'Medium' },
    { id: 'au-4', title: 'Draft a first-week setup plan', detail: 'Book temporary housing, TFN steps, bank setup, and SIM card.', category: 'Arrival', phase: 'Before flight', impact: 'High' },
    { id: 'au-5', title: 'Build a contact list', detail: 'Collect agencies, meetup groups, recruiters, and local support links.', category: 'Work', phase: 'This month', impact: 'Medium' },
    { id: 'au-6', title: 'Prepare light, flexible packing', detail: 'Focus on documents, summer basics, and job-ready outfits.', category: 'Housing', phase: 'Before flight', impact: 'Medium' },
  ],
  canada: [
    { id: 'ca-1', title: 'Clarify immigration and work authorization path', detail: 'Create one page summarizing permit type, deadlines, and prerequisites.', category: 'Docs', phase: 'Now', impact: 'High' },
    { id: 'ca-2', title: 'Stress-test your monthly budget', detail: 'Check rent, groceries, transit, and winter clothing costs.', category: 'Money', phase: 'Now', impact: 'High' },
    { id: 'ca-3', title: 'Research healthcare waiting periods', detail: 'Know what insurance gap coverage you may need on arrival.', category: 'Arrival', phase: 'This month', impact: 'Medium' },
    { id: 'ca-4', title: 'Prepare a cold-weather essentials list', detail: 'Prioritize boots, coat, and remote-work capable clothing if applicable.', category: 'Housing', phase: 'Before flight', impact: 'Medium' },
    { id: 'ca-5', title: 'Build a job search board', detail: 'Save target employers, city-specific salary notes, and applications.', category: 'Work', phase: 'This month', impact: 'High' },
    { id: 'ca-6', title: 'Reserve 2 weeks of arrival housing', detail: 'Give yourself time for in-person apartment viewings.', category: 'Housing', phase: 'Before flight', impact: 'High' },
  ],
  germany: [
    { id: 'de-1', title: 'Collect paperwork for registration and visa steps', detail: 'Passport scans, degree, proof of address strategy, and insurance notes.', category: 'Docs', phase: 'Now', impact: 'High' },
    { id: 'de-2', title: 'Create a bureaucracy timeline', detail: 'Map Anmeldung, insurance, tax ID, banking, and permit milestones.', category: 'Arrival', phase: 'Now', impact: 'High' },
    { id: 'de-3', title: 'Learn city-specific housing reality', detail: 'Compare Berlin, Hamburg, and Munich timelines and pricing.', category: 'Housing', phase: 'This month', impact: 'High' },
    { id: 'de-4', title: 'Build a language starter pack', detail: 'Practice housing, grocery, transport, and job-intro vocabulary.', category: 'Arrival', phase: 'This month', impact: 'Medium' },
    { id: 'de-5', title: 'Set a savings target for deposits and admin costs', detail: 'Cover housing deposit, transit, insurance, and buffer.', category: 'Money', phase: 'This month', impact: 'High' },
    { id: 'de-6', title: 'Prepare a Europe-ready resume version', detail: 'Tighten CV formatting and short profile summary.', category: 'Work', phase: 'Before flight', impact: 'Medium' },
  ],
};

const categoryOrder: Category[] = ['Docs', 'Money', 'Housing', 'Work', 'Arrival'];
const phaseOrder: Task['phase'][] = ['Now', 'This month', 'Before flight'];

const STORAGE_KEY = 'movemap-state-v1';

function currency(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export default function App() {
  const [destination, setDestination] = useState<DestinationKey>('japan');
  const [monthsUntilMove, setMonthsUntilMove] = useState(4);
  const [savings, setSavings] = useState(6500);
  const [monthlyBudget, setMonthlyBudget] = useState(1800);
  const [hasPortfolio, setHasPortfolio] = useState(true);
  const [hasResume, setHasResume] = useState(true);
  const [completed, setCompleted] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [focusCategory, setFocusCategory] = useState<Category | 'All'>('All');

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw) as {
        destination?: DestinationKey;
        monthsUntilMove?: number;
        savings?: number;
        monthlyBudget?: number;
        hasPortfolio?: boolean;
        hasResume?: boolean;
        completed?: string[];
        notes?: string;
        focusCategory?: Category | 'All';
      };

      if (saved.destination) setDestination(saved.destination);
      if (typeof saved.monthsUntilMove === 'number') setMonthsUntilMove(saved.monthsUntilMove);
      if (typeof saved.savings === 'number') setSavings(saved.savings);
      if (typeof saved.monthlyBudget === 'number') setMonthlyBudget(saved.monthlyBudget);
      if (typeof saved.hasPortfolio === 'boolean') setHasPortfolio(saved.hasPortfolio);
      if (typeof saved.hasResume === 'boolean') setHasResume(saved.hasResume);
      if (Array.isArray(saved.completed)) setCompleted(saved.completed);
      if (typeof saved.notes === 'string') setNotes(saved.notes);
      if (saved.focusCategory) setFocusCategory(saved.focusCategory);
    } catch {
      // ignore corrupt local storage
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ destination, monthsUntilMove, savings, monthlyBudget, hasPortfolio, hasResume, completed, notes, focusCategory }),
    );
  }, [destination, monthsUntilMove, savings, monthlyBudget, hasPortfolio, hasResume, completed, notes, focusCategory]);

  const destinationInfo = destinations[destination];
  const allTasks = baseTasks[destination];

  const filteredTasks = useMemo(() => {
    if (focusCategory === 'All') return allTasks;
    return allTasks.filter((task) => task.category === focusCategory);
  }, [allTasks, focusCategory]);

  const completedCount = allTasks.filter((task) => completed.includes(task.id)).length;
  const readinessScore = useMemo(() => {
    const taskRatio = completedCount / allTasks.length;
    const savingsTarget = monthlyBudget * 3 + 1800;
    const savingsRatio = Math.min(1, savings / savingsTarget);
    const prepBonus = (hasPortfolio ? 0.12 : 0) + (hasResume ? 0.12 : 0);
    return Math.round((taskRatio * 0.56 + savingsRatio * 0.2 + prepBonus + Math.min(monthsUntilMove / 8, 0.12)) * 100);
  }, [allTasks.length, completedCount, hasPortfolio, hasResume, monthsUntilMove, monthlyBudget, savings]);

  const runwayMonths = (savings / Math.max(1, monthlyBudget)).toFixed(1);
  const savingsTarget = monthlyBudget * 3 + 1800;
  const shortfall = Math.max(0, savingsTarget - savings);

  const phaseGroups = phaseOrder.map((phase) => ({ phase, tasks: filteredTasks.filter((task) => task.phase === phase) }));
  const nextActions = allTasks.filter((task) => !completed.includes(task.id)).slice(0, 3);
  const categoryProgress = categoryOrder.map((category) => {
    const tasks = allTasks.filter((task) => task.category === category);
    const done = tasks.filter((task) => completed.includes(task.id)).length;
    return { category, done, total: tasks.length };
  });

  function toggleTask(id: string) {
    setCompleted((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function resetPlan() {
    setCompleted([]);
    setNotes('');
    setHasPortfolio(true);
    setHasResume(true);
  }

  return (
    <div className="page-shell">
      <div className="bg-orb orb-a" />
      <div className="bg-orb orb-b" />
      <div className="bg-grid" />

      <main className="container">
        <section className="hero card glass">
          <div className="hero-copy">
            <span className="eyebrow">MoveMap · Relocation planning tool</span>
            <h1>Plan an international move without drowning in admin.</h1>
            <p className="hero-text">
              MoveMap gives you a destination-aware checklist, savings runway, and readiness score so you can go from
              “I want to move” to “I know exactly what to do next.”
            </p>

            <div className="hero-metrics">
              <div>
                <strong>{destinationInfo.heroMetric}</strong>
                <span>{destinationInfo.vibe}</span>
              </div>
              <div>
                <strong>{readinessScore}% ready</strong>
                <span>{completedCount} of {allTasks.length} destination tasks complete</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="mini-card">
              <span>Selected route</span>
              <strong>{destinationInfo.name}</strong>
              <p>{destinationInfo.region}</p>
            </div>
            <div className="mini-card accent">
              <span>Runway</span>
              <strong>{runwayMonths} months</strong>
              <p>based on your current monthly budget</p>
            </div>
            <div className="mini-card">
              <span>Arrival focus</span>
              <strong>{destinationInfo.arrivalFocus}</strong>
            </div>
          </div>
        </section>

        <section className="layout-grid">
          <aside className="card controls glass">
            <div className="section-head">
              <span className="eyebrow">Planner setup</span>
              <h2>Shape your move</h2>
            </div>

            <label className="field">
              <span>Destination</span>
              <select value={destination} onChange={(e) => setDestination(e.target.value as DestinationKey)}>
                {Object.entries(destinations).map(([key, value]) => (
                  <option key={key} value={key}>{value.name}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <div className="field-inline">
                <span>Months until move</span>
                <strong>{monthsUntilMove}</strong>
              </div>
              <input type="range" min="1" max="12" value={monthsUntilMove} onChange={(e) => setMonthsUntilMove(Number(e.target.value))} />
            </label>

            <label className="field">
              <div className="field-inline">
                <span>Savings</span>
                <strong>{currency(savings)}</strong>
              </div>
              <input type="range" min="1000" max="20000" step="250" value={savings} onChange={(e) => setSavings(Number(e.target.value))} />
            </label>

            <label className="field">
              <div className="field-inline">
                <span>Expected monthly spend</span>
                <strong>{currency(monthlyBudget)}</strong>
              </div>
              <input type="range" min="900" max="4000" step="100" value={monthlyBudget} onChange={(e) => setMonthlyBudget(Number(e.target.value))} />
            </label>

            <div className="toggle-grid">
              <button className={`toggle-chip ${hasPortfolio ? 'active' : ''}`} onClick={() => setHasPortfolio((v) => !v)}>
                {hasPortfolio ? '✓' : '○'} Portfolio ready
              </button>
              <button className={`toggle-chip ${hasResume ? 'active' : ''}`} onClick={() => setHasResume((v) => !v)}>
                {hasResume ? '✓' : '○'} Resume ready
              </button>
            </div>

            <div className="destination-note" style={{ borderColor: destinationInfo.color }}>
              <strong>{destinationInfo.name}</strong>
              <p>{destinationInfo.visaHint}</p>
            </div>

            <button className="ghost-button" onClick={resetPlan}>Reset progress</button>
          </aside>

          <section className="content-stack">
            <div className="insight-grid">
              <article className="card metric-card">
                <span className="metric-label">Readiness score</span>
                <strong>{readinessScore}%</strong>
                <p>Blends task completion, savings runway, and job-material readiness.</p>
              </article>
              <article className="card metric-card">
                <span className="metric-label">Savings target</span>
                <strong>{currency(savingsTarget)}</strong>
                <p>{shortfall > 0 ? `${currency(shortfall)} left to hit a safer launch buffer.` : 'You are above the suggested launch buffer.'}</p>
              </article>
              <article className="card metric-card">
                <span className="metric-label">Typical housing</span>
                <strong>{destinationInfo.housingRange}</strong>
                <p>Starter estimate for shared housing or room-based setups.</p>
              </article>
              <article className="card metric-card">
                <span className="metric-label">Starter income</span>
                <strong>{destinationInfo.salaryRange}</strong>
                <p>Useful as a rough benchmark for early job planning.</p>
              </article>
            </div>

            <article className="card">
              <div className="section-head section-head-inline">
                <div>
                  <span className="eyebrow">Focus board</span>
                  <h2>Do these next</h2>
                </div>
                <div className="pill">{destinationInfo.name}</div>
              </div>
              <div className="next-actions">
                {nextActions.map((task) => (
                  <div key={task.id} className="next-action">
                    <div>
                      <span className="task-tag">{task.category}</span>
                      <h3>{task.title}</h3>
                      <p>{task.detail}</p>
                    </div>
                    <button className="primary-button" onClick={() => toggleTask(task.id)}>Mark done</button>
                  </div>
                ))}
              </div>
            </article>

            <article className="card">
              <div className="section-head section-head-inline">
                <div>
                  <span className="eyebrow">Checklist</span>
                  <h2>Destination-aware planning</h2>
                </div>
                <div className="filters">
                  <button className={`filter-chip ${focusCategory === 'All' ? 'active' : ''}`} onClick={() => setFocusCategory('All')}>All</button>
                  {categoryOrder.map((category) => (
                    <button key={category} className={`filter-chip ${focusCategory === category ? 'active' : ''}`} onClick={() => setFocusCategory(category)}>{category}</button>
                  ))}
                </div>
              </div>

              <div className="phase-columns">
                {phaseGroups.map(({ phase, tasks }) => (
                  <div key={phase} className="phase-column">
                    <div className="phase-title">{phase}</div>
                    <div className="task-list">
                      {tasks.map((task) => {
                        const done = completed.includes(task.id);
                        return (
                          <button key={task.id} className={`task-card ${done ? 'done' : ''}`} onClick={() => toggleTask(task.id)}>
                            <div className="task-card-top">
                              <span className="task-tag">{task.category}</span>
                              <span className={`impact ${task.impact.toLowerCase()}`}>{task.impact}</span>
                            </div>
                            <strong>{task.title}</strong>
                            <p>{task.detail}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <div className="dual-grid">
              <article className="card">
                <div className="section-head">
                  <span className="eyebrow">Progress by category</span>
                  <h2>Where you are strongest</h2>
                </div>
                <div className="progress-list">
                  {categoryProgress.map((item) => {
                    const ratio = item.total === 0 ? 0 : (item.done / item.total) * 100;
                    return (
                      <div key={item.category} className="progress-row">
                        <div className="progress-head">
                          <span>{item.category}</span>
                          <strong>{item.done}/{item.total}</strong>
                        </div>
                        <div className="progress-bar">
                          <div style={{ width: `${ratio}%`, background: destinationInfo.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>

              <article className="card">
                <div className="section-head">
                  <span className="eyebrow">Strategy note</span>
                  <h2>Your move brief</h2>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Write your current move plan, target month, landing city, or recruiter notes..."
                />
                <p className="muted">Saved automatically in your browser.</p>
              </article>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
