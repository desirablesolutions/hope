import { createSignal, For, Show, createMemo } from 'solid-js';

interface LedgerItem {
    item: string;
    costUsd: number;
    priorityLevel: number;
    category?: string;
    vendor?: string;
    notes?: string;
    originalIndex?: number;
}

interface Props {
    items: LedgerItem[];
    goalUsd?: number;
    raisedUsd?: number;
    campaignId?: string;
}

const PRIORITY_META: Record<number, { label: string; color: string; dot: string; bg: string }> = {
    5: { label: 'Life-Critical', color: '#e74c3c', dot: 'bg-red-500',    bg: 'rgba(231,76,60,0.08)'  },
    4: { label: 'Urgent',        color: '#e67e22', dot: 'bg-orange-400', bg: 'rgba(230,126,34,0.07)' },
    3: { label: 'Important',     color: '#f39c12', dot: 'bg-yellow-400', bg: 'rgba(243,156,18,0.06)' },
    2: { label: 'Supportive',    color: '#2ecc71', dot: 'bg-green-400',  bg: 'rgba(46,204,113,0.06)' },
    1: { label: 'Supplemental',  color: '#7f8c8d', dot: 'bg-gray-400',   bg: 'rgba(127,140,141,0.05)'},
};

function fmt(n: number) {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export default function LedgerTable(props: Props) {
    const [fundedItems, setFundedItems] = createSignal<Record<number, boolean>>({});
    const [expandedIdx, setExpandedIdx] = createSignal<number | null>(null);

    const sorted = createMemo(() =>
        props.items.map((it, idx) => ({ ...it, originalIndex: idx })).sort((a, b) => b.priorityLevel - a.priorityLevel)
    );

    const totalCost   = createMemo(() => sorted().reduce((s, i) => s + i.costUsd, 0));
    const raisedUsd   = createMemo(() => props.raisedUsd ?? 0);
    const pct         = createMemo(() => Math.min(100, Math.round((raisedUsd() / totalCost()) * 100)));
    const critCount   = createMemo(() => sorted().filter(i => i.priorityLevel >= 4).length);
    const itemCount   = createMemo(() => sorted().length);
    const remaining   = createMemo(() => Math.max(0, totalCost() - raisedUsd()));

    // Group by priority level
    const grouped = createMemo(() => {
        const groups: Record<number, LedgerItem[]> = {};
        for (const item of sorted()) {
            if (!groups[item.priorityLevel]) groups[item.priorityLevel] = [];
            groups[item.priorityLevel].push(item);
        }
        // Return sorted descending by priority
        return Object.keys(groups)
            .map(Number)
            .sort((a, b) => b - a)
            .map(lvl => ({ level: lvl, items: groups[lvl], meta: PRIORITY_META[lvl] ?? PRIORITY_META[1] }));
    });

    const handleFund = (idx: number) => {
        setFundedItems(prev => ({ ...prev, [idx]: true }));
    };

    // Find flat index for funded tracking
    let flatIdx = 0;
    const getIdx = (() => { let i = 0; return () => i++; })();

    return (
        <div class="ledger-root">
            {/* ── Header ─────────────────────────────────── */}
            <div class="ledger-header">
                <h2 class="ledger-title">
                    <span class="ledger-cross">✠</span>
                    Needs Ledger
                </h2>
                <span class="ledger-badge">{itemCount()} line items</span>
            </div>

            {/* ── Summary Stats ─────────────────────────── */}
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value green">{fmt(totalCost())}</div>
                    <div class="stat-label">Total Need</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value raised">{fmt(raisedUsd())}</div>
                    <div class="stat-label">Raised</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value remaining">{fmt(remaining())}</div>
                    <div class="stat-label">Remaining</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">{pct()}%</div>
                    <div class="stat-label">Funded</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value critical">{critCount()}</div>
                    <div class="stat-label">Critical Items</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">{itemCount()}</div>
                    <div class="stat-label">Total Items</div>
                </div>
            </div>

            {/* Progress bar */}
            <div class="progress-wrap">
                <div class="progress-track">
                    <div class="progress-fill" style={{ width: `${pct()}%` }} />
                </div>
                <div class="progress-labels">
                    <span class="progress-pct">{pct()}% funded</span>
                    <span class="progress-remaining">{fmt(remaining())} remaining</span>
                </div>
            </div>

            {/* ── Grouped Table ─────────────────────────── */}
            <div class="ledger-groups">
                <For each={grouped()}>
                    {({ level, items, meta }) => {
                        const groupTotal = items.reduce((s, i) => s + i.costUsd, 0);
                        return (
                            <div class="ledger-group">
                                {/* Group header */}
                                <div class="group-header" style={{ 'background-color': meta.bg, 'border-left': `3px solid ${meta.color}` }}>
                                    <div class="group-header-left">
                                        <span class="group-dot-wrap">
                                            <span class={`group-dot ${meta.dot} ${level >= 4 ? 'animate-pulse' : ''}`} />
                                        </span>
                                        <span class="group-title" style={{ color: meta.color }}>
                                            {meta.label}
                                        </span>
                                        <span class="group-count">{items.length} item{items.length !== 1 ? 's' : ''}</span>
                                    </div>
                                    <span class="group-total">{fmt(groupTotal)}</span>
                                </div>

                                {/* Table */}
                                <div class="table-wrap">
                                    <table class="ledger-table" aria-label={`${meta.label} needs`}>
                                        <thead>
                                            <tr>
                                                <th class="th-item">Item</th>
                                                <th class="th-cost">Cost (USD)</th>
                                                <th class="th-action">Fund</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <For each={items}>
                                                {(item) => {
                                                    const i = flatIdx++;
                                                    return (
                                                        <>
                                                            <tr
                                                                class={`ledger-row ${expandedIdx() === i ? 'expanded' : ''}`}
                                                                onClick={() => setExpandedIdx(expandedIdx() === i ? null : i)}
                                                                role="button"
                                                                aria-expanded={expandedIdx() === i}
                                                            >
                                                                <td class="td-item">
                                                                    <Show when={props.campaignId} fallback={<span class="item-name">{item.item}</span>}>
                                                                        <a href={`/item/${props.campaignId}-${item.originalIndex}/`} class="item-name item-link">{item.item}</a>
                                                                    </Show>
                                                                    <Show when={item.vendor}>
                                                                        <span class="item-vendor">via {item.vendor}</span>
                                                                    </Show>
                                                                </td>
                                                                <td class="td-cost">
                                                                    <span class="cost-amount">{fmt(item.costUsd)}</span>
                                                                </td>
                                                                <td class="td-action" onClick={e => e.stopPropagation()}>
                                                                    <Show when={!fundedItems()[i]}>
                                                                        <button class="fund-btn" onClick={() => handleFund(i)}>
                                                                            Give
                                                                        </button>
                                                                    </Show>
                                                                    <Show when={fundedItems()[i]}>
                                                                        <span class="funded-check">✓ Sent</span>
                                                                    </Show>
                                                                </td>
                                                            </tr>
                                                            <Show when={expandedIdx() === i && item.notes}>
                                                                <tr class="notes-row" aria-label="Item notes">
                                                                    <td colspan="3" class="td-notes">
                                                                        <span class="notes-label">Note: </span>
                                                                        {item.notes}
                                                                    </td>
                                                                </tr>
                                                            </Show>
                                                        </>
                                                    );
                                                }}
                                            </For>
                                        </tbody>
                                        <tfoot>
                                            <tr class="tfoot-row">
                                                <td class="tf-label">Group Total</td>
                                                <td class="tf-total">{fmt(groupTotal)}</td>
                                                <td />
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        );
                    }}
                </For>
            </div>

            {/* Grand total footer */}
            <div class="grand-total">
                <span class="grand-label">Total Request</span>
                <span class="grand-amount">{fmt(totalCost())}</span>
            </div>

            <p class="ledger-note">
                Rows are sorted by urgency. Click any row to view justification notes.
                "Give" funds that specific line item directly to the recipient wallet.
            </p>
        </div>
    );
}

// ── Styles (CSS-in-JS via style tag) ─────────────────────────────────────────
// Injected as a style element so SolidJS island doesn't need external CSS
(function injectStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('ledger-styles')) return;
    const s = document.createElement('style');
    s.id = 'ledger-styles';
    s.textContent = `
.ledger-root { width: 100%; }

/* Header */
.ledger-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; gap: 0.75rem; flex-wrap: wrap; }
.ledger-title { font-size: 1.35rem; font-weight: 700; font-style: italic; font-family: 'Libre Baskerville', Georgia, serif; color: var(--color-text, #e8e4d9); display: flex; align-items: center; gap: 0.5rem; }
.ledger-cross { color: #8C3F23; }
.ledger-badge { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 0.2rem 0.65rem; border-radius: 9999px; background: rgba(140,63,35,0.12); color: #D4A574; border: 1px solid rgba(140,63,35,0.2); white-space: nowrap; }

/* Stats */
.stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin-bottom: 1rem; }
@media (min-width: 640px) { .stats-grid { grid-template-columns: repeat(6, 1fr); } }
.stat-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; padding: 0.6rem 0.5rem; text-align: center; }
:root:not(.dark) .stat-card { background: rgba(0,0,0,0.03); border-color: rgba(0,0,0,0.07); }
.stat-value { font-size: 0.95rem; font-weight: 700; font-family: 'JetBrains Mono Variable', monospace; color: var(--color-text, #e8e4d9); line-height: 1.2; }
.stat-value.green { color: #2ecc71; }
.stat-value.raised { color: #3498db; }
.stat-value.remaining { color: #e67e22; }
.stat-value.critical { color: #e74c3c; }
.stat-label { font-size: 0.62rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--color-text, #e8e4d9); opacity: 0.35; margin-top: 0.15rem; font-weight: 600; }

/* Progress */
.progress-wrap { margin-bottom: 1.25rem; }
.progress-track { height: 8px; background: rgba(0,0,0,0.25); border-radius: 4px; overflow: hidden; border: 1px solid rgba(0,0,0,0.15); box-shadow: inset 0 2px 4px rgba(0,0,0,0.2); margin-bottom: 0.4rem; }
:root:not(.dark) .progress-track { background: rgba(0,0,0,0.08); }
.progress-fill { height: 100%; background: linear-gradient(90deg, #2E4032, #8C3F23); border-radius: 3px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.2); transition: width 0.6s ease; }
.progress-labels { display: flex; justify-content: space-between; font-size: 0.7rem; font-family: monospace; }
.progress-pct { color: #2ecc71; font-weight: 700; }
.progress-remaining { color: var(--color-text, #e8e4d9); opacity: 0.35; }

/* Groups */
.ledger-groups { display: flex; flex-direction: column; gap: 0.75rem; }
.ledger-group { border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,0.07); }
:root:not(.dark) .ledger-group { border-color: rgba(0,0,0,0.07); }

/* Group header */
.group-header { display: flex; align-items: center; justify-content: space-between; padding: 0.6rem 1rem; gap: 0.5rem; }
.group-header-left { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.group-dot-wrap { display: flex; align-items: center; }
.group-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.group-title { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; }
.group-count { font-size: 0.65rem; color: var(--color-text, #e8e4d9); opacity: 0.4; }
.group-total { font-size: 0.85rem; font-weight: 700; font-family: monospace; color: #2ecc71; flex-shrink: 0; }

/* Table */
.table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.ledger-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
.ledger-table th { padding: 0.45rem 0.875rem; text-align: left; font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--color-text, #e8e4d9); opacity: 0.35; background: rgba(0,0,0,0.12); border-bottom: 1px solid rgba(255,255,255,0.05); white-space: nowrap; }
:root:not(.dark) .ledger-table th { background: rgba(0,0,0,0.04); border-bottom-color: rgba(0,0,0,0.07); }
.th-cost, .th-action { text-align: right; }

/* Rows */
.ledger-row { cursor: pointer; border-bottom: 1px solid rgba(255,255,255,0.04); transition: background 0.15s; }
:root:not(.dark) .ledger-row { border-bottom-color: rgba(0,0,0,0.05); }
.ledger-row:hover { background: rgba(255,255,255,0.04); }
:root:not(.dark) .ledger-row:hover { background: rgba(0,0,0,0.03); }
.ledger-row.expanded { background: rgba(255,255,255,0.05); }

.td-item { padding: 0.75rem 0.875rem; vertical-align: middle; }
.item-name { display: block; font-weight: 600; color: var(--color-text, #e8e4d9); line-height: 1.3; }
a.item-link:hover { color: #D4A574; text-decoration: underline; }
.item-vendor { display: block; font-size: 0.7rem; color: var(--color-text, #e8e4d9); opacity: 0.35; margin-top: 0.1rem; }

.td-cost { padding: 0.75rem 0.875rem; text-align: right; vertical-align: middle; white-space: nowrap; }
.cost-amount { font-family: 'JetBrains Mono Variable', monospace; font-weight: 700; font-size: 0.9rem; color: #2ecc71; }

.td-action { padding: 0.5rem 0.875rem; text-align: right; vertical-align: middle; white-space: nowrap; }

/* Fund button */
.fund-btn { padding: 0.3rem 0.75rem; font-size: 0.72rem; font-weight: 700; border-radius: 8px; background: linear-gradient(135deg, #8C3F23, #B5512D); color: #fff; border: 1px solid rgba(212,165,116,0.3); cursor: pointer; transition: all 0.2s; box-shadow: 0 2px 8px rgba(140,63,35,0.3); white-space: nowrap; }
.fund-btn:hover { background: linear-gradient(135deg, #a0491f, #C96030); transform: translateY(-1px); box-shadow: 0 4px 14px rgba(140,63,35,0.45); }
.fund-btn:active { transform: translateY(0); }

.funded-check { font-size: 0.72rem; font-weight: 700; color: #2ecc71; letter-spacing: 0.02em; }

/* Notes row */
.notes-row td { padding: 0 0.875rem 0.75rem; }
.td-notes { font-size: 0.78rem; color: var(--color-text, #e8e4d9); opacity: 0.6; line-height: 1.5; background: rgba(0,0,0,0.1); padding: 0.6rem 0.875rem; border-radius: 0 0 8px 8px; }
.notes-label { font-weight: 700; opacity: 0.8; }

/* Footer */
.tfoot-row td { padding: 0.5rem 0.875rem; background: rgba(0,0,0,0.12); }
:root:not(.dark) .tfoot-row td { background: rgba(0,0,0,0.04); }
.tf-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--color-text, #e8e4d9); opacity: 0.4; }
.tf-total { text-align: right; font-family: monospace; font-weight: 700; color: #2ecc71; font-size: 0.9rem; }

/* Grand total */
.grand-total { display: flex; justify-content: space-between; align-items: center; padding: 0.875rem 1rem; margin-top: 0.75rem; border-radius: 12px; background: rgba(46,64,50,0.15); border: 1px solid rgba(46,64,50,0.3); }
.grand-label { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text, #e8e4d9); opacity: 0.5; }
.grand-amount { font-family: 'JetBrains Mono Variable', monospace; font-size: 1.15rem; font-weight: 700; color: #2ecc71; }

/* Note text */
.ledger-note { font-size: 0.7rem; color: var(--color-text, #e8e4d9); opacity: 0.3; text-align: center; margin-top: 0.75rem; font-style: italic; line-height: 1.5; }

/* Pulse animation for critical */
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
.animate-pulse { animation: pulse 1.5s ease-in-out infinite; }
`;
    document.head.appendChild(s);
})();
