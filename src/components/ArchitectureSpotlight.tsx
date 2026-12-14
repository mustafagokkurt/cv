import { ArrowRight, Cpu, Layers, Network, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { ARCHITECTURE_NODES, UI_COPY } from '../data/cvData';
import { Language } from '../types/cv';

interface ArchitectureSpotlightProps {
  lang: Language;
  onSelectTechFilter: (tag: string) => void;
}

const NODE_ICONS: Record<string, typeof Sparkles> = {
  'ai-workflow': Sparkles,
  'frontend-layer': Layers,
  'bff-business': Cpu,
  'integration-mesh': Network,
};

export function ArchitectureSpotlight({ lang, onSelectTechFilter }: ArchitectureSpotlightProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('bff-business');
  const activeNode =
    ARCHITECTURE_NODES.find((node) => node.id === selectedNodeId) ?? ARCHITECTURE_NODES[0];

  const topNodes = ARCHITECTURE_NODES.filter((n) => n.column !== 'bottom');
  const bottomNode = ARCHITECTURE_NODES.find((n) => n.column === 'bottom');

  return (
    <section id="architecture" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow mono-label">
              {lang === 'tr' ? 'ETKİLEŞİMLİ SİSTEM MİMARİSİ' : 'INTERACTIVE SYSTEM ARCHITECTURE'}
            </span>
            <h2 className="section-title">{UI_COPY.sections.architectureTitle[lang]}</h2>
            <p className="section-subtitle">{UI_COPY.sections.architectureSubtitle[lang]}</p>
          </div>
        </div>

        <div className="arch-workbench">
          <div className="arch-diagram" role="region" aria-label="Architecture diagram">
            <div className="arch-flow-row">
              {topNodes.map((node, index) => {
                const Icon = NODE_ICONS[node.id] ?? Cpu;
                const isSelected = node.id === activeNode.id;
                return (
                  <div key={node.id} className="arch-node-wrapper">
                    <button
                      type="button"
                      className={`arch-node ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      <div className="arch-node-top">
                        <span className="arch-node-icon">
                          <Icon size={16} />
                        </span>
                        <span className="arch-node-layer">{node.layer[lang]}</span>
                      </div>
                      <div className="arch-node-title">{node.title}</div>
                      <div className="arch-node-sub">{node.subtitle[lang]}</div>
                    </button>
                    {index < topNodes.length - 1 && (
                      <div className="arch-connector" aria-hidden="true">
                        <ArrowRight size={18} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {bottomNode && (
              <div className="arch-bottom-row">
                <div className="arch-vertical-link" aria-hidden="true">
                  <span className="arch-pulse-line" />
                  <span className="mono-label arch-link-label">gRPC / Host Adapter Sync</span>
                </div>
                <button
                  type="button"
                  className={`arch-node is-wide ${activeNode.id === bottomNode.id ? 'is-selected' : ''}`}
                  onClick={() => setSelectedNodeId(bottomNode.id)}
                >
                  <div className="arch-node-top">
                    <span className="arch-node-icon">
                      <Network size={16} />
                    </span>
                    <span className="arch-node-layer">{bottomNode.layer[lang]}</span>
                  </div>
                  <div className="arch-node-title">{bottomNode.title}</div>
                  <div className="arch-node-sub">{bottomNode.subtitle[lang]}</div>
                </button>
              </div>
            )}
          </div>

          <div className="arch-inspector">
            <div className="inspector-badge mono-label">{activeNode.layer[lang]}</div>
            <h3 className="inspector-title">{activeNode.title}</h3>
            <p className="inspector-desc">{activeNode.description[lang]}</p>

            <div className="inspector-metric-box">
              <span className="mono-label inspector-metric-key">
                {lang === 'tr' ? 'TESLİMAT & KALİTE:' : 'DELIVERY & QUALITY:'}
              </span>
              <span>{activeNode.metrics[lang]}</span>
            </div>

            <div className="inspector-tags">
              {activeNode.techStack.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  className="skill-pill is-clickable"
                  onClick={() => onSelectTechFilter(tech)}
                  title={
                    lang === 'tr'
                      ? `"${tech}" ile ilgili projeleri filtrele`
                      : `Filter projects using "${tech}"`
                  }
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
