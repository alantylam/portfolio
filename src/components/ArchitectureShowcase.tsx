import { useMemo, useState } from 'react';
import { ARCHITECTURES, type ArchitectureNode } from '../data/portfolio';
import { handleCardPointerMove, useInView } from '../hooks/useInView';
import './ArchitectureShowcase.css';

function buildEdgePath(from: ArchitectureNode, to: ArchitectureNode): string {
  const startX = from.x + from.width;
  const startY = from.y + from.height / 2;
  const endX = to.x;
  const endY = to.y + to.height / 2;

  // Vertical connection (e.g. Idempotent Consumer -> DLQ)
  if (Math.abs(from.x - to.x) < 10) {
    const midX = from.x + from.width / 2;
    const vStartY = from.y + from.height;
    const vEndY = to.y;
    return `M ${midX} ${vStartY} L ${midX} ${vEndY}`;
  }

  const dx = Math.max(36, (endX - startX) * 0.5);
  return `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;
}

export function ArchitectureShowcase() {
  const { ref, isVisible } = useInView<HTMLElement>(0.08);
  const [activeSystemId, setActiveSystemId] = useState(ARCHITECTURES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState(ARCHITECTURES[0].nodes[2].id);

  const system = useMemo(
    () => ARCHITECTURES.find((s) => s.id === activeSystemId) ?? ARCHITECTURES[0],
    [activeSystemId],
  );

  const selectedNode = useMemo(
    () => system.nodes.find((n) => n.id === selectedNodeId) ?? system.nodes[0],
    [system, selectedNodeId],
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchitectureNode>();
    for (const node of system.nodes) {
      map.set(node.id, node);
    }
    return map;
  }, [system]);

  const handleTabChange = (systemId: string) => {
    setActiveSystemId(systemId);
    const nextSys = ARCHITECTURES.find((s) => s.id === systemId);
    if (nextSys) {
      const defaultIdx = Math.min(2, nextSys.nodes.length - 1);
      setSelectedNodeId(nextSys.nodes[defaultIdx].id);
    }
  };

  return (
    <section id="architecture" className="section" ref={ref}>
      <div className="container">
        <div className={`arch-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="section-eyebrow">System Architecture</span>
            <h2 className="section-title">How data flows through my systems.</h2>
            <p className="section-subtitle">
              Select an architecture below and click any node to inspect the reliability patterns,
              tradeoffs, and observability behind it.
            </p>
          </div>

          <div
            className="segmented-control"
            role="tablist"
            aria-label="System architecture selector"
          >
            {ARCHITECTURES.map((item) => {
              const isActive = item.id === activeSystemId;
              return (
                <button
                  key={item.id}
                  id={`arch-tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  className={`segmented-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleTabChange(item.id)}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`surface-card arch-canvas-card reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}
          onMouseMove={handleCardPointerMove}
        >
          <div className="arch-canvas-bar">
            <div className="arch-canvas-title">{system.title}</div>
            <p className="arch-canvas-desc">{system.summary}</p>
          </div>

          <div className="arch-svg-wrap">
            <svg
              className="arch-svg"
              viewBox="0 0 1020 300"
              role="img"
              aria-label={`${system.title} interactive flow diagram`}
            >
              <defs>
                <marker
                  id="arch-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" className="arch-arrow-head" />
                </marker>
              </defs>

              {/* Edges + animated packets */}
              {system.edges.map((edge, idx) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;
                const d = buildEdgePath(from, to);
                const isConnected =
                  selectedNode.id === edge.from || selectedNode.id === edge.to;

                return (
                  <g key={`${system.id}-${edge.from}-${edge.to}`}>
                    <path
                      d={d}
                      className={`arch-edge ${isConnected ? 'is-highlighted' : ''}`}
                      markerEnd="url(#arch-arrow)"
                    />
                    <circle r="3.5" className="arch-packet">
                      <animateMotion
                        dur={`${2.8 + (idx % 3) * 0.45}s`}
                        repeatCount="indefinite"
                        begin={`${idx * 0.35}s`}
                        path={d}
                      />
                    </circle>
                  </g>
                );
              })}

              {/* Interactive nodes */}
              {system.nodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <g
                    key={node.id}
                    id={`arch-node-${node.id}`}
                    className={`arch-node ${isSelected ? 'is-selected' : ''}`}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}: ${node.sublabel}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                  >
                    <rect
                      width={node.width}
                      height={node.height}
                      rx="16"
                      className="arch-node-rect"
                    />
                    <text
                      x={node.width / 2}
                      y={node.height / 2 - 5}
                      textAnchor="middle"
                      className="arch-node-label"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.width / 2}
                      y={node.height / 2 + 15}
                      textAnchor="middle"
                      className="arch-node-sublabel"
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="arch-inspector" aria-live="polite">
            <div className="arch-inspector-main">
              <div className="arch-inspector-role">{selectedNode.role}</div>
              <h3 className="arch-inspector-title">
                {selectedNode.label} <span className="arch-inspector-sub">— {selectedNode.sublabel}</span>
              </h3>
              <p className="arch-inspector-detail">{selectedNode.detail}</p>
            </div>
            <div className="arch-inspector-metric">
              <span className="arch-inspector-metric-label">Guarantee</span>
              <span className="arch-inspector-metric-value">{selectedNode.metrics}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
