import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  ExternalLink,
  FileDown,
  Filter,
  FlaskConical,
  GitCompareArrows,
  Globe2,
  GraduationCap,
  Info,
  ListFilter,
  LoaderCircle,
  LockKeyhole,
  Network as NetworkIcon,
  Plus,
  Search,
  Settings as SettingsIcon,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import type { Opportunity, StudentProfile } from "@scholarmesh/domain";
import { evaluateEligibility } from "@scholarmesh/eligibility-engine";
import { compareFunding } from "@scholarmesh/funding-engine";
import {
  DEMO_OPPORTUNITIES,
  getOpportunity,
  listOpportunities,
} from "@scholarmesh/source-registry";
import { StudentProfileSchema } from "@scholarmesh/schemas";
import { emptyProfile, localDb } from "./db";

type CompareContext = { ids: string[]; setIds: (ids: string[]) => void };
const COMPARE_KEY = "scholarmesh:compare";
const CHECKLIST_KEY = "scholarmesh:planner";

function useCompare(): CompareContext {
  const [ids, setIdsRaw] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(COMPARE_KEY) ?? "[]") as string[];
    } catch {
      return [];
    }
  });
  const setIds = (next: string[]) => {
    const unique = [...new Set(next)].slice(0, 3);
    setIdsRaw(unique);
    localStorage.setItem(COMPARE_KEY, JSON.stringify(unique));
  };
  return { ids, setIds };
}

function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function OpportunityCard({
  item,
  compare,
}: {
  item: Opportunity;
  compare?: CompareContext;
}) {
  const selected = compare?.ids.includes(item.id) ?? false;
  return (
    <article className="opportunity-card">
      <div className="card-topline">
        <span className="tag tag-demo">DEMO FIXTURE</span>
        <span className="text-muted">
          <Globe2 size={14} />
          {item.destination_country}
        </span>
      </div>
      <Link to={`/opportunity/${item.id}`} className="opportunity-title">
        {item.title}
        <ArrowUpRight size={16} />
      </Link>
      <p className="provider-name">
        {item.provider_name} <span>· fictional example</span>
      </p>
      <div className="card-meta">
        <span>
          <GraduationCap size={15} />
          {item.degree_levels.join(", ")}
        </span>
        <span>
          <BookOpen size={15} />
          {item.academic_fields[0]}
        </span>
      </div>
      <div className="card-foot">
        <span className="status-pill status-unknown">
          <CircleHelp size={13} />
          Funding & dates unknown
        </span>
        {compare && (
          <button
            className={`button button-quiet button-sm ${selected ? "button-selected" : ""}`}
            onClick={() =>
              compare.setIds(
                selected
                  ? compare.ids.filter((id) => id !== item.id)
                  : [...compare.ids, item.id],
              )
            }
            aria-pressed={selected}
          >
            {selected ? <Check size={14} /> : <Plus size={14} />}
            {selected ? "Added" : "Compare"}
          </button>
        )}
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="stat-card">
      <span className="stat-label">{label}</span>
      <strong>{value}</strong>
      <span className="stat-note">{note}</span>
    </div>
  );
}

function Home() {
  const compare = useCompare();
  const featured = DEMO_OPPORTUNITIES.slice(0, 3);
  return (
    <div className="home-page">
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-orb">
              <Sparkles size={14} />
            </span>{" "}
            A calmer way to navigate education funding
          </div>
          <h1>
            Make your next
            <br />
            <span>study move</span> with clarity.
          </h1>
          <p>
            ScholarMesh brings opportunity discovery, eligibility checks and
            application planning into one evidence-first workspace.
          </p>
          <div className="hero-actions">
            <Link to="/explore" className="button button-primary">
              Explore opportunities <ArrowRight size={16} />
            </Link>
            <Link to="/profile" className="button button-secondary">
              Build your profile
            </Link>
          </div>
          <div className="hero-assurance">
            <ShieldCheck size={15} /> Your profile stays local until you choose
            otherwise
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-core">
            <GraduationCap size={34} />
          </div>
          <div className="orbit-node node-a">
            <Search size={17} />
          </div>
          <div className="orbit-node node-b">
            <BadgeCheck size={17} />
          </div>
          <div className="orbit-node node-c">
            <Globe2 size={17} />
          </div>
          <div className="hero-art-caption">Ideas into opportunities</div>
        </div>
      </section>
      <div className="stats-grid">
        <Stat label="DEMO RECORDS" value="20" note="Fictional examples only" />
        <Stat
          label="ELIGIBILITY"
          value="Rule-based"
          note="Unknown stays unknown"
        />
        <Stat
          label="PROFILE STORAGE"
          value="On-device"
          note="IndexedDB · no account"
        />
        <Stat
          label="SOURCES"
          value="Transparent"
          note="Evidence status on every record"
        />
      </div>
      <section className="section-block">
        <div className="section-title-row">
          <div>
            <div className="eyebrow">DISCOVER</div>
            <h2>Start with a direction</h2>
            <p>
              Browse demonstration records by study goal. Real listings are not
              yet connected.
            </p>
          </div>
          <Link className="text-link" to="/explore">
            Explore all demos <ArrowRight size={15} />
          </Link>
        </div>
        <div className="opportunity-grid">
          {featured.map((item) => (
            <OpportunityCard key={item.id} item={item} compare={compare} />
          ))}
        </div>
      </section>
      <section className="workflow-panel">
        <div>
          <div className="eyebrow">A THOUGHTFUL WORKFLOW</div>
          <h2>From first search to next step.</h2>
          <p>
            One place to evaluate evidence, compare what is known, and keep
            track of your own checklist.
          </p>
        </div>
        <div className="workflow-steps">
          <div>
            <span>01</span>
            <b>Discover</b>
            <small>Search structured demo records</small>
          </div>
          <div>
            <span>02</span>
            <b>Understand</b>
            <small>Evaluate each criterion clearly</small>
          </div>
          <div>
            <span>03</span>
            <b>Plan</b>
            <small>Keep your next steps in view</small>
          </div>
        </div>
      </section>
    </div>
  );
}

function Explore() {
  const compare = useCompare();
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [degree, setDegree] = useState("");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const pageSize = 9;
  const matches = useMemo(
    () =>
      listOpportunities({
        q: query || undefined,
        country: country || undefined,
        degree: degree || undefined,
      }),
    [query, country, degree],
  );
  const sorted = useMemo(
    () =>
      [...matches].sort((a, b) =>
        sort === "title"
          ? a.title.localeCompare(b.title)
          : a.id.localeCompare(b.id),
      ),
    [matches, sort],
  );
  const visible = sorted.slice((page - 1) * pageSize, page * pageSize);
  const maxPage = Math.max(1, Math.ceil(sorted.length / pageSize));
  const reset = () => {
    setQuery("");
    setCountry("");
    setDegree("");
    setPage(1);
  };
  return (
    <div>
      <PageHeading
        eyebrow="OPPORTUNITY EXPLORER"
        title="Find your next possibility"
        description="Search and filter fictional sample records. No current openings, awards, or deadlines are represented."
        action={
          <span className="tag tag-demo">
            <FlaskConical size={14} />
            Demo dataset
          </span>
        }
      />
      <div className="search-panel">
        <label className="search-field">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search title, provider, or field"
            aria-label="Search opportunities"
          />
        </label>
        <label className="filter-field">
          <Globe2 size={16} />
          <select
            aria-label="Filter by country"
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All destinations</option>
            {[
              ...new Set(DEMO_OPPORTUNITIES.map((x) => x.destination_country)),
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
        <label className="filter-field">
          <GraduationCap size={16} />
          <select
            aria-label="Filter by degree"
            value={degree}
            onChange={(e) => {
              setDegree(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Any degree</option>
            <option value="masters">Master’s</option>
            <option value="phd">PhD</option>
          </select>
          <ChevronDown size={15} />
        </label>
        <label className="filter-field">
          <ArrowDownUp size={16} />
          <select
            aria-label="Sort results"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="relevance">Relevance</option>
            <option value="title">Title A–Z</option>
          </select>
          <ChevronDown size={15} />
        </label>
        <button className="button button-quiet" onClick={reset}>
          <X size={15} />
          Reset
        </button>
      </div>
      <div className="results-toolbar">
        <span>
          <b>{sorted.length}</b> demo records
        </span>
        <span>
          <Filter size={14} />
          Funding, deadlines & verification are deliberately unknown
        </span>
      </div>
      {visible.length ? (
        <div className="opportunity-grid">
          {visible.map((item) => (
            <OpportunityCard key={item.id} item={item} compare={compare} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={25} />
          <h3>No matching demo records</h3>
          <p>Try a different query or clear a filter.</p>
          <button className="button button-secondary" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
      <div className="pagination">
        <span>
          Page {page} of {maxPage}
        </span>
        <div>
          <button
            className="button button-secondary button-sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <button
            className="button button-secondary button-sm"
            disabled={page >= maxPage}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function Profile() {
  const [profile, setProfile] = useState<StudentProfile>(emptyProfile);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    localDb.profiles
      .get("current")
      .then((saved) => {
        if (saved) {
          const { id: _id, ...value } = saved;
          setProfile(value);
        }
      })
      .finally(() => setLoaded(true));
  }, []);
  const update = <K extends keyof StudentProfile>(
    key: K,
    value: StudentProfile[K],
  ) => setProfile((current) => ({ ...current, [key]: value }));
  const save = async () => {
    const parsed = StudentProfileSchema.parse(profile);
    await localDb.profiles.put({ ...parsed, id: "current" });
    toast.success("Profile saved on this device.");
  };
  const clear = async () => {
    await localDb.profiles.delete("current");
    setProfile(emptyProfile);
    toast.success("Local profile cleared.");
  };
  const exportProfile = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "scholarmesh-profile.json";
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Profile export downloaded.");
  };
  const countries = ["Finland", "Germany", "Netherlands", "Sweden", "Canada"];
  return (
    <div>
      <PageHeading
        eyebrow="YOUR LOCAL PROFILE"
        title="A little context goes a long way"
        description="Only save details that help evaluate your study goals. This profile stays in this browser; it is not automatically sent to a peer."
      />
      <div className="callout callout-blue">
        <LockKeyhole size={18} />
        <div>
          <b>Stored locally with IndexedDB</b>
          <p>
            No account or server-side profile storage is used. Your profile is
            not included in cross-origin requests by default.
          </p>
        </div>
      </div>
      {!loaded ? (
        <div className="loading-state">
          <LoaderCircle className="spin" /> Loading local profile…
        </div>
      ) : (
        <div className="form-card">
          <div className="form-section">
            <h2>Study goals</h2>
            <div className="form-grid">
              <label className="form-label">
                Target degree
                <select
                  value={profile.target_degree_level ?? ""}
                  onChange={(e) =>
                    update(
                      "target_degree_level",
                      (e.target.value ||
                        null) as StudentProfile["target_degree_level"],
                    )
                  }
                >
                  <option value="">Not specified</option>
                  <option value="masters">Master’s</option>
                  <option value="phd">PhD</option>
                  <option value="undergraduate">Undergraduate</option>
                </select>
              </label>
              <label className="form-label">
                Academic field
                <input
                  value={profile.target_fields.join(", ")}
                  onChange={(e) =>
                    update(
                      "target_fields",
                      e.target.value
                        .split(",")
                        .map((x) => x.trim())
                        .filter(Boolean),
                    )
                  }
                  placeholder="e.g. Artificial intelligence"
                />
              </label>
              <label className="form-label">
                Target destinations
                <input
                  value={profile.target_countries.join(", ")}
                  onChange={(e) =>
                    update(
                      "target_countries",
                      e.target.value
                        .split(",")
                        .map((x) => x.trim())
                        .filter(Boolean),
                    )
                  }
                  placeholder={countries.join(", ")}
                />
              </label>
              <label className="form-label">
                Citizenship category
                <input
                  value={profile.citizenship_category ?? ""}
                  onChange={(e) =>
                    update("citizenship_category", e.target.value || null)
                  }
                  placeholder="Optional; no passport details"
                />
              </label>
            </div>
          </div>
          <div className="form-section">
            <h2>
              Academic context <span className="optional-label">Optional</span>
            </h2>
            <p>
              Do not enter documents or sensitive identity details. Grading
              scales are never converted automatically.
            </p>
            <div className="form-grid">
              <label className="form-label">
                Score
                <input
                  type="number"
                  min="0"
                  value={profile.academic_score ?? ""}
                  onChange={(e) =>
                    update(
                      "academic_score",
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                  placeholder="Leave blank if unknown"
                />
              </label>
              <label className="form-label">
                Language test
                <input
                  value={profile.language_tests[0]?.name ?? ""}
                  onChange={(e) =>
                    update(
                      "language_tests",
                      e.target.value
                        ? [
                            {
                              name: e.target.value,
                              score: profile.language_tests[0]?.score ?? 0,
                            },
                          ]
                        : [],
                    )
                  }
                  placeholder="Optional, e.g. IELTS"
                />
              </label>
              <label className="form-label">
                Language test score
                <input
                  type="number"
                  min="0"
                  value={profile.language_tests[0]?.score ?? ""}
                  onChange={(e) => {
                    const name = profile.language_tests[0]?.name;
                    update(
                      "language_tests",
                      name && e.target.value !== ""
                        ? [{ name, score: Number(e.target.value) }]
                        : [],
                    );
                  }}
                  placeholder="Optional"
                />
              </label>
              <label className="form-label">
                Grading scale
                <input
                  value={profile.grading_scale ?? ""}
                  onChange={(e) =>
                    update("grading_scale", e.target.value || null)
                  }
                  placeholder="e.g. 4.0 GPA, 0–100"
                />
              </label>
              <label className="form-label">
                Annual budget
                <input
                  type="number"
                  min="0"
                  value={profile.annual_budget ?? ""}
                  onChange={(e) =>
                    update(
                      "annual_budget",
                      e.target.value === "" ? null : Number(e.target.value),
                    )
                  }
                  placeholder="Optional"
                />
              </label>
              <label className="form-label">
                Funding preference
                <select
                  value={profile.funding_preference}
                  onChange={(e) =>
                    update(
                      "funding_preference",
                      e.target.value as StudentProfile["funding_preference"],
                    )
                  }
                >
                  <option value="any">Any / not specified</option>
                  <option value="full">Full funding preferred</option>
                  <option value="partial">Partial funding acceptable</option>
                </select>
              </label>
            </div>
          </div>
          <div className="form-actions">
            <button
              className="button button-primary"
              onClick={() => void save()}
            >
              <Check size={16} />
              Save locally
            </button>
            <button className="button button-secondary" onClick={exportProfile}>
              <FileDown size={16} />
              Export JSON
            </button>
            <button
              className="button button-danger"
              onClick={() => void clear()}
            >
              <Trash2 size={15} />
              Clear profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Opportunity() {
  const { id = "" } = useParams();
  const item = getOpportunity(id);
  if (!item)
    return (
      <div className="empty-state">
        <CircleHelp />
        <h2>Demo record not found</h2>
        <Link className="button button-secondary" to="/explore">
          Back to explore
        </Link>
      </div>
    );
  return (
    <div>
      <div className="back-link">
        <Link to="/explore">← Back to explore</Link>
        <span className="tag tag-demo">DEMO FIXTURE · FICTIONAL</span>
      </div>
      <PageHeading
        eyebrow="OPPORTUNITY DETAILS"
        title={item.title}
        description={`${item.provider_name} · ${item.destination_country}. This record is illustrative only and does not describe a real institution or award.`}
      />
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-card">
            <div className="detail-card-head">
              <h2>Overview</h2>
              <span className="status-pill status-unknown">
                <CircleHelp size={14} />
                Not verified
              </span>
            </div>
            <p>
              This fictional sample demonstrates how ScholarMesh displays
              structured opportunity information. It is not a real program and
              has no real application window.
            </p>
            <div className="detail-facts">
              <div>
                <span>Degree level</span>
                <b>{item.degree_levels.join(", ")}</b>
              </div>
              <div>
                <span>Field</span>
                <b>{item.academic_fields.join(", ")}</b>
              </div>
              <div>
                <span>Deadline</span>
                <b>Unknown</b>
              </div>
              <div>
                <span>Last checked</span>
                <b>Not checked</b>
              </div>
            </div>
          </div>
          <div className="detail-card">
            <h2>Eligibility information</h2>
            <div className="criteria-row">
              <CircleHelp size={16} />
              <div>
                <b>Citizenship eligibility</b>
                <p>{item.citizenship_rules}</p>
              </div>
              <span className="status-pill status-unknown">Unknown</span>
            </div>
            <div className="criteria-row">
              <CircleHelp size={16} />
              <div>
                <b>Academic requirement</b>
                <p>{item.academic_requirements}</p>
              </div>
              <span className="status-pill status-unknown">Unknown</span>
            </div>
            <div className="criteria-row">
              <CircleHelp size={16} />
              <div>
                <b>Language requirement</b>
                <p>{item.language_requirements}</p>
              </div>
              <span className="status-pill status-unknown">Unknown</span>
            </div>
          </div>
          <div className="detail-card">
            <h2>Source evidence</h2>
            {item.sources.map((source) => (
              <div className="source-row" key={source.id}>
                <span className="source-icon">
                  <ShieldAlert size={16} />
                </span>
                <div>
                  <b>DEMO placeholder · {source.domain}</b>
                  <p>{source.evidence_text}</p>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.url} <ExternalLink size={13} />
                  </a>
                </div>
                <span className="tag tag-muted">Manual review</span>
              </div>
            ))}
          </div>
        </div>
        <aside className="detail-aside">
          <div className="funding-card">
            <div className="eyebrow">FUNDING SNAPSHOT</div>
            <h3>Amounts unavailable</h3>
            <p>Missing values remain unknown; they are not treated as zero.</p>
            <div className="funding-line">
              <span>Tuition</span>
              <b>Unknown</b>
            </div>
            <div className="funding-line">
              <span>Tuition coverage</span>
              <b>Unknown</b>
            </div>
            <div className="funding-line">
              <span>Stipend</span>
              <b>Unknown</b>
            </div>
            <div className="funding-line">
              <span>Living support</span>
              <b>Unknown</b>
            </div>
            <Link className="button button-secondary button-full" to="/compare">
              Compare funding
            </Link>
          </div>
          <div className="detail-card">
            <h3>Helpful next steps</h3>
            <Link className="list-link" to="/eligibility">
              Check eligibility <ArrowRight size={15} />
            </Link>
            <Link className="list-link" to="/planner">
              Open your planner <ArrowRight size={15} />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function useSavedProfile() {
  const [profile, setProfile] = useState<StudentProfile>(emptyProfile);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    localDb.profiles
      .get("current")
      .then((saved) => {
        if (saved) {
          const { id: _id, ...rest } = saved;
          setProfile(rest);
        }
      })
      .finally(() => setReady(true));
  }, []);
  return { profile, ready, setProfile };
}

function Eligibility() {
  const { profile, ready } = useSavedProfile();
  const [selected, setSelected] = useState(DEMO_OPPORTUNITIES[0]!.id);
  const opportunity = getOpportunity(selected)!;
  const result = evaluateEligibility(opportunity, profile);
  return (
    <div>
      <PageHeading
        eyebrow="DETERMINISTIC ASSESSMENT"
        title="Eligibility, criterion by criterion"
        description="A rule engine compares entered values with explicitly labelled demo rules. Missing information is never guessed."
        action={
          <Link className="button button-secondary" to="/profile">
            Edit profile <ArrowUpRight size={15} />
          </Link>
        }
      />
      <div className="callout callout-amber">
        <Info size={18} />
        <div>
          <b>Demo-only rules</b>
          <p>
            These synthetic criteria demonstrate deterministic evaluation; they
            are not real admissions rules.
          </p>
        </div>
      </div>
      <div className="assessment-toolbar">
        <label className="form-label inline-label">
          Demo record
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
          >
            {DEMO_OPPORTUNITIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <span
          className={`overall-result ${result.overall_status === "NOT_ELIGIBLE" ? "result-negative" : result.overall_status === "LIKELY_ELIGIBLE" ? "result-positive" : "result-unknown"}`}
        >
          <CircleHelp size={16} />
          {ready
            ? result.overall_status.replaceAll("_", " ")
            : "Loading profile…"}
        </span>
      </div>
      <div className="criteria-table">
        <div className="criteria-table-head">
          <span>REQUIREMENT</span>
          <span>YOUR VALUE</span>
          <span>ASSESSMENT</span>
          <span>EVIDENCE</span>
        </div>
        {result.criteria.map((criterion) => (
          <div className="criteria-table-row" key={criterion.criterion_id}>
            <div>
              <b>{criterion.requirement}</b>
              <small>
                {criterion.mandatory ? "Mandatory demo rule" : "Optional"}
              </small>
            </div>
            <div>{criterion.applicant_value ?? "Not provided"}</div>
            <div>
              <span
                className={`status-pill ${criterion.status === "MEETS" ? "status-good" : criterion.status === "DOES_NOT_MEET" ? "status-bad" : "status-unknown"}`}
              >
                {criterion.status === "MEETS" ? (
                  <CheckCircle2 size={13} />
                ) : (
                  <CircleHelp size={13} />
                )}
                {criterion.status}
              </span>
              <small>{criterion.explanation}</small>
            </div>
            <div>
              <span className="tag tag-muted">DEMO</span>
            </div>
          </div>
        ))}
      </div>
      <p className="fine-print">
        This is not an admissions decision or a prediction of success. All data
        is fictional.
      </p>
    </div>
  );
}

function Compare() {
  const { ids, setIds } = useCompare();
  const items = ids
    .map((id) => getOpportunity(id))
    .filter((item): item is Opportunity => Boolean(item));
  return (
    <div>
      <PageHeading
        eyebrow="FUNDING COMPARISON"
        title="Compare what is known"
        description="Keep each funding component separate. Unknown amounts are never treated as zero."
        action={
          <Link className="button button-secondary" to="/explore">
            <Plus size={15} />
            Add demos
          </Link>
        }
      />
      {!items.length ? (
        <div className="empty-state">
          <GitCompareArrows size={25} />
          <h3>Your comparison is empty</h3>
          <p>
            Add up to three demo records from Explore to compare their
            structured funding information.
          </p>
          <Link className="button button-primary" to="/explore">
            Browse demos <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Funding component</th>
                {items.map((item) => (
                  <th key={item.id}>
                    <Link to={`/opportunity/${item.id}`}>{item.title}</Link>
                    <button
                      className="remove-compare"
                      onClick={() => setIds(ids.filter((id) => id !== item.id))}
                      aria-label={`Remove ${item.title}`}
                    >
                      <X size={14} />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  "tuition_fee",
                  "tuition_coverage",
                  "remaining_tuition",
                  "stipend",
                  "living_support",
                ] as const
              ).map((field) => (
                <tr key={field}>
                  <th>{field.replaceAll("_", " ")}</th>
                  {items.map((item) => {
                    const summary = compareFunding(item);
                    const value =
                      field === "remaining_tuition"
                        ? summary.remaining_tuition
                        : summary[field];
                    return (
                      <td key={item.id}>
                        {typeof value === "object" &&
                        "amount" in value &&
                        value.amount !== null
                          ? `${value.amount} ${value.currency ?? ""}${"payment_period" in value && value.payment_period ? ` / ${value.payment_period}` : ""}`
                          : "Unknown"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="callout callout-blue">
            <CircleHelp size={17} />
            <div>
              <b>Unknown is not zero</b>
              <p>
                All demo records have no verified funding amounts. Currency
                conversions and fully funded claims are not inferred.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type PlanTask = {
  id: string;
  text: string;
  done: boolean;
  opportunityId: string;
};
function Planner() {
  const [tasks, setTasks] = useState<PlanTask[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem(CHECKLIST_KEY) ?? "[]",
      ) as PlanTask[];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState("");
  const [opportunityId, setOpportunityId] = useState(DEMO_OPPORTUNITIES[0]!.id);
  const persist = (next: PlanTask[]) => {
    setTasks(next);
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
  };
  const addTask = () => {
    const value = text.trim();
    if (!value) return;
    persist([
      ...tasks,
      { id: crypto.randomUUID(), text: value, done: false, opportunityId },
    ]);
    setText("");
    toast.success("Reminder saved locally.");
  };
  const exportPlan = () => {
    const blob = new Blob(
      [JSON.stringify({ label: "ScholarMesh demo planner", tasks }, null, 2)],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "scholarmesh-plan.json";
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Planner export downloaded.");
  };
  return (
    <div>
      <PageHeading
        eyebrow="APPLICATION PLANNER"
        title="Keep your next steps close"
        description="Add your own reminders and mark them complete. No application documents or source-backed deadlines are fabricated."
        action={
          <button className="button button-secondary" onClick={exportPlan}>
            <FileDown size={15} />
            Export plan
          </button>
        }
      />
      <div className="planner-summary">
        <div>
          <ClipboardList size={20} />
          <span>
            <b>{tasks.filter((task) => !task.done).length}</b>
            <small>open reminders</small>
          </span>
        </div>
        <div>
          <CheckCircle2 size={20} />
          <span>
            <b>{tasks.filter((task) => task.done).length}</b>
            <small>completed</small>
          </span>
        </div>
        <div>
          <Clock3 size={20} />
          <span>
            <b>—</b>
            <small>verified deadlines</small>
          </span>
        </div>
      </div>
      <div className="callout callout-amber">
        <Info size={18} />
        <div>
          <b>No dates are source-backed in the demo dataset</b>
          <p>
            ScholarMesh does not invent due dates or automatically submit
            applications. Add personal reminders below.
          </p>
        </div>
      </div>
      <div className="planner-add">
        <label className="form-label">
          Related demo record
          <select
            value={opportunityId}
            onChange={(e) => setOpportunityId(e.target.value)}
          >
            {DEMO_OPPORTUNITIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTask();
          }}
        >
          <label className="form-label">
            Add a personal reminder
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. Ask advisor about a reference"
              maxLength={140}
            />
          </label>
          <button className="button button-primary">
            <Plus size={15} />
            Add reminder
          </button>
        </form>
      </div>
      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-inline">
            <ListFilter size={18} />
            <span>No reminders yet. Add a personal task to begin.</span>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              className={`task-row ${task.done ? "task-done" : ""}`}
              key={task.id}
            >
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() =>
                    persist(
                      tasks.map((item) =>
                        item.id === task.id
                          ? { ...item, done: !item.done }
                          : item,
                      ),
                    )
                  }
                />
                <span className="custom-check">
                  <Check size={12} />
                </span>
                <span>{task.text}</span>
              </label>
              <Link to={`/opportunity/${task.opportunityId}`}>
                {getOpportunity(task.opportunityId)?.title ?? "Demo"}
                <ArrowUpRight size={13} />
              </Link>
              <button
                className="icon-button icon-danger"
                aria-label="Delete reminder"
                onClick={() =>
                  persist(tasks.filter((item) => item.id !== task.id))
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function Network() {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(false);
  const [peerState, setPeerState] = useState<"idle" | "denied" | "requested">(
    "idle",
  );
  const start = () => {
    setPeerState("idle");
    setDialog(true);
  };
  const approve = () => {
    setDialog(false);
    setPeerState("requested");
    navigate("/assistant", {
      state: {
        prompt:
          "Ask the provider_scholarships network for its clearly labelled demo opportunities in the selected subject or country. Do not send private profile data.",
      },
    });
  };
  const deny = () => {
    setDialog(false);
    setPeerState("denied");
    toast("Peer request denied. No peer fetch was made.");
  };
  useEffect(() => {
    if (!dialog) return;
    const panel = document.querySelector<HTMLElement>(".consent-dialog");
    const focusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ??
          [],
      );
    focusable()[1]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        deny();
      } else if (event.key === "Tab") {
        const buttons = focusable();
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [dialog]);
  return (
    <div>
      <PageHeading
        eyebrow="OPEN AGENTIC WEB"
        title="A network designed for consent"
        description="ScholarMesh can work with named peer networks through the browser runtime. Cross-origin calls are opt-in and private profile details are excluded."
      />
      <div className="network-overview">
        <div className="network-graphic">
          <div className="network-center">
            <GraduationCap size={24} />
            <b>ScholarMesh</b>
            <small>Front agent</small>
          </div>
          <div className="network-link link-top" />
          <div className="network-link link-left" />
          <div className="network-link link-right" />
          <div className="network-node node-top">Discover</div>
          <div className="network-node node-left">Eligibility</div>
          <div className="network-node node-right">Funding</div>
        </div>
        <div className="network-info">
          <span className="eyebrow">LOCAL NETWORK</span>
          <h2>One coordinator, focused specialists</h2>
          <p>
            The public Concierge can delegate grounded actions to narrow
            specialists: discovery, eligibility, funding, source evidence and
            application planning.
          </p>
          <div className="network-status">
            <span className="status-dot" />
            Browser runtime configuration included
          </div>
          <Link className="text-link" to="/assistant">
            Open AI assistant <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <h2 className="subsection-title">Published network artifacts</h2>
      <div className="artifact-grid">
        {[
          "agent-manifest.json",
          "scholarmesh.network.json",
          "links.json",
          "agent-mcp.json",
        ].map((file) => (
          <a
            className="artifact-card"
            href={`/${file}`}
            target="_blank"
            rel="noreferrer"
            key={file}
          >
            <span className="artifact-icon">
              <FileDown size={16} />
            </span>
            <span>
              <b>{file}</b>
              <small>Public metadata · opens in new tab</small>
            </span>
            <ExternalLink size={14} />
          </a>
        ))}
      </div>
      <div className="peer-card">
        <div className="peer-card-head">
          <div className="peer-logo">
            <Globe2 size={20} />
          </div>
          <div>
            <span className="tag tag-demo">INDEPENDENT DEMO NETWORK</span>
            <h2>Provider scholarships</h2>
            <p>
              Local peer origin:{" "}
              <code>https://gcrackti89.github.io/Scholar-Mesh/peer</code> ·
              network <code>provider_scholarships</code>
            </p>
          </div>
          <span className="peer-status">
            <span className="status-dot" />
            Consent required
          </span>
        </div>
        <div className="peer-card-body">
          <div>
            <b>Purpose</b>
            <p>
              Return only the peer site's clearly labelled synthetic examples.
            </p>
          </div>
          <div>
            <b>Fields proposed</b>
            <p>Study level, subject/field, target country — no full profile.</p>
          </div>
          <div>
            <b>Credential boundary</b>
            <p>Your BYOK key and private profile are not sent to the peer.</p>
          </div>
        </div>
        <div className="peer-card-actions">
          <button
            className="button button-primary"
            onClick={start}
            id="peer-request-button"
          >
            <NetworkIcon size={15} />
            Request peer demo
          </button>
          <span>
            {peerState === "denied"
              ? "Denied — no peer request sent."
              : peerState === "requested"
                ? "Continue in the assistant and review its runtime consent card."
                : "Nothing is fetched until you approve."}
          </span>
        </div>
      </div>
      <div className="agent-list">
        <AgentRow
          name="scholarmesh_concierge"
          role="Public front agent"
          tools="Orchestrates specialists, calls local actions, may request the named peer"
        />
        <AgentRow
          name="opportunity_discovery_agent"
          role="Local discovery"
          tools="search_opportunities · get_opportunity_details"
        />
        <AgentRow
          name="eligibility_assessment_agent"
          role="Deterministic assessment"
          tools="check_eligibility"
        />
        <AgentRow
          name="funding_comparison_agent"
          role="Funding analysis"
          tools="compare_funding"
        />
        <AgentRow
          name="source_verification_agent"
          role="Evidence status"
          tools="verify_source"
        />
        <AgentRow
          name="application_planner_agent"
          role="Personal planning"
          tools="get_application_checklist"
        />
      </div>
      {dialog && (
        <div className="modal-backdrop" role="presentation">
          <section
            className="consent-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="peer-consent-heading"
          >
            <button
              className="modal-close"
              aria-label="Close dialog"
              onClick={deny}
            >
              <X size={18} />
            </button>
            <div className="consent-symbol">
              <ShieldAlert size={21} />
            </div>
            <div className="eyebrow">CROSS-ORIGIN REQUEST</div>
            <h2 id="peer-consent-heading">Allow this specific peer network?</h2>
            <p className="consent-host">
              Exact origin{" "}
              <code>https://gcrackti89.github.io/Scholar-Mesh/peer</code>
            </p>
            <dl>
              <div>
                <dt>Network</dt>
                <dd>provider_scholarships</dd>
              </div>
              <div>
                <dt>Purpose</dt>
                <dd>
                  Retrieve the peer site's synthetic demo opportunity examples.
                </dd>
              </div>
              <div>
                <dt>Fields shared</dt>
                <dd>Study level, subject/field, target country.</dd>
              </div>
              <div>
                <dt>Not shared</dt>
                <dd>
                  API key, name, contact details, grades, documents, or full
                  profile.
                </dd>
              </div>
            </dl>
            <div className="consent-actions">
              <button className="button button-secondary" onClick={deny}>
                Deny — do not contact
              </button>
              <button className="button button-primary" onClick={approve}>
                Continue to runtime consent
              </button>
            </div>
            <p className="fine-print">
              The official runtime will request its own explicit consent before
              loading or invoking this remote network.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

function AgentRow({
  name,
  role,
  tools,
}: {
  name: string;
  role: string;
  tools: string;
}) {
  return (
    <div className="agent-row">
      <span className="agent-icon">
        <Sparkles size={15} />
      </span>
      <div>
        <b>{name}</b>
        <small>
          {role} · {tools}
        </small>
      </div>
      <span className="tag tag-green">Configured</span>
    </div>
  );
}

function Assistant() {
  const location = useLocation();
  const [boot, setBoot] = useState<"loading" | "ready" | "failed">("loading");
  const runSample = (prompt: string) => {
    const engine = window.__nsweb?.engine;
    if (!engine) return;
    void engine
      .run(prompt)
      .catch(() =>
        toast.error(
          "The agent request did not complete. Review the trace and try again.",
        ),
      );
  };
  useEffect(() => {
    let active = true;
    const siteScript = new URL("/site.js", window.location.origin).href;
    import(/* @vite-ignore */ siteScript)
      .then(async () => {
        if (!active) return;
        setBoot(window.__nsweb ? "ready" : "failed");
        const state = location.state as { prompt?: string } | null;
        if (state?.prompt && window.__nsweb?.engine) {
          window.history.replaceState({}, "");
          try {
            await window.__nsweb.engine.run(state.prompt);
          } catch {
            toast.error(
              "The agent request did not complete. Review the trace and try again.",
            );
          }
        }
      })
      .catch(() => {
        if (active) setBoot("failed");
      });
    return () => {
      active = false;
    };
  }, []);
  return (
    <div>
      <PageHeading
        eyebrow="BROWSER-NATIVE AGENT"
        title="Your research co-pilot"
        description="The ScholarMesh network runs in this browser using your selected model. Tools are grounded in explicit demo data and deterministic local engines."
      />
      <div className="assistant-warning">
        <ShieldAlert size={17} />
        <span>
          Messages and page data used by the assistant are sent to the AI
          provider you choose. Never paste passwords or sensitive identity data.
        </span>
      </div>
      <section
        className="assistant-section"
        aria-labelledby="assistant-heading"
      >
        <h2 id="assistant-heading">Ask ScholarMesh</h2>
        <p>
          Search demo records, inspect the deterministic rules and compare known
          funding fields.
        </p>
        <p id="assistant-status" role="status">
          {boot === "loading"
            ? "Connecting to the official browser runtime…"
            : boot === "failed"
              ? "Runtime did not start. Explore and profile tools remain available."
              : "Browser runtime connected. Add a provider key in AI model settings to start."}
        </p>
        <div id="agent-app">
          <div data-ns-slot="header" />
          <div className="assistant-panels">
            <div data-ns-slot="chat" />
            <div data-ns-slot="agents" />
          </div>
          <div data-ns-slot="settings" />
        </div>
      </section>
      <div className="assistant-samples">
        <span>Try a grounded request:</span>
        <button
          disabled={boot !== "ready"}
          onClick={() =>
            runSample(
              "Search the demo dataset for AI master's opportunities in Finland.",
            )
          }
        >
          Find AI examples in Finland
        </button>
        <button
          disabled={boot !== "ready"}
          onClick={() =>
            runSample(
              `Check eligibility for ${DEMO_OPPORTUNITIES[0]!.id} using unknown profile values.`,
            )
          }
        >
          Explain an unknown criterion
        </button>
      </div>
    </div>
  );
}

function Settings() {
  const navigate = useNavigate();
  const { profile, setProfile } = useSavedProfile();
  const clearProfile = async () => {
    await localDb.profiles.delete("current");
    setProfile(emptyProfile);
    toast.success("Local profile deleted.");
  };
  return (
    <div>
      <PageHeading
        eyebrow="PRIVACY & PREFERENCES"
        title="Your settings, in your hands"
        description="ScholarMesh is local-first. The official runtime provides the BYOK provider/model controls and credential deletion."
      />
      <div className="settings-grid">
        <div className="settings-card">
          <div className="settings-icon">
            <LockKeyhole size={18} />
          </div>
          <h2>AI provider & model</h2>
          <p>
            Bring your own provider key. The key stays in the browser storage
            mechanism used by the official Agentify runtime and is sent only to
            your chosen inference router.
          </p>
          <button
            className="button button-primary"
            onClick={() => navigate("/assistant")}
          >
            <SettingsIcon size={15} />
            Open AI model settings
          </button>
        </div>
        <div className="settings-card">
          <div className="settings-icon">
            <UserRound size={18} />
          </div>
          <h2>Local student profile</h2>
          <p>
            {profile.target_degree_level || profile.target_fields.length
              ? "A profile is saved locally in IndexedDB."
              : "No saved profile detected."}{" "}
            No student profile is automatically shared with external peers.
          </p>
          <div className="settings-actions">
            <Link className="button button-secondary" to="/profile">
              View profile
            </Link>
            <button
              className="button button-danger"
              onClick={() => void clearProfile()}
            >
              <Trash2 size={14} />
              Delete profile
            </button>
          </div>
        </div>
        <div className="settings-card">
          <div className="settings-icon">
            <NetworkIcon size={18} />
          </div>
          <h2>External peers</h2>
          <p>
            Peer networks are requested by exact origin and require explicit
            consent. Denied requests do not contact the peer.
          </p>
          <Link className="button button-secondary" to="/network">
            Review peer policy
          </Link>
        </div>
        <div className="settings-card">
          <div className="settings-icon">
            <ShieldCheck size={18} />
          </div>
          <h2>Privacy & data</h2>
          <p>
            Clear browser storage from your browser controls to remove the
            runtime's saved provider setup. ScholarMesh does not send profile
            data to the API.
          </p>
          <a
            className="text-link"
            href="/PRIVACY.md"
            target="_blank"
            rel="noreferrer"
          >
            Read privacy notes <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}

const Pages = {
  Home,
  Explore,
  Profile,
  Opportunity,
  Eligibility,
  Compare,
  Planner,
  Network,
  Assistant,
  Settings,
};
export default Pages;
