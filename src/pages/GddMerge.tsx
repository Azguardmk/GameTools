import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { group, insert, newId, remove, update, useAccount, useTable, useVoters, type Account } from '../lib/db';
import { useMembers } from '../lib/hooks';
import type { GddComment, GddProposal, GddTopic, GddVote, Member } from '../lib/types';
import { GDD_SOURCES, GDD_TOPICS } from '../lib/gddTopics';
import { Icon, MemberBadge } from '../components/ui';

/*
 * GDD merge: the three GDD versions compared topic by topic.
 * Every account that can sign in has one vote per topic and can change it at any time.
 * A topic is agreed when more than half of all accounts pick the same option.
 * The Final GDD view is built from the agreed topics only.
 */

type Opt = { key: string; label: string; text: string; proposal?: GddProposal };
type Filter = 'all' | 'mine' | 'open' | 'agreed' | 'conflict';

const KIND: Record<GddTopic['kind'], { label: string; color: string; hint: string }> = {
  conflict: { label: 'Conflict', color: '#e0805d', hint: 'The versions disagree' },
  agree: { label: 'Agree', color: '#8fbf74', hint: 'The versions say the same or fit together' },
  single: { label: 'One version', color: '#e6bd7d', hint: 'Only one version covers this' },
  gap: { label: 'Gap', color: '#9aa3e0', hint: 'Not properly covered yet' },
};

const SOURCE_COLOR: Record<string, string> = { v1: '#6fb3d6', v2: '#c294d6', v3: '#e6bd7d' };

export default function GddMergePage() {
  const { rows: topicRows, loaded } = useTable<GddTopic>('gdd_topics');
  const { rows: votes } = useTable<GddVote>('gdd_votes');
  const { rows: comments } = useTable<GddComment>('gdd_comments');
  const { rows: proposals } = useTable<GddProposal>('gdd_proposals');
  const { voters, loaded: votersLoaded } = useVoters();
  const me = useAccount();
  const members = useMembers();
  const { topicId } = useParams();
  const nav = useNavigate();
  const [view, setView] = useState<'board' | 'final'>('board');
  const [filter, setFilter] = useState<Filter>('all');

  const topics = useMemo(() => [...topicRows].sort((a, b) => a.sort - b.sort), [topicRows]);
  const voterIds = useMemo(() => new Set(voters.map((v) => v.id)), [voters]);
  const need = Math.floor(voters.length / 2) + 1;

  const person = (id: string, email: string) => personFor(id, email, members.list);

  // Everything the board needs per topic, worked out once.
  const info = useMemo(() => {
    const m = new Map<string, TopicInfo>();
    for (const t of topics) {
      const opts: Opt[] = [...(t.options ?? []), ...proposals.filter((p) => p.topic_id === t.id).map((p) => ({ key: 'p:' + p.id, label: p.label || 'Proposal', text: p.text, proposal: p }))];
      const tv = votes.filter((v) => v.topic_id === t.id && (voterIds.size === 0 || voterIds.has(v.voter)));
      const counts = new Map<string, GddVote[]>();
      for (const v of tv) counts.set(v.option, [...(counts.get(v.option) ?? []), v]);
      let winner: Opt | null = null;
      if (voters.length) for (const o of opts) if ((counts.get(o.key)?.length ?? 0) >= need) winner = o;
      const mine = me ? tv.find((v) => v.voter === me.id) ?? null : null;
      m.set(t.id, { opts, counts, total: tv.length, winner, mine, comments: comments.filter((c) => c.topic_id === t.id).length });
    }
    return m;
  }, [topics, votes, proposals, comments, voterIds, voters.length, need, me]);

  const agreedCount = topics.filter((t) => info.get(t.id)?.winner).length;
  const myCount = topics.filter((t) => info.get(t.id)?.mine).length;

  const shown = topics.filter((t) => {
    const i = info.get(t.id)!;
    if (filter === 'mine') return !i.mine;
    if (filter === 'open') return !i.winner;
    if (filter === 'agreed') return !!i.winner;
    if (filter === 'conflict') return t.kind === 'conflict';
    return true;
  });

  const selected = topics.find((t) => t.id === topicId) ?? null;
  useEffect(() => {
    if (view === 'board' && !selected && shown.length) nav('/gdd/' + shown[0].id, { replace: true });
  }, [view, selected, shown, nav]);

  if (loaded && topics.length === 0) return <LoadTopics />;

  const idx = selected ? shown.findIndex((t) => t.id === selected.id) : -1;
  const go = (d: number) => {
    const next = shown[idx + d];
    if (next) nav('/gdd/' + next.id);
  };

  return (
    <div className="gdd">
      <div className="gdd-top panel">
        <div className="gdd-progress">
          <strong style={{ fontSize: 18 }}>GDD merge</strong>
          <span className="muted">
            {agreedCount} of {topics.length} topics agreed · you voted on {myCount}
          </span>
          <div className="gdd-bar" aria-hidden>
            <span style={{ width: `${topics.length ? (agreedCount / topics.length) * 100 : 0}%` }} />
          </div>
        </div>
        <div className="gdd-voters" title="Everyone who can sign in to the tool votes. A topic is agreed when more than half of them pick the same option.">
          <span className="field-label">Voters · agreed at {votersLoaded ? need : '…'} of {voters.length}</span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {voters.map((v) => {
              const p = person(v.id, v.email);
              const n = votes.filter((x) => x.voter === v.id).length;
              return (
                <span key={v.id} className="gdd-voter" title={`${p.name}: voted on ${n} of ${topics.length}`}>
                  <PersonBadge p={p} size={24} />
                  <span>{p.name}</span>
                  <span className="muted">{n}</span>
                </span>
              );
            })}
          </div>
        </div>
        <div className="gdd-views" role="tablist">
          <button type="button" role="tab" aria-selected={view === 'board'} className="chip" aria-pressed={view === 'board'} onClick={() => setView('board')}>
            Compare &amp; vote
          </button>
          <button type="button" role="tab" aria-selected={view === 'final'} className="chip" aria-pressed={view === 'final'} onClick={() => setView('final')}>
            Final GDD
          </button>
        </div>
      </div>

      {view === 'final' ? (
        <FinalGdd topics={topics} info={info} />
      ) : (
        <div className="gdd-body">
          <aside className="gdd-list panel">
            <div className="gdd-filters">
              {(
                [
                  ['all', 'All'],
                  ['mine', 'Needs my vote'],
                  ['open', 'Open'],
                  ['agreed', 'Agreed'],
                  ['conflict', 'Conflicts'],
                ] as [Filter, string][]
              ).map(([k, l]) => (
                <button key={k} type="button" className="chip small" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                  {l}
                </button>
              ))}
            </div>
            <BulkAccept topics={topics} info={info} me={me} />
            <div className="gdd-topics">
              {chapters(shown).map(([ch, list]) => (
                <div key={ch}>
                  <div className="gdd-chapter">{ch}</div>
                  {list.map((t) => {
                    const i = info.get(t.id)!;
                    return (
                      <button key={t.id} type="button" className={'gdd-topic' + (t.id === selected?.id ? ' sel' : '')} onClick={() => nav('/gdd/' + t.id)}>
                        <span className="gdd-dot" style={{ background: i.winner ? '#8fbf74' : KIND[t.kind].color, opacity: i.winner ? 1 : 0.55 }} title={i.winner ? 'Agreed' : KIND[t.kind].hint} />
                        <span className="grow">{t.title}</span>
                        {i.comments > 0 && <span className="muted small-n">💬{i.comments}</span>}
                        <span className={'gdd-mine' + (i.mine ? ' on' : '')} title={i.mine ? 'You voted' : 'You have not voted yet'}>
                          {i.mine ? '✓' : '•'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
              {shown.length === 0 && <div className="empty">Nothing here. {filter === 'mine' ? 'You have voted on every topic.' : ''}</div>}
            </div>
          </aside>

          <main className="gdd-main">
            {selected ? (
              <TopicView
                key={selected.id}
                t={selected}
                i={info.get(selected.id)!}
                me={me}
                need={need}
                voterCount={voters.length}
                person={person}
                comments={comments.filter((c) => c.topic_id === selected.id)}
                onPrev={idx > 0 ? () => go(-1) : undefined}
                onNext={idx >= 0 && idx < shown.length - 1 ? () => go(1) : undefined}
                pos={`${idx + 1} / ${shown.length}`}
              />
            ) : (
              <div className="panel empty">Pick a topic on the left.</div>
            )}
          </main>
        </div>
      )}
    </div>
  );
}

interface TopicInfo {
  opts: Opt[];
  counts: Map<string, GddVote[]>;
  total: number;
  winner: Opt | null;
  mine: GddVote | null;
  comments: number;
}

type Person = { name: string; initials: string; color: string; member?: Member };

function personFor(id: string, email: string, members: Member[]): Person {
  const m = members.find((x) => x.email && email && x.email.toLowerCase() === email.toLowerCase());
  if (m) return { name: m.name, initials: m.initials, color: m.color, member: m };
  const local = (email || id).split('@')[0];
  const name = local.charAt(0).toUpperCase() + local.slice(1);
  return { name, initials: local.slice(0, 2).toUpperCase(), color: '#7a7469' };
}

function PersonBadge({ p, size = 22 }: { p: Person; size?: number }) {
  if (p.member) return <MemberBadge m={p.member} size={size} />;
  return (
    <span className="badge" style={{ width: size, height: size, background: p.color, color: '#f4efe4', fontSize: size * 0.4 }} title={p.name}>
      {p.initials}
    </span>
  );
}

function chapters(list: GddTopic[]): [string, GddTopic[]][] {
  const out: [string, GddTopic[]][] = [];
  for (const t of list) {
    const last = out[out.length - 1];
    if (last && last[0] === t.chapter) last[1].push(t);
    else out.push([t.chapter, [t]]);
  }
  return out;
}

async function castVote(t: GddTopic, i: TopicInfo, me: Account, option: string) {
  if (i.mine?.option === option) return remove('gdd_votes', i.mine.id); // click again to take the vote back
  if (i.mine) return update('gdd_votes', i.mine.id, { option });
  return insert('gdd_votes', { id: newId(), topic_id: t.id, voter: me.id, voter_email: me.email, option });
}

function TopicView(props: {
  t: GddTopic;
  i: TopicInfo;
  me: Account | null;
  need: number;
  voterCount: number;
  person: (id: string, email: string) => Person;
  comments: GddComment[];
  onPrev?: () => void;
  onNext?: () => void;
  pos: string;
}) {
  const { t, i, me, need, person } = props;
  const [proposing, setProposing] = useState(false);
  const merge = t.options.find((o) => o.key === 'merge');

  return (
    <div className="gdd-topic-view">
      <div className="panel gdd-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="muted">{t.chapter}</span>
          <span className="tag" style={{ background: KIND[t.kind].color + '26', color: KIND[t.kind].color }} title={KIND[t.kind].hint}>
            {KIND[t.kind].label}
          </span>
          <div className="spacer" />
          <span className="muted" style={{ fontSize: 12 }}>{props.pos}</span>
          <button type="button" className="icon-btn" onClick={props.onPrev} disabled={!props.onPrev} aria-label="Previous topic" title="Previous topic">
            <Icon name="up" />
          </button>
          <button type="button" className="icon-btn" onClick={props.onNext} disabled={!props.onNext} aria-label="Next topic" title="Next topic">
            <Icon name="down" />
          </button>
        </div>
        <h2 style={{ margin: '4px 0 6px', fontSize: 22 }}>{t.title}</h2>
        <p style={{ margin: 0, lineHeight: 1.55, color: 'var(--text-2)' }}>{t.summary}</p>
        <div className={'gdd-status' + (i.winner ? ' ok' : '')}>
          {i.winner ? (
            <>
              <strong>Agreed:</strong> {i.winner.label} ({i.counts.get(i.winner.key)?.length} of {props.voterCount} votes)
            </>
          ) : (
            <>
              <strong>Open</strong> · {i.total} of {props.voterCount} voted · an option needs {need} votes to be agreed
            </>
          )}
        </div>
      </div>

      <section>
        <div className="section-label" style={{ margin: '4px 2px 8px' }}>WHAT EACH VERSION SAYS</div>
        <div className="gdd-sources">
          {GDD_SOURCES.map((s) => {
            const ex = t.excerpts?.[s.key];
            return (
              <div key={s.key} className={'gdd-source' + (ex ? '' : ' none')} style={{ borderTopColor: SOURCE_COLOR[s.key] }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="gdd-source-name" style={{ color: SOURCE_COLOR[s.key] }} title={s.note}>
                    {s.name}
                  </a>
                  {ex?.ref && <span className="muted" style={{ fontSize: 12 }}>§ {ex.ref}</span>}
                </div>
                <p>{ex ? ex.text : 'Not covered in this version.'}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="section-label" style={{ margin: '4px 2px 8px' }}>VOTE · click your choice, click again to take it back</div>
        <div className="gdd-options">
          {i.opts.map((o) => {
            const vs = i.counts.get(o.key) ?? [];
            const mine = i.mine?.option === o.key;
            const win = i.winner?.key === o.key;
            const src = /^v[123]$/.test(o.key) ? o.key : null;
            return (
              <div key={o.key} className={'gdd-option' + (mine ? ' mine' : '') + (win ? ' win' : '')}>
                <div className="gdd-option-head">
                  {src && <span className="tag" style={{ background: SOURCE_COLOR[src] + '26', color: SOURCE_COLOR[src] }}>{src}</span>}
                  {o.key === 'merge' && <span className="tag" style={{ background: '#d9a75e26', color: 'var(--accent)' }}>merge</span>}
                  {o.proposal && <span className="tag" style={{ background: '#9aa3e026', color: '#9aa3e0' }}>by {person(o.proposal.author, o.proposal.author_email).name}</span>}
                  <strong className="grow">{o.label}</strong>
                  {o.proposal && me && o.proposal.author === me.id && vs.length === 0 && (
                    <button type="button" className="icon-btn danger" aria-label="Delete your proposal" title="Delete your proposal" onClick={() => remove('gdd_proposals', o.proposal!.id)}>
                      <Icon name="trash" />
                    </button>
                  )}
                </div>
                {o.text ? <div className="gdd-option-text">{o.text}</div> : <div className="muted" style={{ fontSize: 13 }}>Drop this topic from the final GDD.</div>}
                <div className="gdd-option-foot">
                  <div className="gdd-votebar" aria-hidden>
                    <span style={{ width: `${props.voterCount ? (vs.length / props.voterCount) * 100 : 0}%` }} />
                    <i style={{ left: `${props.voterCount ? (need / props.voterCount) * 100 : 0}%` }} />
                  </div>
                  <div style={{ display: 'flex', gap: 2 }}>
                    {vs.map((v) => {
                      const p = person(v.voter, v.voter_email);
                      return <PersonBadge key={v.id} p={p} size={22} />;
                    })}
                  </div>
                  <span className="muted" style={{ fontSize: 12, minWidth: 40, textAlign: 'right' }}>
                    {vs.length}/{need}
                  </span>
                  <button type="button" className={'btn small' + (mine ? ' primary' : '')} disabled={!me} onClick={() => me && castVote(t, i, me, o.key)}>
                    {mine ? '✓ Your vote' : 'Vote'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {proposing && me ? (
          <ProposalForm t={t} me={me} start={merge?.text ?? ''} onDone={() => setProposing(false)} />
        ) : (
          <button type="button" className="btn small ghost" style={{ marginTop: 8 }} onClick={() => setProposing(true)} disabled={!me}>
            <Icon name="plus" size={14} /> Propose your own wording
          </button>
        )}
      </section>

      <Comments t={t} me={me} comments={props.comments} person={person} />
    </div>
  );
}

function ProposalForm({ t, me, start, onDone }: { t: GddTopic; me: Account; start: string; onDone: () => void }) {
  const [label, setLabel] = useState('');
  const [text, setText] = useState(start);
  return (
    <form
      className="card-box"
      style={{ marginTop: 10 }}
      onSubmit={async (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        await insert('gdd_proposals', { id: newId(), topic_id: t.id, author: me.id, author_email: me.email, label: label.trim() || 'My version', text: text.trim(), created_at: new Date().toISOString() });
        onDone();
      }}
    >
      <span className="field-label">Your proposal (it becomes a new option everyone can vote on)</span>
      <input className="input" placeholder="Short name, e.g. 'Merge, but no energy cost'" value={label} onChange={(e) => setLabel(e.target.value)} />
      <textarea className="input" rows={8} value={text} onChange={(e) => setText(e.target.value)} style={{ padding: 10, lineHeight: 1.5 }} />
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" className="btn small primary">Add proposal</button>
        <button type="button" className="btn small" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}

function Comments({ t, me, comments, person }: { t: GddTopic; me: Account | null; comments: GddComment[]; person: (id: string, email: string) => Person }) {
  const [body, setBody] = useState('');
  const list = [...comments].sort((a, b) => a.created_at.localeCompare(b.created_at));
  return (
    <section className="panel gdd-comments">
      <div className="section-label">COMMENTS ({list.length})</div>
      {list.map((c) => {
        const p = person(c.author, c.author_email);
        return (
          <div key={c.id} className="gdd-comment">
            <PersonBadge p={p} size={26} />
            <div className="grow">
              <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
                <strong>{p.name}</strong>
                <span className="muted" style={{ fontSize: 12 }}>{new Date(c.created_at).toLocaleString()}</span>
              </div>
              <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>{c.body}</div>
            </div>
            {me && c.author === me.id && (
              <button type="button" className="icon-btn danger" aria-label="Delete comment" title="Delete your comment" onClick={() => remove('gdd_comments', c.id)}>
                <Icon name="trash" />
              </button>
            )}
          </div>
        );
      })}
      <form
        style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}
        onSubmit={async (e) => {
          e.preventDefault();
          if (!me || !body.trim()) return;
          await insert('gdd_comments', { id: newId(), topic_id: t.id, author: me.id, author_email: me.email, body: body.trim(), created_at: new Date().toISOString() });
          setBody('');
        }}
      >
        <textarea
          className="input"
          rows={2}
          placeholder="Add a comment… (Ctrl+Enter to send)"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) (e.currentTarget.form as HTMLFormElement).requestSubmit();
          }}
          style={{ padding: 10 }}
        />
        <button type="submit" className="btn primary" disabled={!me || !body.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}

/** One click to vote "accept" on every topic where all versions agree and you haven't voted yet. */
function BulkAccept({ topics, info, me }: { topics: GddTopic[]; info: Map<string, TopicInfo>; me: Account | null }) {
  const todo = topics.filter((t) => t.kind === 'agree' && !info.get(t.id)?.mine && t.options[0]);
  if (!me || todo.length === 0) return null;
  return (
    <button
      type="button"
      className="btn small"
      style={{ margin: '0 10px 8px' }}
      title="Votes for the first option on every topic marked Agree that you haven't voted on"
      onClick={() =>
        group(async () => {
          for (const t of todo) await castVote(t, info.get(t.id)!, me, t.options[0].key);
        })
      }
    >
      ✓ Accept the {todo.length} topics where the versions agree
    </button>
  );
}

function FinalGdd({ topics, info }: { topics: GddTopic[]; info: Map<string, TopicInfo> }) {
  const nav = useNavigate();
  const md = useMemo(() => buildMarkdown(topics, info), [topics, info]);
  const open = topics.filter((t) => !info.get(t.id)?.winner);
  const download = () => {
    const blob = new Blob([md], { type: 'text/markdown' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Earthlings_GDD.md';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <div className="gdd-final">
      <div className="panel" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="grow" style={{ flex: 1, minWidth: 240 }}>
          The final GDD is built from the agreed topics only. {open.length > 0 ? `${open.length} topics are still open and are listed at the end.` : 'Every topic is agreed.'}
        </span>
        <button type="button" className="btn" onClick={() => navigator.clipboard.writeText(md)}>
          Copy Markdown
        </button>
        <button type="button" className="btn primary" onClick={download}>
          <Icon name="download" size={14} /> Download .md
        </button>
      </div>
      <article className="panel gdd-doc">
        <h1>Earthlings — Game Design Document</h1>
        <p className="muted">Merged from GDD_01, the New Edition and the Intro Questline v5 by team vote.</p>
        {chapters(topics).map(([ch, list]) => {
          const done = list.filter((t) => {
            const w = info.get(t.id)?.winner;
            return w && w.text;
          });
          if (!done.length) return null;
          return (
            <section key={ch}>
              <h2>{ch}</h2>
              {done.map((t) => (
                <div key={t.id}>
                  <h3>{t.title}</h3>
                  <div className="gdd-option-text">{info.get(t.id)!.winner!.text}</div>
                </div>
              ))}
            </section>
          );
        })}
        {open.length > 0 && (
          <section>
            <h2>Still open</h2>
            <ul>
              {open.map((t) => (
                <li key={t.id}>
                  <button type="button" className="btn ghost small" onClick={() => nav('/gdd/' + t.id)} style={{ padding: 0 }}>
                    {t.chapter} · {t.title}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}

function buildMarkdown(topics: GddTopic[], info: Map<string, TopicInfo>): string {
  const out: string[] = ['# Earthlings — Game Design Document', '', `_Merged by team vote, ${new Date().toISOString().slice(0, 10)}._`, ''];
  for (const [ch, list] of chapters(topics)) {
    const done = list.filter((t) => info.get(t.id)?.winner?.text);
    if (!done.length) continue;
    out.push(`## ${ch}`, '');
    for (const t of done) out.push(`### ${t.title}`, '', info.get(t.id)!.winner!.text, '');
  }
  const open = topics.filter((t) => !info.get(t.id)?.winner);
  if (open.length) {
    out.push('## Still open', '');
    for (const t of open) out.push(`- ${t.chapter} · ${t.title}`);
  }
  return out.join('\n');
}

/** First visit: fill the board with the topics compared from the three GDD versions. */
function LoadTopics() {
  const [busy, setBusy] = useState(false);
  return (
    <div className="panel center-card" style={{ maxWidth: 560 }}>
      <strong style={{ fontSize: 20 }}>GDD merge</strong>
      <p className="muted" style={{ margin: 0, lineHeight: 1.55 }}>
        Load the {GDD_TOPICS.length} topics compared from GDD_01, the New Edition and the Intro Questline v5. Each topic shows what every version says and
        options to vote on, including a suggested merge.
      </p>
      <button
        type="button"
        className="btn primary"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          await insert(
            'gdd_topics',
            GDD_TOPICS.map((t, i) => ({ id: newId(), sort: i, notes: '', ...t })),
          );
          setBusy(false);
        }}
      >
        {busy ? 'Loading…' : 'Load the GDD topics'}
      </button>
    </div>
  );
}
