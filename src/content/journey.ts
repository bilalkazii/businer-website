export type JourneyStage = {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
};

export const journeyStages: JourneyStage[] = [
  {
    id: "scope",
    number: "01",
    title: "Scope and Structure",
    summary:
      "Define objectives, map regulatory approvals and agree the deal structure and timeline.",
    detail:
      "We begin by understanding the commercial objective behind the transaction, then map the regulatory pathway, boundary conditions and critical milestones before any drafting begins. The output is a shared structure and a timeline the whole deal team can work to.",
  },
  {
    id: "diligence",
    number: "02",
    title: "Diligence",
    summary:
      "Review target contracts, filings, liabilities and compliance records.",
    detail:
      "Our review covers the target's material contracts, corporate filings, liabilities and compliance record. Findings are tracked, prioritised and translated into questions that inform negotiation and the allocation of risk.",
  },
  {
    id: "negotiation",
    number: "03",
    title: "Negotiation and Documentation",
    summary:
      "Draft and negotiate transaction documents while protecting commercial priorities.",
    detail:
      "We draft and negotiate the transaction documents, keeping commercial priorities in view. Positions are explained plainly, with the trade-offs and regulatory constraints stated so that decisions are made with clarity.",
  },
  {
    id: "closing",
    number: "04",
    title: "Approvals and Closing",
    summary:
      "Manage filings, conditions precedent and closing mechanics across jurisdictions.",
    detail:
      "We manage filings, conditions precedent and the mechanics of closing, coordinating across jurisdictions where required. Milestones are tracked against the agreed timetable so that closing is orderly and predictable.",
  },
  {
    id: "integration",
    number: "05",
    title: "Integration and Ongoing Support",
    summary:
      "Continue as retained counsel after closing where required.",
    detail:
      "After closing, we can continue as retained counsel — supporting integration, governance and the ordinary course corporate work that follows a transaction, so momentum is not lost at the point of completion.",
  },
];
