import type { Publication } from '@/types'

// Website publication content. Array order is the display order.
// Newest first; preprints are interleaved by the month of their first arXiv version.
// Exception: Deep Search and the single-user assistants review are placed by the author at the top of 2026.
export const publications: Publication[] = [
  {
    id: 'pub-shared-evidence-citations',
    title:
      'Many Citations, Shared Evidence: Undisclosed Citation Dependence in Search-Augmented LLM Answers and What Disclosure Changes',
    authors:
      'Yuxuan Du, Phongsakon Mark Konrad, Shuai Ma, Qiao Jin, Xinru Wang, and **Zhuoran Lu**†.',
    venue: 'CHI',
    venueFull:
      'The 45th ACM Conference on Human Factors in Computing Systems (CHI), Pittsburgh, May 2027.',
    year: 2027,
    focus: ['cognition'],
    goal: ['understanding', 'designing'],
    thumb: '/images/papers/shared-evidence-citations.svg',
  },
  {
    id: 'pub-near-death-experience-design',
    title:
      'What Does It Mean to Design a Near-Death Experience? Experiential Representation and Evaluation in HCI',
    authors: 'Yibo Meng, Huidi Lu, Ting Yan, **Zhuoran Lu**†, and Zhicong Lu.',
    venue: 'CHI',
    venueFull:
      'The 45th ACM Conference on Human Factors in Computing Systems (CHI), Pittsburgh, May 2027.',
    year: 2027,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/near-death-experience-design.svg',
  },
  {
    id: 'pub-digital-privacy-end-of-life-care',
    title:
      'When Care Expands and Control Declines: Understanding Digital Privacy in End-of-Life Care',
    url: 'https://arxiv.org/abs/2610.25773',
    authors: 'Yibo Meng, Bingyi Liu, Lionel Z. Wang, and **Zhuoran Lu**†.',
    venue: 'IEEE S&P',
    venueFull:
      'The 48th IEEE Symposium on Security and Privacy (IEEE S&P), Montreal, May 2027.',
    year: 2027,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/digital-privacy-end-of-life-care.svg',
  },
  {
    id: 'pub-ai-boundaries-end-of-life-care',
    title:
      'Assist Me, Do Not Replace Me: Terminally Ill Patients’ Expectations and Boundaries for AI in End-of-Life Care',
    authors:
      'Yibo Meng\\*, Xiujun Chen\\*, Bingyi Liu, Qiuyu Long, Xiaolan Ding, Huidi Lu, and **Zhuoran Lu**†.',
    venue: 'IUI',
    venueFull:
      'The 32nd ACM Conference on Intelligent User Interfaces (IUI), Helsinki, February 2027.',
    year: 2027,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/ai-boundaries-end-of-life-care.svg',
  },
  {
    id: 'pub-self-routing-multi-memory',
    title:
      'Meta-Learning Self-Routing Multi-Memory Architectures for Continually Learning LLM Agent',
    authors:
      'Zhe Qian, Fei Luo, Zitao Wang, Zhuohan Ouyang, Ziyang Gong, **Zhuoran Lu**, Hehan Li, Liwei Qian, and Yanbiao Ma.',
    venue: 'AAAI',
    venueFull: 'The 41st Conference on Artificial Intelligence (AAAI), Montreal, February 2027.',
    year: 2027,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/self-routing-multi-memory.svg',
  },
  {
    id: 'pub-open-web-deep-search',
    title: 'Deep Search in Real-World Web Environments',
    url: 'https://arxiv.org/abs/2610.30181',
    authors:
      'Xiaomin Yu, Hongliang Chen, Zhe Huang, Shilin Yan, Shao-Rong Su, Xuqiao Ma, Feiyang Wang, Jiayu Chen, Jiwei Fang, Yu Yan, Yini Huang, Chen Chen, Ruoxi Cheng, Yuzhi He, Yuhui Zhang, Xiaoxing Hu, Chen Liu, Jianbo Lin, Yijiang Li, Xiaobin Hu, Menglong Li, **Zhuoran Lu**, Weishi Wang, Zhongqi Yue, and Chengwei Qin.',
    venue: 'arXiv',
    venueFull: 'Preprint, 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/open-web-deep-search.svg',
  },
  {
    id: 'pub-single-user-assistants-others',
    title:
      'When Single-User-Oriented LLM-based Assistants Involve Others: A Scoping Review of Pathways, Risks, and Responses',
    url: 'https://arxiv.org/abs/2609.14062',
    authors: 'Yulin Chen, Yang Zhan, **Zhuoran Lu**†, and Qiao Jin.',
    venue: 'arXiv',
    venueFull: 'Preprint, 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/single-user-assistants-others.svg',
  },
  {
    id: 'pub-interpret-agent-behavior',
    title: 'How to Interpret Agent Behavior',
    url: 'https://arxiv.org/abs/2605.13625',
    authors:
      'Jie Gao, Kaiser Sun, Jen-tse Huang, Katherine Van Koevering, Sijie Ji, Heyuan Huang, Weiyan Shi, **Zhuoran Lu**†, Ziang Xiao, Daniel Khashabi, and Mark Dredze.',
    venue: 'NeurIPS',
    venueFull:
      'The 40th Conference on Neural Information Processing Systems (NeurIPS), Sydney, December 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/interpret-agent-behavior.svg',
  },
  {
    id: 'pub-fanverse',
    title:
      'FANVERSE: Exploring and Extending Branching Story Universes Across Canon and Fan Fiction',
    url: 'https://openreview.net/forum?id=qZQQCeIK8s',
    authors: 'Lingyi Long\\*, Xian Li\\*, Shuai Ma, Yi Wang, and **Zhuoran Lu**†.',
    venue: 'NeurIPS Creative AI',
    venueFull:
      'The 40th Conference on Neural Information Processing Systems (NeurIPS) Creative AI Track, December 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['designing'],
    thumb: '/images/papers/fanverse.svg',
  },
  {
    id: 'pub-ubiquitous-health-data-end-of-life',
    title:
      "When Ubiquitous Health Data Stops Helping: Patients' Experience of Breakdowns in the Data-Interpretation-Action Loop at the End of Life",
    url: 'https://doi.org/10.1145/3857984',
    authors:
      'Yibo Meng, Xinru Wang, Zhuoyan Li, Chengxi Zang, **Zhuoran Lu**†, and Zhicong Lu.',
    venue: 'IMWUT',
    venueFull:
      'Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT), December 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/ubiquitous-health-data-end-of-life.svg',
  },
  {
    id: 'pub-diabetes-computing-systems-disappear',
    title:
      '“Can Computing Systems Eventually Disappear?”: A Long-Term Tracking Study on the Use of Diabetes Computing Systems by Patients with Diabetes',
    url: 'https://doi.org/10.1145/3857983',
    authors: 'Yibo Meng, Jinyuan Zhan, Yao Lyu, **Zhuoran Lu**†, and Chengxi Zang.',
    venue: 'IMWUT',
    venueFull:
      'Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies (IMWUT), December 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/diabetes-computing-systems-disappear.svg',
  },
  {
    id: 'pub-likelihood-not-authorship',
    title:
      'Likelihood Is Not Authorship: Can We Reliably Measure Human Contribution in AI-Assisted Writing?',
    url: 'https://arxiv.org/abs/2610.19767',
    authors: 'Hasan Amin, **Zhuoran Lu**, and Ming Yin.',
    venue: 'arXiv',
    venueFull: 'Preprint, 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/likelihood-not-authorship.svg',
  },
  {
    id: 'pub-grounded-theory-agent-behavior',
    title: 'Using Grounded Theory for Agent Behavior Analysis at Scale',
    url: 'https://arxiv.org/abs/2608.30391',
    authors:
      '**Zhuoran Lu**, Yangyang Yu, Zhuoyan Li, Yibo Meng, Nan Jiang, Chengxi Zang, Jie Gao, and Ziang Xiao.',
    venue: 'EMNLP',
    venueFull:
      'Findings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP Findings), Budapest, October 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/grounded-theory-agent-behavior.svg',
  },
  {
    id: 'pub-greenaudit-bench',
    title:
      'GreenAudit-Bench: Evidence-Grounded Auditing of Compositional Greenwashing in Corporate Sustainability Disclosures',
    authors:
      'Shixiang You, Zeyuan Wang, Yuechen Jiang, Zhiwei Liu, Jie Gao, Sophia Ananiadou, and **Zhuoran Lu**†.',
    venue: 'FinNLP @ EMNLP',
    venueFull:
      'EMNLP Workshop on Financial Technology and Natural Language Processing (FinNLP), Budapest, October 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['designing'],
    thumb: '/images/papers/greenaudit-bench.svg',
  },
  {
    id: 'pub-personalized-agents-judgment',
    title:
      'What Personalized Agents Make Visible: A Diagnostic Framework for AI-Mediated Judgment',
    authors: 'Yuxuan Du, Shuai Ma, and **Zhuoran Lu**†.',
    venue: 'UbiComp Companion',
    venueFull:
      'Companion of the 2026 ACM International Joint Conference on Pervasive and Ubiquitous Computing (UbiComp Companion), Shanghai, October 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/personalized-agents-judgment.svg',
  },
  {
    id: 'pub-bayesian-cascade-credibility',
    title:
      'One AI Signal, Many Human Judgments: A Bayesian Cascade Analysis of AI-based Credibility Indicators in Online Information Spread',
    url: 'https://doi.org/10.1145/3834580.3838736',
    authors:
      '**Zhuoran Lu**, Weilong Wang, Yangyang Yu, Xinru Wang, Zhuoyan Li, Zhiwei Liu, and Sophia Ananiadou.',
    venue: 'HCOMP',
    venueFull:
      'The 2026 ACM Conference on Human-AI Complementarity and Alignment (HCOMP), Washington DC, September 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['understanding'],
    award: 'Best Paper Honorable Mention',
    thumb: '/images/papers/bayesian-cascade-credibility.svg',
  },
  {
    id: 'pub-adaptive-ai-assistance-bandits',
    title:
      'Adaptive Selection of Effective AI Assistance in AI-assisted Decision Making Using Multi-Armed Bandits',
    url: 'https://doi.org/10.1145/3834580.3838738',
    authors: 'Zhuoyan Li, Ze Ma, Shishuang He, **Zhuoran Lu**, Ziang Xiao, and Ming Yin.',
    venue: 'HCOMP',
    venueFull:
      'The 2026 ACM Conference on Human-AI Complementarity and Alignment (HCOMP), Washington DC, September 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['designing'],
    award: 'Best Paper Honorable Mention',
    thumb: '/images/papers/adaptive-ai-assistance-bandits.svg',
  },
  {
    id: 'pub-xagen',
    title:
      'XAgen: Designing Explainability Support for Failure Detection and Correction in Multi-Agent Workflows',
    url: 'https://doi.org/10.1016/j.daai.2026.100105',
    authors:
      'Xinru Wang, **Zhuoran Lu**, Shuai Ma, Ming Yin, Eunyee Koh, and Mustafa Doga Dogan.',
    venue: 'DAAI',
    venueFull: 'Design and Artificial Intelligence (DAAI), 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/xagen.svg',
  },
  {
    id: 'pub-skillvetbench',
    title: 'Benchmarking Security Risk Detection and Verification in Open Agentic Skill Ecosystems',
    url: 'https://arxiv.org/abs/2606.00925',
    authors:
      'Ismail Hossain, Sai Puppala, **Zhuoran Lu**†, Sajedul Talukder, and Nan Jiang.',
    venue: 'arXiv',
    venueFull: 'Preprint, 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['designing'],
    thumb: '/images/papers/skillvetbench.svg',
  },
  {
    id: 'pub-llm-adversarial-risks-interventions',
    title:
      'Large Language Model (LLM)-driven Adversarial Social Influences in Online Information Spread: Risks and Interventions.',
    url: 'https://doi.org/10.1145/3772318.3790442',
    authors: '**Zhuoran Lu**\\*, Gionnieve Lim\\*, and Ming Yin.',
    venue: 'CHI',
    venueFull:
      'The 44th ACM Conference on Human Factors in Computing Systems (CHI), Barcelona, May 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['understanding', 'designing'],
    thumb: '/images/papers/llm-adversarial-risks-interventions.png',
  },
  {
    id: 'pub-autoredtrader',
    title:
      'AutoRedTrader: Autonomous Red Teaming of Trading Agents through Synthetic Misinformation Injection',
    url: 'https://arxiv.org/abs/2605.09185',
    authors:
      'Zhiwei Liu, Yangyang Yu, Yupeng Cao, Yuechen Jiang, Haohang Li, **Zhuoran Lu**†, Yuyan Wang, Yixiang Zheng, Xiaorui Guo, Calvin Yixiang Cheng, and Sophia Ananiadou.',
    venue: 'arXiv',
    venueFull: 'Preprint, 2026.',
    year: 2026,
    focus: ['social'],
    goal: ['designing'],
    thumb: '/images/papers/autoredtrader.svg',
  },
  {
    id: 'pub-human-llm-feature-engineering',
    title: 'Human-LLM Collaborative Feature Engineering for Tabular Data',
    url: 'https://openreview.net/forum?id=ohVOD2ixBH',
    authors:
      'Zhuoyan Li, Aditya Bansal, Jinzhao Li, Shishuang He, **Zhuoran Lu**, Mutian Zhang, Qin Liu, Yiwei Yang, Swati Jain, Ming Yin, and Yunyao Li.',
    venue: 'ICLR',
    venueFull:
      'The 14th International Conference on Learning Representations (ICLR), Rio de Janeiro, April 2026.',
    year: 2026,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/human-llm-feature-engineering.png',
  },
  {
    id: 'pub-tracing-genai-art',
    title:
      "Tracing Generative AI in Digital Art: A Longitudinal Study of Chinese Painters' Attitudes, Practices, and Identity Negotiation",
    url: 'https://arxiv.org/abs/2511.03117',
    authors: 'Yibo Meng, Ruiqi Chen, **Zhuoran Lu**†, Shuai Ma, and Chengxi Zang.',
    venue: 'arXiv',
    venueFull: 'Preprint, 2025.',
    year: 2025,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/tracing-genai-art.svg',
  },
  {
    id: 'pub-from-text-to-trust',
    title:
      'From Text to Trust: Empowering AI-assisted Decision Making with Adaptive LLM-powered Analysis',
    url: 'https://dl.acm.org/doi/10.1145/3706598.3713133',
    authors: 'Zhuoyan Li, Hangxiao Zhu, **Zhuoran Lu**, Ziang Xiao, and Ming Yin.',
    venue: 'CHI',
    venueFull:
      'The 43rd ACM Conference on Human Factors in Computing Systems (CHI), Yokohama, May 2025.',
    year: 2025,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/from-text-to-trust.png',
  },
  {
    id: 'pub-credibility-peers-experts',
    title:
      'Understanding the Effects of AI-based Credibility Indicators When People Are Influenced By Both Peers and Experts',
    url: 'https://camps.aptaracorp.com/ACM_PMS/PMS/ACM/CHI25/784/5b747fc9-da77-11ef-ada9-16bb50361d1f/OUT/chi25-784.html/',
    authors: '**Zhuoran Lu**, Patrick Li, Weilong Wang, and Ming Yin.',
    venue: 'CHI',
    venueFull:
      'The 43rd ACM Conference on Human Factors in Computing Systems (CHI), Yokohama, May 2025.',
    year: 2025,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/credibility-peers-experts.png',
  },
  {
    id: 'pub-whatelse',
    title:
      'WhatELSE: Shaping Narrative Space at Configurable Level of Abstraction for AI-bridged Interactive Storytelling.',
    url: 'https://doi.org/10.1145/3706598.3713363',
    authors: '**Zhuoran Lu**, Qian Zhou, and Yi Wang.',
    venue: 'CHI',
    venueFull:
      'The 43rd ACM Conference on Human Factors in Computing Systems (CHI), Yokohama, May 2025.',
    year: 2025,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/whatelse.svg',
  },
  {
    id: 'pub-llm-adversarial-lbw',
    title:
      'Understanding the Effects of Large Language Model (LLM)-driven Adversarial Social Influences in Online Information Spread.',
    url: 'https://dl.acm.org/doi/full/10.1145/3706599.3720019',
    authors: '**Zhuoran Lu**\\*, Gionnieve Lim\\*, and Ming Yin.',
    venue: 'CHI-LBW',
    venueFull:
      'Late-Breaking Work (LBW) of the 43rd ACM Conference on Human Factors in Computing Systems (CHI), Yokohama, May 2025.',
    year: 2025,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/llm-adversarial-risks-interventions.png',
  },
  {
    id: 'pub-does-more-advice-help',
    title:
      'Does More Advice Help? The Effects of Second Opinions in AI-Assisted Decision Making',
    url: 'https://dl.acm.org/doi/10.1145/3653708',
    authors: '**Zhuoran Lu**, Dakuo Wang, and Ming Yin.',
    venue: 'CSCW',
    venueFull:
      'The 27th ACM Conference on Computer-Supported Cooperative Work and Social Computing (CSCW), San José, November 2024.',
    prelim:
      'Preliminary version in the CHI Workshop on Trust and Reliance in AI-Assisted Tasks (TRAIT), Hamburg, May 2023.',
    year: 2024,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/does-more-advice-help.png',
  },
  {
    id: 'pub-pearl',
    title:
      'PEARL: Personalizing Large Language Model Writing Assistants with Generation-Calibrated Retrievers',
    url: 'https://aclanthology.org/2024.customnlp4u-1.16/',
    authors:
      'Sheshera Mysore, **Zhuoran Lu**, Mengting Wan, Longqi Yang, Steve Menezes, Tina Baghaee, Emmanuel Barajas Gonzalez, Jennifer Neville, Tara Safavi.',
    venue: 'CustomNLP4U @ EMNLP',
    venueFull: 'EMNLP Workshop on Customizable NLP (CustomNLP4U), Miami, November 2024.',
    year: 2024,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/pearl.svg',
  },
  {
    id: 'pub-mix-and-match',
    title:
      'Mix and Match: Characterizing Heterogeneous Human Behavior in AI-assisted Decision Making',
    url: 'https://ojs.aaai.org/index.php/HCOMP/article/view/31604',
    authors: '**Zhuoran Lu**, Hasan Amin, Zhuoyan Li, and Ming Yin.',
    venue: 'HCOMP',
    venueFull:
      'The 12th AAAI Conference on Human Computation and Crowdsourcing (HCOMP), Pittsburgh, October 2024.',
    year: 2024,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/mix-and-match.png',
  },
  {
    id: 'pub-behavior-aware-ai',
    title:
      'Designing Behavior-Aware AI to Improve the Human-AI Team Performance in AI-Assisted Decision Making',
    url: 'https://www.ijcai.org/proceedings/2024/344',
    authors: '**Zhuoran Lu**\\*, Hasan Amin\\*, and Ming Yin.',
    venue: 'IJCAI',
    venueFull:
      'The 33th International Joint Conference on Artificial Intelligence (IJCAI), Jeju, August 2024.',
    prelim:
      'Preliminary version in the ICML Workshop on Artificial Intelligence & Human Computer Interaction (AI HCI), Hawaii, July 2023.',
    year: 2024,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/behavior-aware-ai.png',
  },
  {
    id: 'pub-ai-pilot-cockpit',
    title: 'AI Pilot in the Cockpit: An Investigation of Public Acceptance',
    url: 'https://www.tandfonline.com/doi/full/10.1080/10447318.2024.2301856',
    authors: 'Shan Gao, **Zhuoran Lu**, Hao Luan, Ming Yin, and Lei Wang.',
    venue: 'IJHCI',
    venueFull: 'International Journal of Human–Computer Interaction (IJHCI), 2024.',
    year: 2024,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/ai-pilot-cockpit.svg',
  },
  {
    id: 'pub-devils-advocate',
    title: "Enhancing AI-Assisted Group Decision Making through LLM-Powered Devil's Advocate",
    url: 'https://dl.acm.org/doi/10.1145/3640543.3645199',
    authors: 'Chun-Wei Chiang, **Zhuoran Lu**, Zhuoyan Li, and Ming Yin.',
    venue: 'IUI',
    venueFull:
      'The 29th ACM Conference on Intelligent User Interface (IUI), Greenville, March 2024.',
    year: 2024,
    focus: ['social'],
    goal: ['designing'],
    thumb: '/images/papers/devils-advocate.png',
  },
  {
    id: 'pub-decoding-ai-nudge',
    title:
      "Decoding AI's Nudge: A Unified Framework to Predict Human Behavior in AI-assisted Decision Making",
    url: 'https://doi.org/10.1609/aaai.v38i9.28872',
    authors: 'Zhuoyan Li, **Zhuoran Lu**, and Ming Yin.',
    venue: 'AAAI',
    venueFull: 'The 38th Conference on Artificial Intelligence (AAAI), Vancouver, February 2024.',
    year: 2024,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/decoding-ai-nudge.png',
  },
  {
    id: 'pub-synthetic-data-generation',
    title:
      'Synthetic Data Generation with Large Language Models for Text Classification: Potential and Limitations',
    url: 'https://aclanthology.org/2023.emnlp-main.647/',
    authors: 'Zhuoyan Li, Hangxiao Zhu, **Zhuoran Lu**, and Ming Yin.',
    venue: 'EMNLP',
    venueFull:
      'The 2023 Conference on Empirical Methods in Natural Language Processing (EMNLP), Singapore, December 2023.',
    year: 2023,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/synthetic-data-generation.png',
  },
  {
    id: 'pub-strategic-adversarial-attacks',
    title:
      'Strategic Adversarial Attacks in AI-assisted Decision Making to Reduce Human Trust and Reliance',
    url: 'https://www.ijcai.org/proceedings/2023/337',
    authors: '**Zhuoran Lu**\\*, Zhuoyan Li\\*, Chun-Wei Chiang, and Ming Yin.',
    venue: 'IJCAI',
    venueFull:
      'The 32nd International Joint Conference on Artificial Intelligence (IJCAI), Macao, August 2023.',
    year: 2023,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/strategic-adversarial-attacks.png',
  },
  {
    id: 'pub-two-heads',
    title:
      'Are Two Heads Better Than One in AI-Assisted Decision Making? Comparing the Behavior and Performance of Groups and Individuals in Human-AI Collaborative Recidivism Risk Assessment',
    url: 'https://dl.acm.org/doi/10.1145/3544548.3581015',
    authors: 'Chun-Wei Chiang, **Zhuoran Lu**, Zhuoyan Li, and Ming Yin.',
    venue: 'CHI',
    venueFull:
      'The 41st ACM Conference on Human Factors in Computing Systems (CHI), Hamburg, May 2023.',
    year: 2023,
    focus: ['social'],
    goal: ['understanding'],
    thumb: '/images/papers/two-heads.png',
  },
  {
    id: 'pub-modeling-human-trust',
    title: 'Modeling Human Trust and Reliance in AI-assisted Decision Making: A Markovian Approach',
    url: 'https://doi.org/10.1609/aaai.v37i5.25748',
    authors: '**Zhuoran Lu**\\*, Zhuoyan Li\\*, and Ming Yin.',
    venue: 'AAAI',
    venueFull:
      'The 37th Conference on Artificial Intelligence (AAAI), Washington, D.C., February 2023.',
    year: 2023,
    focus: ['cognition'],
    goal: ['understanding'],
    award: 'Oral Presentation',
    thumb: '/images/papers/modeling-human-trust.png',
  },
  {
    id: 'pub-credibility-indicators-detection',
    title:
      'The Effects of AI-based Credibility Indicators on the Detection and Spread of Misinformation under Social Influence',
    url: 'https://dl.acm.org/doi/10.1145/3555562',
    authors: '**Zhuoran Lu**, Patrick Li, Weilong Wang, and Ming Yin.',
    venue: 'CSCW',
    venueFull:
      'The 25th ACM Conference on Computer-Supported Cooperative Work and Social Computing (CSCW), Online, November 2022.',
    year: 2022,
    focus: ['social'],
    goal: ['understanding'],
    award: 'Best Paper Award',
    thumb: '/images/papers/credibility-indicators-detection.png',
  },
  {
    id: 'pub-biased-language',
    title:
      'Towards Better Detection of Biased Language with Scarce, Noisy, and Biased Annotations',
    url: 'https://dl.acm.org/doi/10.1145/3514094.3534142',
    authors: '**Zhuoran Lu**\\*, Zhuoyan Li\\*, and Ming Yin.',
    venue: 'AIES',
    venueFull:
      'The 5th AAAI/ACM Conference on Artificial Intelligence, Ethics, and Society (AIES), Online, August 2022.',
    year: 2022,
    focus: ['cognition'],
    goal: ['designing'],
    thumb: '/images/papers/biased-language.png',
  },
  {
    id: 'pub-will-you-accept',
    title:
      'Will You Accept the AI Recommendation? Predicting Human Behavior in AI-Assisted Decision Making',
    url: 'https://doi.org/10.1145/3485447.3512240',
    authors: '**Zhuoran Lu**\\*, Xinru Wang\\*, and Ming Yin',
    venue: 'WWW',
    venueFull: 'The 31st ACM Web Conference (WWW), Online, April 2022.',
    year: 2022,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/will-you-accept.png',
  },
  {
    id: 'pub-human-reliance-ml',
    title:
      'Human Reliance on Machine Learning Models When Performance Feedback is Limited: Heuristics and Risks',
    url: 'https://dl.acm.org/doi/10.1145/3411764.3445562',
    authors: '**Zhuoran Lu** and Ming Yin.',
    venue: 'CHI',
    venueFull:
      'The 39th ACM Conference on Human Factors in Computing Systems (CHI), Online, May 2021.',
    year: 2021,
    focus: ['cognition'],
    goal: ['understanding'],
    thumb: '/images/papers/human-reliance-ml.jpg',
  },
]
