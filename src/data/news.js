const items = [
  {
    "id": "aic-2026-national-award",
    "date": "2026-12",
    "order": 1,
    "title": "Changqing Wu, Yihang Wang, and Yuen Tang win Second\u00a0Prize at the AIC\u00a02026 National Finals",
    "summary": "The team, supervised by Jiangping Huang, earned the award in the Algorithm Innovation track (AI + Scenario Innovation).",
    "description": "Under the supervision of Jiangping Huang, the team won Second Prize in the Algorithm Innovation track (AI + Scenario Innovation) at the national finals of the 8th Global Campus Artificial Intelligence Algorithm Elite Competition.",
    "tag": "Awards",
    "venue": "AIC 2026 · National Finals",
    "article": {
      "awardIds": ["aic-2026-ai-scenario-innovation"],
      "closing": "Congratulations to Changqing Wu, Yihang Wang, Yuen Tang, and their supervisor!"
    }
  },
  {
    "id": "cmit-2026-national-awards",
    "date": "2026-12",
    "title": "Congratulations! First and Third Prizes at CMIT 2026",
    "summary": "Congratulations to two student teams on First and Third Prizes at the CMIT 2026 national finals, for “Yan Chu Bi Xing” (言出必行) and “Shi Ying Da Tang” (诗映大唐), respectively.",
    "description": "Two student teams won awards at the 2026 national finals of the 14th China College Student Digital Media Technology Works and Creativity Competition. “Yan Chu Bi Xing” (言出必行), an embodied intelligence system for executing tasks at flexible pick-and-place workstations in electronics manufacturing, won First Prize in Mobile and Network Application Development. “Shi Ying Da Tang” (诗映大唐) won Third Prize in Digital Art and Visualization Design. Congratulations to all team members and their supervisors!",
    "tag": "Awards",
    "venue": "CMIT 2026 · National Finals",
    "article": {
      "awardIds": ["cmit-2026-yan-chu-bi-xing", "cmit-2026-shi-ying-da-tang"],
      "closing": "Congratulations to all team members and their supervisors! These awards recognize student projects spanning embodied task execution and digital art and visualization."
    }
  },
  {
    "id": "semfaith-pricai-2026-accepted",
    "date": "2026-08",
    "order": 2,
    "title": "SemFaith: Evaluating Semantic Faithfulness of LLM-Generated Classical-to-Modern Chinese Restatements",
    "description": "SemFaith was accepted at PRICAI 2026. It uses multiple human translations or authoritative explanations to derive semantic claims supported by the original classical Chinese text, then compares them with claims in LLM-generated modern Chinese restatements to diagnose meaning preservation, omissions, semantic shifts, and unsupported additions.",
    "tag": "Accepted",
    "venue": "PRICAI 2026 · CCF C",
    "paperTitle": "SemFaith: Evaluating Semantic Faithfulness of LLM-Generated Classical-to-Modern Chinese Restatements",
    "publicationId": "semfaith-pricai-2026"
  },
  {
    "id": "cross-model-collaboration-tosem-2026",
    "date": "2026-08",
    "order": 1,
    "title": "Cross-Model Collaboration for Enhancing LLM-Based Code Generation",
    "description": "The CMCS paper was published online in TOSEM. It studies how feedback-driven correction and collaboration between language models can improve code generation.",
    "tag": "Journal",
    "type": "Journal Article",
    "venue": "TOSEM · CCF A",
    "paperTitle": "Cross-Model Collaboration for Enhancing LLM-Based Code Generation",
    "publicationId": "cross-model-collaboration-tosem-2026"
  },
  {
    "id": "icse-2026-rio",
    "date": "2026-04",
    "title": "TraceCoder: A Trace-Driven Multi-Agent Framework for Automated Debugging of LLM-Generated Code",
    "description": "We presented TraceCoder at ICSE 2026. The framework combines runtime traces and multi-agent collaboration to debug and repair LLM-generated code.",
    "tag": "Conference",
    "type": "International Conference",
    "venue": "ICSE 2026 · CCF A",
    "paperTitle": "TraceCoder: A Trace-Driven Multi-Agent Framework for Automated Debugging of LLM-Generated Code",
    "publicationId": "tracecoder-icse-2026",
    "summary": "We presented TraceCoder at ICSE 2026. The framework combines runtime traces and multi-agent collaboration to debug and repair LLM-generated code."
  },
  {
    "id": "ase-2025-seoul",
    "date": "2025-11",
    "title": "Envisioning Intelligent Requirements Engineering via Knowledge-Guided Multi-Agent Collaboration",
    "description": "We presented KGMAF at ASE 2025. The work explores knowledge-guided multi-agent collaboration for intelligent requirements engineering.",
    "tag": "Conference",
    "type": "International Conference",
    "venue": "ASE 2025 · CCF A",
    "paperTitle": "Envisioning Intelligent Requirements Engineering via Knowledge-Guided Multi-Agent Collaboration",
    "publicationId": "kgmaf-ase-2025",
    "summary": "We presented KGMAF at ASE 2025. The work explores knowledge-guided multi-agent collaboration for intelligent requirements engineering."
  }
]

export const newsItems = items.sort((a, b) => b.date.localeCompare(a.date) || (b.order || 0) - (a.order || 0))
