"use client";

import { useId } from "react";

import type {
  ProjectArchitecture,
  ProjectRoleFeatureGroup,
  ProjectWorkflow,
} from "@/types";

export function RoleFeaturesList({
  groups,
}: {
  groups: ProjectRoleFeatureGroup[];
}) {
  return (
    <div className="divide-rule border-rule divide-y border-y">
      {groups.map((group) => (
        <div key={group.role} className="py-7 first:pt-0 last:pb-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-ink text-xl sm:text-2xl">
              {group.role}
            </h3>
            <span className="text-ink-faint font-mono text-xs">
              {group.access}
            </span>
          </div>

          <p className="text-ink-soft mt-2 text-sm leading-relaxed">
            {group.summary}
          </p>

          <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {group.features.map((feature) => (
              <li key={feature.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="bg-rule-strong mt-2.5 h-px w-3.5 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-ink text-sm font-medium">
                    {feature.title}
                  </p>
                  <p className="text-ink-soft mt-1 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function SystemArchitectureDiagram({
  architecture,
  labels,
  title,
}: {
  architecture: ProjectArchitecture;
  labels: {
    client: string;
    server: string;
    external: string;
    communicationNote: string;
  };
  title: string;
}) {
  const arrowId = useId();
  const clientNodes = architecture.nodes.filter((n) => n.layer === "client");
  const serverNode = architecture.nodes.find((n) => n.layer === "server");
  const externalNodes = architecture.nodes.filter(
    (n) => n.layer === "external",
  );

  // SVG layout coordinates (800 x 456)
  const clientWidth = 185;
  const clientGap = 12;
  const clientStartX = 12;
  const clientY = 34;
  const clientH = 82;

  const serverX = 12;
  const serverY = 188;
  const serverW = 776;
  const serverH = 88;

  const extW = 376;
  const extGap = 24;
  const extStartX = 12;
  const extY = 350;
  const extH = 86;

  return (
    <div className="space-y-8">
      <p className="text-ink-soft">{architecture.summary}</p>

      {/* Desktop & Tablet SVG Architecture Diagram */}
      <div className="border-rule bg-surface/40 hidden overflow-hidden border p-5 sm:block">
        <svg
          viewBox="0 0 800 456"
          role="img"
          aria-label={title}
          className="h-auto w-full select-none"
        >
          <title>{title}</title>
          <defs>
            <marker
              id={arrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1.5 L 8.5 5 L 1 8.5 z"
                fill="var(--color-ink-soft)"
              />
            </marker>
          </defs>

          {/* Layer captions */}
          <text
            x="12"
            y="18"
            fill="var(--color-ink-faint)"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            {labels.client.toUpperCase()}
          </text>
          <text
            x="12"
            y="176"
            fill="var(--color-ink-faint)"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            {labels.server.toUpperCase()}
          </text>
          <text
            x="12"
            y="338"
            fill="var(--color-ink-faint)"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            {labels.external.toUpperCase()}
          </text>

          {/* Connectors: Client -> Laravel */}
          {clientNodes.map((node, index) => {
            const cx = clientStartX + index * (clientWidth + clientGap) + clientWidth / 2;
            return (
              <line
                key={`conn-${node.id}`}
                x1={cx}
                y1={clientY + clientH + 4}
                x2={cx}
                y2={serverY - 4}
                stroke="var(--color-rule-strong)"
                strokeWidth="1.25"
                markerStart={`url(#${arrowId})`}
                markerEnd={`url(#${arrowId})`}
              />
            );
          })}

          {/* Connectors: Laravel -> External (MySQL & Midtrans) */}
          {externalNodes.map((node, index) => {
            const extCx = extStartX + index * (extW + extGap) + extW / 2;
            return (
              <line
                key={`conn-${node.id}`}
                x1={extCx}
                y1={serverY + serverH + 4}
                x2={extCx}
                y2={extY - 4}
                stroke="var(--color-rule-strong)"
                strokeWidth="1.25"
                markerStart={`url(#${arrowId})`}
                markerEnd={`url(#${arrowId})`}
              />
            );
          })}

          {/* Client Layer Boxes */}
          {clientNodes.map((node, index) => {
            const x = clientStartX + index * (clientWidth + clientGap);
            return (
              <g key={node.id}>
                <rect
                  x={x}
                  y={clientY}
                  width={clientWidth}
                  height={clientH}
                  fill="var(--color-paper)"
                  stroke="var(--color-rule-strong)"
                  strokeWidth="1"
                />
                <text
                  x={x + 12}
                  y={clientY + 26}
                  fill="var(--color-ink)"
                  fontSize="12.5"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  {node.label}
                </text>
                <text
                  x={x + 12}
                  y={clientY + 46}
                  fill="var(--color-ink-soft)"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
                <text
                  x={x + 12}
                  y={clientY + 66}
                  fill="var(--color-ink-faint)"
                  fontSize="10"
                  fontFamily="var(--font-sans)"
                >
                  {node.detail}
                </text>
              </g>
            );
          })}

          {/* Application Core Box (Inverted monochrome emphasis) */}
          {serverNode ? (
            <g>
              <rect
                x={serverX}
                y={serverY}
                width={serverW}
                height={serverH}
                fill="var(--color-ink)"
                stroke="var(--color-ink)"
                strokeWidth="1.25"
              />
              <text
                x={serverX + serverW / 2}
                y={serverY + 30}
                textAnchor="middle"
                fill="var(--color-paper)"
                fontSize="14.5"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {serverNode.label}
              </text>
              <text
                x={serverX + serverW / 2}
                y={serverY + 51}
                textAnchor="middle"
                fill="var(--color-paper)"
                opacity="0.82"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {serverNode.sublabel}
              </text>
              <text
                x={serverX + serverW / 2}
                y={serverY + 71}
                textAnchor="middle"
                fill="var(--color-paper)"
                opacity="0.68"
                fontSize="10.5"
                fontFamily="var(--font-sans)"
              >
                {serverNode.detail}
              </text>
            </g>
          ) : null}

          {/* External / Data Layer Boxes */}
          {externalNodes.map((node, index) => {
            const x = extStartX + index * (extW + extGap);
            return (
              <g key={node.id}>
                <rect
                  x={x}
                  y={extY}
                  width={extW}
                  height={extH}
                  fill="var(--color-paper)"
                  stroke="var(--color-rule-strong)"
                  strokeWidth="1"
                />
                <text
                  x={x + 16}
                  y={extY + 28}
                  fill="var(--color-ink)"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-sans)"
                >
                  {node.label}
                </text>
                <text
                  x={x + 16}
                  y={extY + 48}
                  fill="var(--color-ink-soft)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
                <text
                  x={x + 16}
                  y={extY + 69}
                  fill="var(--color-ink-faint)"
                  fontSize="10.5"
                  fontFamily="var(--font-sans)"
                >
                  {node.detail}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Stacked Architecture Diagram */}
      <div className="border-rule bg-surface/40 space-y-5 border p-4 sm:hidden">
        <div>
          <p className="label">{labels.client}</p>
          <div className="mt-3 grid grid-cols-1 gap-2.5">
            {clientNodes.map((node) => (
              <div
                key={node.id}
                className="border-rule-strong bg-paper border px-3.5 py-3"
              >
                <p className="text-ink text-sm font-medium">{node.label}</p>
                <p className="text-ink-soft mt-0.5 font-mono text-[0.7rem]">
                  {node.sublabel}
                </p>
                <p className="text-ink-faint mt-1 text-xs">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center" aria-hidden="true">
          <span className="bg-rule-strong h-5 w-px" />
        </div>

        {serverNode ? (
          <div>
            <p className="label">{labels.server}</p>
            <div className="bg-ink text-paper mt-3 px-4 py-3.5">
              <p className="text-sm font-medium">{serverNode.label}</p>
              <p className="text-paper/80 mt-1 font-mono text-[0.7rem]">
                {serverNode.sublabel}
              </p>
              <p className="text-paper/70 mt-1 text-xs">{serverNode.detail}</p>
            </div>
          </div>
        ) : null}

        <div className="flex justify-center" aria-hidden="true">
          <span className="bg-rule-strong h-5 w-px" />
        </div>

        <div>
          <p className="label">{labels.external}</p>
          <div className="mt-3 grid grid-cols-1 gap-2.5">
            {externalNodes.map((node) => (
              <div
                key={node.id}
                className="border-rule-strong bg-paper border px-3.5 py-3"
              >
                <p className="text-ink text-sm font-medium">{node.label}</p>
                <p className="text-ink-soft mt-0.5 font-mono text-[0.7rem]">
                  {node.sublabel}
                </p>
                <p className="text-ink-faint mt-1 text-xs">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Communication Channels Breakdown */}
      <div>
        <h3 className="label">{labels.communicationNote}</h3>
        <ul className="divide-rule border-rule mt-4 divide-y border-y">
          {architecture.flows.map((flow) => (
            <li
              key={`${flow.from}-${flow.to}`}
              className="grid gap-2 py-3.5 sm:grid-cols-12 sm:gap-4"
            >
              <div className="min-w-0 sm:col-span-5">
                <p className="text-ink text-sm font-medium">
                  {flow.from}{" "}
                  <span aria-hidden="true" className="text-ink-faint">
                    ↔
                  </span>{" "}
                  {flow.to}
                </p>
                <p className="text-ink-faint mt-0.5 font-mono text-xs">
                  {flow.protocol}
                </p>
              </div>
              <p className="text-ink-soft text-sm leading-relaxed sm:col-span-7">
                {flow.note}
              </p>
            </li>
          ))}
        </ul>

        <p className="border-ink text-ink-soft mt-5 border-l-2 pl-4 text-sm leading-relaxed">
          {architecture.syncNote}
        </p>
      </div>
    </div>
  );
}

export function OrderWorkflowDiagram({
  workflow,
}: {
  workflow: ProjectWorkflow;
}) {
  return (
    <div className="space-y-8">
      <p className="text-ink-soft">{workflow.summary}</p>

      {/* Sequential Order Flow */}
      <ol className="border-rule grid grid-cols-1 border-t sm:grid-cols-2 lg:grid-cols-4">
        {workflow.steps.map((item) => (
          <li
            key={item.step}
            className="border-rule border-b py-5 pr-4 sm:odd:pr-6 lg:pr-5"
          >
            <span className="text-ink-faint font-mono text-xs tabular-nums">
              {item.step}
            </span>
            <h3 className="text-ink mt-2 text-sm font-medium">{item.title}</h3>
            <p className="text-ink-soft mt-1.5 text-sm leading-relaxed">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>

      {/* Two Payment Flow Branches */}
      <div className="pt-2">
        <h3 className="label">{workflow.paymentBranchesTitle}</h3>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {workflow.paymentBranches.map((branch) => (
            <div
              key={branch.name}
              className="border-rule bg-surface/40 border p-5"
            >
              <div className="border-rule flex flex-wrap items-baseline justify-between gap-2 border-b pb-3">
                <h4 className="font-display text-ink text-lg">{branch.name}</h4>
                <span className="text-ink-faint font-mono text-[0.6875rem] uppercase tracking-[0.12em]">
                  {branch.tag}
                </span>
              </div>
              <ol className="mt-4 space-y-2.5">
                {branch.steps.map((stepText, idx) => (
                  <li
                    key={stepText}
                    className="text-ink-soft flex gap-3 text-sm leading-relaxed"
                  >
                    <span className="text-ink-faint font-mono text-xs tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
