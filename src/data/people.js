// Public profile data. Use verified names in Givenname Familyname order.
// Keep each given name together; capitalize only the first letter of each name part.
// Expand legacy initials only when the full name is supported by existing records.
// Current members follow the order their confirmed profiles were added to the website.
// Append new profiles before photo-pending records; keep user-supplied order within each batch.
export const peopleSections = [
  {
    "id": "group-members",
    "title": "Group Members",
    "people": [
      {
        "id": "jiangping-huang",
        "name": "Jiangping Huang",
        "role": "Group Lead",
        "primaryResearchArea": "Artificial Intelligence",
        "email": "huangjp@cqupt.edu.cn",
        "homepage": "https://h-jp.github.io/",
        "interests": [
          "Artificial Intelligence",
          "Intelligent Software Engineering",
          "Embodied Intelligence"
        ],
        "relatedPublicationIds": [
          "cross-model-collaboration-tosem-2026",
          "semfaith-pricai-2026",
          "tracecoder-icse-2026",
          "kgmaf-ase-2025"
        ],
        "relatedPublications": [
          "CMCS (TOSEM 2026)",
          "SemFaith (PRICAI 2026)",
          "TraceCoder (ICSE 2026)",
          "KGMAF (ASE 2025)"
        ],
        "portrait": "/people/jiangping-huang.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies artificial intelligence, intelligent software engineering, and embodied intelligence. His work connects reasoning, planning, and multi-agent collaboration with reliable software and embodied systems.",
        "credentials": "Ph.D. · Master's Supervisor"
      },
      {
        "id": "hao-chen",
        "name": "Hao Chen",
        "email": "3483859131@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "LLM-Based Program Repair",
          "Code Repair Agents"
        ],
        "portrait": "/people/hao-chen.jpg",
        "portraitWidth": 1206,
        "portraitHeight": 1642,
        "summary": "He studies LLM-based program repair, focusing on when explicit repair history adds value beyond the complete current repair state. His work examines how past actions, feedback, diagnoses, and plans affect repair success and cost."
      },
      {
        "id": "zhirui-huang",
        "name": "Zhirui Huang",
        "email": "s261703010@stu.cqupt.edu.cn",
        "interests": [
          "Intelligent Robotics",
          "Embodied Intelligence",
          "Task Understanding",
          "Reliable Robot Planning"
        ],
        "portrait": "/people/zhirui-huang.jpg",
        "portraitWidth": 2438,
        "portraitHeight": 3493,
        "summary": "He studies intelligent robotics and embodied intelligence, focusing on how robots interpret instructions and translate them into plans and actions. His interests include clarifying ambiguous tasks and keeping autonomous behavior aligned with task requirements."
      },
      {
        "id": "yihang-wang",
        "name": "Yihang Wang",
        "email": "wangyiuhang@gmail.com",
        "interests": [
          "Intelligent Robotics",
          "Embodied Intelligence",
          "Language-Guided Task Planning",
          "Reliable Autonomous Execution"
        ],
        "portrait": "/people/yihang-wang.jpg",
        "portraitWidth": 1086,
        "portraitHeight": 1448,
        "summary": "He studies language-guided task planning and reliable execution in embodied systems. His work examines how overlooking feasible alternatives can make an ambiguous instruction appear unambiguous and lead to action before required clarification. He investigates this problem in finite object-carrying and resource-workflow tasks, considering candidate coverage, execution decisions, and checking cost."
      },
      {
        "id": "jiateng-guo",
        "name": "Jiateng Guo",
        "email": "zjy200gjt@gmail.com",
        "interests": [
          "Intelligent Robotics",
          "Embodied Intelligence"
        ],
        "portrait": "/people/jiateng-guo.jpg",
        "portraitWidth": 1086,
        "portraitHeight": 1448,
        "summary": "His research interests are intelligent robotics and embodied intelligence, particularly how embodied agents connect perception, reasoning, and action."
      },
      {
        "id": "weidong-yuan",
        "name": "Weidong Yuan",
        "role": "Student Researcher",
        "email": "1069669778@qq.com",
        "interests": [
          "Artificial Intelligence",
          "Large Language Models",
          "Semantic Faithfulness Evaluation",
          "Classical-to-Modern Chinese Restatement"
        ],
        "relatedPublicationIds": [
          "semfaith-pricai-2026"
        ],
        "relatedPublications": [
          "SemFaith (PRICAI 2026)"
        ],
        "portrait": "/people/weidong-yuan.jpg",
        "portraitWidth": 1079,
        "portraitHeight": 1108,
        "summary": "He studies whether modern Chinese restatements generated by large language models preserve the meaning of classical Chinese texts. His work on SemFaith uses claim-level diagnosis to examine meaning preservation, omissions, semantic shifts, and unsupported additions. He has also been awarded a project under the Undergraduate Research Training Program."
      },
      {
        "id": "zhiwen-zhen",
        "name": "Zhiwen Zhen",
        "role": "Student Researcher",
        "email": "5026825@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "LLM-Based Code Generation",
          "Automated Program Repair",
          "Software Testing",
          "Feedback-Guided Model Selection"
        ],
        "portrait": "/people/zhiwen-zhen.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies software engineering and artificial intelligence, with a focus on LLM-based code generation, automated program repair, and software testing. He is working on FG-Router, which explores how test results and error messages can guide model selection for subsequent code repair attempts. His work includes building experimental infrastructure, collecting repair trajectories, and evaluating routing strategies under limited computational budgets. Through reproducible evaluation, he investigates when collaboration among models can improve repair correctness while balancing cost and efficiency."
      },
      {
        "id": "changqing-wu",
        "name": "Changqing Wu",
        "role": "Student Researcher",
        "email": "2024214663@stu.cqupt.edu.cn",
        "interests": [
          "Intelligent Robotics",
          "Vision-Language Models",
          "Embodied Intelligence",
          "Task Completion Verification"
        ],
        "portrait": "/people/changqing-wu.jpg",
        "portraitWidth": 2543,
        "portraitHeight": 3560,
        "summary": "He studies vision-language models (VLMs) and their applications in embodied robotic systems, focusing on reliable task completion verification. His work examines how conventional success or failure signals may misrepresent the actual outcomes of robotic actions. He explores how visual understanding and semantic reasoning can support task completion assessment, and investigates the accuracy, consistency, and reliability of VLM-based judgments."
      },
      {
        "id": "shiyu-zhou",
        "name": "Shiyu Zhou",
        "role": "Student Researcher",
        "email": "1471273890@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Requirements Recovery",
          "Program Comprehension",
          "Requirements Specification"
        ],
        "portrait": "/people/shiyu-zhou.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies the relationship between source code and software requirements, focusing on recovering requirements specifications from existing implementations through reverse engineering. His work explores how software behavior expressed in code can be translated into structured, understandable requirements descriptions, with clear connections between requirements and implementation."
      },
      {
        "id": "junchen-lu",
        "name": "Junchen Lu",
        "role": "Student Researcher",
        "email": "2833538818@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Code Repair Agents",
          "Context-Efficient Code Repair",
          "Agent Memory"
        ],
        "portrait": "/people/junchen-lu.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies intelligent agents for code repair, focusing on reducing context consumption and strengthening agent memory. His work explores how agents can retain and retrieve relevant information across repair attempts, aiming to support effective repair under limited context budgets."
      },
      {
        "id": "juntong-ou",
        "name": "Juntong Ou",
        "role": "Student Researcher",
        "email": "609254643@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Knowledge-Guided Requirements Engineering",
          "Multi-Agent Collaboration",
          "Requirements Validation"
        ],
        "portrait": "/people/juntong-ou.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies knowledge-guided multi-agent collaboration for generating software requirements specifications. His work examines how requirements knowledge can be organized and how agents can collaborate in reasoning about requirements. He also explores feedback from code generation and validation to improve the completeness, traceability, and testability of the resulting specifications."
      },
      {
        "id": "zhirui-deng",
        "name": "Zhirui Deng",
        "role": "Student Researcher",
        "email": "1946372457@qq.com",
        "interests": [
          "Intelligent Robotics",
          "Embodied Intelligence",
          "Motion Planning",
          "Autonomous Decision-Making",
          "Dexterous Manipulation and Control",
          "Intelligent Interaction"
        ],
        "portrait": "/people/zhirui-deng.png",
        "portraitWidth": 725,
        "portraitHeight": 1072,
        "summary": "Zhirui studies embodied intelligence and intelligent robotics, with a focus on motion planning and autonomous decision-making, dexterous manipulation and control, and intelligent interaction. The research explores how planning, decision-making, and control can work together to support robots in carrying out tasks and interacting with people and their surroundings."
      },
      {
        "id": "laixin-lu",
        "name": "Laixin Lu",
        "role": "Student Researcher",
        "email": "1951653010@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Requirements Understanding",
          "LLM-Based Code Generation",
          "Test Generation",
          "Requirements Alignment"
        ],
        "portrait": "/people/laixin-lu.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies intelligent software engineering and AI-assisted code generation, focusing on how large language models interpret natural-language requirements and translate them into reliable programs and test cases. His interests include clarifying ambiguous user needs, making functional and safety constraints explicit, and checking whether generated code and tests remain aligned with those requirements."
      },
      {
        "id": "yujie-jiang",
        "name": "Yujie Jiang",
        "role": "Student Researcher",
        "email": "3381589383@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Context Compression",
          "LLM-Based Code Generation",
          "Automated Program Repair",
          "Repair Experience Reuse"
        ],
        "portrait": "/people/yujie-jiang.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies context compression for AI-assisted code generation and repair. His work explores how to select and condense requirements, code, and repair history into context that remains useful for the current task. He is interested in preserving relevant constraints and reusable experience while reducing redundant information, and in understanding how context choices affect code correctness and repair efficiency under limited context budgets."
      },
      {
        "id": "gan-xiao",
        "name": "Gan Xiao",
        "role": "Student Researcher",
        "email": "480609673@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Code Repair Agents",
          "Context Compression",
          "Execution Evidence",
          "Feedback-Guided Repair"
        ],
        "portrait": "/people/gan-xiao.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies execution-evidence-aware context compression for software repair agents. His work explores how test outcomes, error messages, and execution traces can guide which information agents retain, summarize, or retrieve during repair. He is interested in preserving evidence needed for fault diagnosis and patch validation while reducing context overhead, and in examining the trade-offs between compression, repair correctness, and computational cost."
      },
      {
        "id": "shunyan-wan",
        "name": "Shunyan Wan",
        "role": "Student Researcher",
        "email": "2829095043@qq.com",
        "interests": [
          "Intelligent Software Engineering",
          "Agent Memory",
          "Repair Experience Reuse",
          "Knowledge Retrieval",
          "Memory Update Mechanisms"
        ],
        "portrait": "/people/shunyan-wan.png",
        "portraitWidth": 1254,
        "portraitHeight": 1254,
        "summary": "He studies experience preservation and reuse in agent-assisted code generation, debugging, and repair. His work compares working, episodic, and long-term memory, focusing on what agents retain and how that information is organized, retrieved, and updated. He explores how validated repair knowledge can be reused across tasks, with attention to the conditions under which past experience remains relevant and reliable."
      }
    ]
  },
  {
    "id": "student-researchers",
    "title": "Student Researchers",
    "people": []
  },
  {
    "id": "collaborators",
    "title": "Collaborators",
    "people": [
      {
        "id": "collaborator-01",
        "name": "Dongmin Jin",
        "role": "Collaborator",
        "affiliation": "Key Lab of High Confidence Software Technology, Ministry of Education, Peking University",
        "email": "",
        "homepage": "",
        "interests": [
          "Requirements Engineering",
          "Large Language Models",
          "AI for Software Engineering"
        ],
        "relatedPublicationIds": [
          "kgmaf-ase-2025"
        ],
        "relatedPublications": [
          "KGMAF (ASE 2025)"
        ]
      },
      {
        "id": "weisong-sun",
        "name": "Weisong Sun",
        "role": "Collaborator",
        "affiliation": "Nanyang Technological University",
        "email": "weisong.sun@ntu.edu.sg",
        "homepage": "https://wssun.github.io/",
        "interests": [
          "Software Engineering",
          "AI for Software Engineering",
          "Multi-Agent Systems"
        ],
        "relatedPublicationIds": [
          "tracecoder-icse-2026",
          "kgmaf-ase-2025"
        ],
        "relatedPublications": [
          "TraceCoder (ICSE 2026)",
          "KGMAF (ASE 2025)"
        ]
      },
      {
        "id": "yang-liu",
        "name": "Yang Liu",
        "role": "Collaborator",
        "affiliation": "Nanyang Technological University",
        "email": "yangliu@ntu.edu.sg",
        "homepage": "https://www3.ntu.edu.sg/home/yangliu/index.html",
        "interests": [
          "Software Engineering",
          "Artificial Intelligence",
          "Trustworthy Software Systems"
        ],
        "relatedPublicationIds": [
          "tracecoder-icse-2026",
          "kgmaf-ase-2025"
        ],
        "relatedPublications": [
          "TraceCoder (ICSE 2026)",
          "KGMAF (ASE 2025)"
        ]
      },
      {
        "id": "jian-zhang",
        "name": "Jian Zhang",
        "role": "Collaborator",
        "affiliation": "Beihang University",
        "email": "zhangj3353@buaa.edu.cn",
        "homepage": "",
        "interests": [
          "AI for Software Engineering",
          "Program Repair",
          "Software Reliability"
        ],
        "relatedPublicationIds": [
          "tracecoder-icse-2026"
        ],
        "relatedPublications": [
          "TraceCoder (ICSE 2026)"
        ]
      },
      {
        "id": "mingyue-zhang",
        "name": "Mingyue Zhang",
        "role": "Collaborator",
        "affiliation": "Southwest University",
        "email": "myzhangswu@swu.edu.cn",
        "homepage": "https://cis.swu.edu.cn/info/1017/2410.htm",
        "interests": [
          "Multi-Agent Systems",
          "Self-Adaptive Software",
          "Reinforcement Learning"
        ],
        "relatedPublicationIds": [
          "tracecoder-icse-2026"
        ],
        "relatedPublications": [
          "TraceCoder (ICSE 2026)"
        ]
      },
      {
        "id": "zhi-jin",
        "name": "Zhi Jin",
        "role": "Collaborator",
        "affiliation": "School of Computer Science, Wuhan University",
        "email": "zhijin@whu.edu.cn",
        "homepage": "",
        "interests": [
          "Requirements Engineering",
          "Knowledge-Based Software Engineering",
          "Human-Centered Software Systems"
        ],
        "relatedPublicationIds": [
          "kgmaf-ase-2025"
        ],
        "relatedPublications": [
          "KGMAF (ASE 2025)"
        ]
      }
    ]
  },
  {
    "id": "alumni",
    "title": "Alumni",
    "people": [
      {
        "id": "alumnus-2023-01",
        "name": "Wenguang Ye",
        "role": "Master’s alumnus",
        "enrollmentYear": 2023,
        "graduationYear": 2026,
        "degree": "Master’s",
        "major": "",
        "destination": "Doctoral studies at Wuhan University",
        "interests": [],
        "relatedPublicationIds": [],
        "relatedPublications": []
      }
    ]
  }
]
