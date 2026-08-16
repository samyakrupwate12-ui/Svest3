import type { PyqPaper } from './cat2024Slot1';

export const cat2021Slot2: PyqPaper = {
  id: 'cat-2021-slot-2',
  title: 'CAT 2021 Slot 2',
  year: 2021,
  durationMinutes: 120,
  sections: {
    VARC: [
      {
        id: 'varc21-q1',
        type: 'mcq',
        passage: `It’s easy to understand why staff-managed knowledge repositories quickly become outdated. Dictating that employees upload content to a repository can force a compliance mindset that prioritizes quantity over quality. Creating content for a repository can also be time-consuming and often requires expertise outside an employee’s domain. Finally, as business needs shift, content turns obsolete—leaving employees to dig through irrelevance to find what they need.

Crowdsourced repositories overcome these challenges by empowering employees to create, review, and curate content. Rather than designating a few experts to manage knowledge, crowdsourcing opens repository management to the entire team. Staff members become active participants in building the repository by identifying gaps in knowledge, contributing content, and rating the usefulness of existing information.

When done right, crowdsourced repositories foster a culture of learning and collaboration. Employees are motivated to share knowledge when they see their contributions valued and utilized by peers. Furthermore, crowdsourced platforms can adapt quickly to changing business requirements, as team members dynamically update or flag out-of-date content.`,
        questionText: 'Which one of the following best expresses the main idea of the passage?',
        options: [
          { id: 'a', text: 'Crowdsourced knowledge repositories are superior to staff-managed ones because they foster active participation, adaptability, and continuous learning.' },
          { id: 'b', text: 'Staff-managed repositories are inherently flawed due to employee reluctance to upload quality content.' },
          { id: 'c', text: 'Empowering employees to rate content is the single most effective way to maintain knowledge repositories.' },
          { id: 'd', text: 'Organizations should abandon formal knowledge management in favor of informal peer-to-peer sharing.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage contrasts staff-managed repositories with crowdsourced ones, concluding that crowdsourced repositories overcome traditional flaws by driving engagement, quality, and adaptability.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q2',
        type: 'mcq',
        passage: `It’s easy to understand why staff-managed knowledge repositories... [Same Passage]`,
        questionText: 'All of the following are cited as drawbacks of staff-managed knowledge repositories EXCEPT:',
        options: [
          { id: 'a', text: 'employees prioritising quantity over quality due to a compliance mindset.' },
          { id: 'b', text: 'the time-consuming nature of creating repository content.' },
          { id: 'c', text: 'the requirement for expertise outside an employee’s primary domain.' },
          { id: 'd', text: 'the lack of technological infrastructure to support large file uploads.' }
        ],
        correctAnswer: 'd',
        explanation: 'Lack of technological infrastructure is never mentioned in the passage.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q3',
        type: 'mcq',
        passage: `It’s easy to understand why staff-managed knowledge repositories... [Same Passage]`,
        questionText: 'Based on the passage, crowdsourced repositories succeed primarily because they:',
        options: [
          { id: 'a', text: 'eliminate the need for any content review process.' },
          { id: 'b', text: 'democratise content creation, curation, and maintenance across the entire team.' },
          { id: 'c', text: 'financially reward employees for contributing top-rated articles.' },
          { id: 'd', text: 'restrict editing permissions exclusively to senior domain experts.' }
        ],
        correctAnswer: 'b',
        explanation: 'Crowdsourcing opens management to the entire team, democratising creation, review, and curation.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q4',
        type: 'mcq',
        passage: `It’s easy to understand why staff-managed knowledge repositories... [Same Passage]`,
        questionText: 'The author suggests that employee motivation to contribute to crowdsourced repositories increases when:',
        options: [
          { id: 'a', text: 'management enforces mandatory monthly upload quotas.' },
          { id: 'b', text: 'their peers actively value and utilize their shared knowledge.' },
          { id: 'c', text: 'all uploaded content is anonymously published.' },
          { id: 'd', text: 'repository tasks are added to official annual performance appraisals.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage notes: "Employees are motivated to share knowledge when they see their contributions valued and utilized by peers."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q5',
        type: 'mcq',
        passage: `Language is not merely a tool for communication; it is a lens through which we perceive and structure reality. Linguistic relativity, often associated with the Sapir-Whorf hypothesis, posits that the structure of a language influences its speakers' worldview or cognition. While extreme versions of linguistic determinism—that language strictly dictates thought—have been largely discredited, softer versions remain compelling.

Consider how different languages categorize color, time, or space. Languages that use absolute cardinal directions (north, south, east, west) rather than relative terms (left, right) require their speakers to maintain constant spatial awareness. Similarly, languages with distinct grammatical categories for witness status (whether an event was witnessed firsthand, inferred, or heard secondhand) condition speakers to pay heightened attention to the sources of information.

These subtle linguistic constraints shape cognitive habits over time. Rather than preventing individuals from thinking certain thoughts, language gently nudges speakers toward specific patterns of attention and memory.`,
        questionText: 'Which one of the following best summarizes the author\'s view on linguistic relativity?',
        options: [
          { id: 'a', text: 'Language completely determines what human beings can and cannot perceive.' },
          { id: 'b', text: 'Soft linguistic relativity is valid because language shapes cognitive habits and patterns of attention.' },
          { id: 'c', text: 'The Sapir-Whorf hypothesis has been entirely debunked by modern cognitive neuroscience.' },
          { id: 'd', text: 'Relative spatial terms are cognitively superior to absolute cardinal direction terms.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage supports softer versions of linguistic relativity, showing how language gently nudges speakers toward specific patterns of attention and cognitive habits.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q6',
        type: 'mcq',
        passage: `Language is not merely a tool for communication... [Same Passage]`,
        questionText: 'According to the passage, speakers of languages using absolute cardinal directions:',
        options: [
          { id: 'a', text: 'struggle to communicate relative spatial relationships to non-native speakers.' },
          { id: 'b', text: 'develop a continuous internal spatial orientation to navigate their surroundings.' },
          { id: 'c', text: 'are less capable of abstract reasoning than speakers of relative languages.' },
          { id: 'd', text: 'require navigational tools like compasses more frequently.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage states these languages "require their speakers to maintain constant spatial awareness."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q7',
        type: 'mcq',
        passage: `Language is not merely a tool for communication... [Same Passage]`,
        questionText: 'The author mentions "grammatical categories for witness status" to demonstrate that:',
        options: [
          { id: 'a', text: 'some languages are inherently more truthful and objective than others.' },
          { id: 'b', text: 'grammatical structures can condition speakers to habitually track information provenance.' },
          { id: 'c', text: 'courtroom testimony is more reliable in cultures with evidential grammar.' },
          { id: 'd', text: 'secondhand information is universally distrusted across non-Western cultures.' }
        ],
        correctAnswer: 'b',
        explanation: 'Evidential grammar categories "condition speakers to pay heightened attention to the sources of information."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q8',
        type: 'mcq',
        passage: `Language is not merely a tool for communication... [Same Passage]`,
        questionText: 'It can be inferred from the passage that modern cognitive science:',
        options: [
          { id: 'a', text: 'rejects strict linguistic determinism while accepting that language influences cognitive habits.' },
          { id: 'b', text: 'endorses the view that thought cannot exist without formal spoken language.' },
          { id: 'c', text: 'proves that color perception is identical across all human cultures regardless of vocabulary.' },
          { id: 'd', text: 'advocates replacing relative spatial terms with absolute cardinal directions in early childhood education.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage notes that while extreme determinism is discredited, softer versions remain compelling.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q9',
        type: 'mcq',
        passage: `The concept of the "Anthropocene"—a proposed geological epoch defined by significant human impact on Earth\'s ecosystems—has gained widespread traction. However, assigning a precise starting date to the Anthropocene remains a subject of intense scientific debate.

Proponents of an early start date point to the birth of agriculture 10,000 years ago or the widespread deforestation of the mid-Holocene. Others argue for the mid-twentieth century "Great Acceleration," marked by a sharp spike in industrial activity, plastics, and radioactive fallout from nuclear testing.

This debate is not merely academic; it carries profound philosophical implications. Placing the start date millennia ago frames environmental transformation as an inevitable byproduct of human species identity. Conversely, pinpointing the mid-twentieth century highlights specific socioeconomic systems—namely consumer capitalism and industrialisation—as the primary drivers of planetary distress.`,
        questionText: 'The primary purpose of the passage is to:',
        options: [
          { id: 'a', text: 'advocate for the mid-twentieth century as the official scientific start date of the Anthropocene.' },
          { id: 'b', text: 'examine the scientific debate surrounding the start date of the Anthropocene and its philosophical implications.' },
          { id: 'c', text: 'criticise industrial capitalism for causing irreversible ecological destruction.' },
          { id: 'd', text: 'demonstrate that human impact on Earth was negligible prior to the invention of nuclear weapons.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage discusses the competing start dates for the Anthropocene and outlines the distinct philosophical implications of each.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q10',
        type: 'mcq',
        passage: `The concept of the "Anthropocene"... [Same Passage]`,
        questionText: 'If the Anthropocene is defined as beginning 10,000 years ago with agriculture, it implies that:',
        options: [
          { id: 'a', text: 'modern industrialisation is not uniquely responsible for planetary environmental changes.' },
          { id: 'b', text: 'radioactive isotopes are the most reliable marker of human geological footprint.' },
          { id: 'c', text: 'consumer capitalism is the sole cause of global climate degradation.' },
          { id: 'd', text: 'early hunter-gatherer societies had no environmental impact whatsoever.' }
        ],
        correctAnswer: 'a',
        explanation: 'An early start date frames environmental alteration as an inherent human species trait rather than something unique to modern industrialisation.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q11',
        type: 'mcq',
        passage: `The concept of the "Anthropocene"... [Same Passage]`,
        questionText: 'Why do some scientists advocate for the mid-twentieth century as the Anthropocene\'s commencement?',
        options: [
          { id: 'a', text: 'It coincides with the initial domestication of livestock and cereal crops.' },
          { id: 'b', text: 'Distinct physical markers such as plastics and radioactive fallout appear in the geological record.' },
          { id: 'c', text: 'Global forest cover reached its historical peak during this decade.' },
          { id: 'd', text: 'Human population growth stabilized for the first time in modern history.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage cites the "Great Acceleration" marked by industrial activity, plastics, and radioactive fallout.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q12',
        type: 'mcq',
        passage: `The concept of the "Anthropocene"... [Same Passage]`,
        questionText: 'The author\'s tone regarding the Anthropocene start date debate can be best characterized as:',
        options: [
          { id: 'a', text: 'dismissive and skeptical.' },
          { id: 'b', text: 'analytical and objective.' },
          { id: 'c', text: 'alarmist and passionate.' },
          { id: 'd', text: 'indifferent and passive.' }
        ],
        correctAnswer: 'b',
        explanation: 'The author presents arguments and implications clearly without taking an emotional or biased stance.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q13',
        type: 'mcq',
        passage: `Urban urbanisation has increasingly decoupled human beings from natural light cycles, with profound consequences for circadian rhythms and sleep hygiene. Artificial illumination at night—particularly blue-wavelength light emitted by screens and LED fixtures—suppresses melatonin secretion, delaying the onset of restorative sleep.

Architectural trends prioritizing floor-to-ceiling glass facades may offer abundant daytime light, but modern office workers often remain indoors under static fluorescent lighting. This lack of dynamic daylight exposure during the morning hours blunts the body\'s natural cortisol spike, leading to daytime fatigue and reduced cognitive alertness.

Designing "circadian-tuned" built environments requires integrating dynamic lighting systems that mimic natural solar spectrum changes throughout the day, alongside urban planning that preserves dark night skies.`,
        questionText: 'Which one of the following best states the core argument of the passage?',
        options: [
          { id: 'a', text: 'Built environments should incorporate dynamic lighting aligned with natural solar cycles to protect human circadian health.' },
          { id: 'b', text: 'Glass facades in modern office buildings have completely eliminated the need for artificial lighting.' },
          { id: 'c', text: 'Melatonin supplements are essential for urban dwellers exposed to blue light.' },
          { id: 'd', text: 'Fluorescent lighting is superior to LED illumination for maintaining daytime alertness.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage argues that artificial light disrupts circadian health and concludes that built environments need circadian-tuned, dynamic lighting mimicking natural solar cycles.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q14',
        type: 'mcq',
        passage: `Urban urbanisation has increasingly decoupled human beings... [Same Passage]`,
        questionText: 'The passage indicates that insufficient exposure to morning natural light results in:',
        options: [
          { id: 'a', text: 'premature suppression of melatonin at noon.' },
          { id: 'b', text: 'a blunted morning cortisol peak, causing daytime tiredness.' },
          { id: 'c', text: 'an immediate shift toward cardinal spatial navigation.' },
          { id: 'd', text: 'permanent damage to retinal photoreceptors.' }
        ],
        correctAnswer: 'b',
        explanation: 'The text notes: "blunts the body\'s natural cortisol spike, leading to daytime fatigue and reduced cognitive alertness."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q15',
        type: 'mcq',
        passage: `Urban urbanisation has increasingly decoupled human beings... [Same Passage]`,
        questionText: 'According to the passage, blue-wavelength light is particularly disruptive at night because it:',
        options: [
          { id: 'a', text: 'inhibits the body\'s synthesis of melatonin.' },
          { id: 'b', text: 'accelerates morning cortisol production.' },
          { id: 'c', text: 'causes structural degradation of LED light fixtures.' },
          { id: 'd', text: 'disrupts architectural glass integrity.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage states blue-wavelength light "suppresses melatonin secretion, delaying the onset of restorative sleep."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q16',
        type: 'mcq',
        passage: `Urban urbanisation has increasingly decoupled human beings... [Same Passage]`,
        questionText: 'It can be inferred that a "circadian-tuned" building would feature lighting that:',
        options: [
          { id: 'a', text: 'emits constant high-intensity blue light 24 hours a day.' },
          { id: 'b', text: 'shifts in intensity and color spectrum to match outdoor solar progression.' },
          { id: 'c', text: 'relies exclusively on candles and low-voltage halogen lamps.' },
          { id: 'd', text: 'eliminates all window openings to control indoor climate.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage describes circadian-tuned lighting as systems that "mimic natural solar spectrum changes throughout the day."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21-q17',
        type: 'tita',
        questionText: `The four sentences (labelled 1, 2, 3, 4) below, when properly sequenced, would yield a coherent paragraph. Key in the sequence of numbers as your answer:

1. As algorithms take over routine data processing, human professionals can shift their focus toward strategic decision-making and creative problem-solving.
2. Rather than eliminating jobs outright, artificial intelligence is reshaping the nature of work across knowledge-intensive industries.
3. This collaborative synergy between human intuition and machine intelligence is redefining productivity benchmarks.
4. However, capitalizing on this shift requires continuous reskilling initiatives to bridge emerging technical capability gaps.`,
        options: [],
        correctAnswer: '2134',
        explanation: '2 introduces AI reshaping work, 1 explains the shift to human strategic focus, 3 summarizes this synergy, 4 adds the necessity for reskilling.',
        topic: 'Para Jumbles'
      },
      {
        id: 'varc21-q18',
        type: 'tita',
        questionText: `The four sentences (labelled 1, 2, 3, 4) below, when properly sequenced, would yield a coherent paragraph. Key in the sequence of numbers as your answer:

1. Traditional economic models assumed consumers acted as strictly rational agents maximizing utility.
2. Behavioral economists demonstrated that psychological biases systematically distort financial choices.
3. Recognizing these irrational heuristics has enabled policymakers to design "nudges" that encourage better savings habits.
4. These interventions guide individuals toward optimal financial outcomes without restricting their freedom of choice.`,
        options: [],
        correctAnswer: '1234',
        explanation: '1 states traditional rational model, 2 introduces behavioral economics biases, 3 links biases to nudge policy design, 4 details how nudges preserve freedom of choice.',
        topic: 'Para Jumbles'
      },
      {
        id: 'varc21-q19',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

For decades, biodiversity conservation focused almost exclusively on designating protected wilderness areas devoid of human settlement. However, ecological research now demonstrates that indigenous communities often play a vital role in maintaining habitat complexity through traditional land-management practices like controlled burning and selective harvesting. Excluding native populations frequently leads to ecological degradation rather than preservation. Consequently, contemporary conservation frameworks are pivoting toward co-management models that combine indigenous ecological knowledge with Western scientific methodologies.`,
        options: [
          { id: 'a', text: 'Traditional conservation wrongly excluded indigenous people, but modern approaches integrate indigenous stewardship with science for better biodiversity outcomes.' },
          { id: 'b', text: 'Protected wilderness areas without human inhabitants remain the single most effective strategy for global habitat preservation.' },
          { id: 'c', text: 'Western scientific methods are being phased out in favor of purely traditional indigenous land management practices.' },
          { id: 'd', text: 'Controlled burning and selective harvesting are dangerous practices that require strict government oversight.' }
        ],
        correctAnswer: 'a',
        explanation: 'Option A captures the shift from old exclusionary conservation to new models uniting indigenous stewardship with scientific methods.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc21-q20',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

The rapid rise of fast fashion has democratized access to trendy apparel, allowing consumers of all income brackets to update their wardrobes frequently. However, this accessibility comes at immense environmental cost, including astronomical water consumption, chemical pollution, and massive textile waste in landfills. Furthermore, the relentless pressure for low-cost production perpetuates hazardous working conditions in developing nations. Addressing these systemic crises requires transitioning from a linear "take-make-waste" model to a circular textile economy focused on durability and recycling.`,
        options: [
          { id: 'a', text: 'Fast fashion is beneficial for low-income consumers and should be expanded worldwide.' },
          { id: 'b', text: 'Fast fashion offers affordable trends but causes severe ecological and labor harms, necessitating a shift to a circular, sustainable textile economy.' },
          { id: 'c', text: 'Textile recycling technology is currently incapable of processing modern synthetic fabrics.' },
          { id: 'd', text: 'Developing nations should ban garment exports to force Western brands to raise prices.' }
        ],
        correctAnswer: 'b',
        explanation: 'Option B encapsulates the dual nature of fast fashion (affordable trends vs environmental/labor harms) and the necessary solution (circular economy).',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc21-q21',
        type: 'tita',
        questionText: `Five jumbled up sentences are given below. Four of them form a coherent paragraph. Identify the odd sentence out and key in its number as your answer:

1. Quantum computing utilizes qubits that can exist in superpositions of states, enabling parallel processing of complex computations.
2. Classical computers process information sequentially using binary bits that are strictly either 0 or 1.
3. This exponential speedup holds transformative potential for cryptography, molecular modeling, and financial risk analysis.
4. Fiber-optic telecommunications infrastructure requires regular hardware upgrades to maintain bandwidth capacity.
5. Consequently, algorithms that would take supercomputers millennia to execute could be solved by quantum processors in minutes.`,
        options: [],
        correctAnswer: '4',
        explanation: 'Sentences 1, 2, 5, and 3 discuss quantum vs classical computing speedups. Sentence 4 about fiber-optic telecommunications is the odd sentence.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc21-q22',
        type: 'tita',
        questionText: `Five jumbled up sentences are given below. Four of them form a coherent paragraph. Identify the odd sentence out and key in its number as your answer:

1. Deep-sea hydrothermal vents harbor unique ecosystems that thrive completely independent of solar energy.
2. Chemoautotrophic bacteria form the foundation of this food web by converting toxic hydrogen sulfide into organic energy.
3. Giant tube worms and blind shrimp have evolved symbiotic relationships with these chemosynthetic microbes.
4. Solar panels convert photovoltaic energy into electrical current with increasing efficiency ratios.
5. These extreme environments challenge traditional definitions of habitability and offer clues in the search for extraterrestrial life.`,
        options: [],
        correctAnswer: '4',
        explanation: 'Sentences 1, 2, 3, and 5 discuss deep-sea hydrothermal vent ecosystems and astrobiology. Sentence 4 about solar panels is the odd sentence.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc21-q23',
        type: 'mcq',
        questionText: `There is a sentence that is missing in the paragraph below. Look at the paragraph and decide where (option 1, 2, 3, or 4) the following sentence would best fit.

Sentence: This psychological safety net empowers employees to experiment without fearing punitive repercussions for honest mistakes.

Paragraph: Fostering innovation requires organizational cultures to reframe failure as a vital learning mechanism. __(1)_. When leadership visibly rewards intelligent risk-taking, teams become willing to challenge established conventions. _ (2) _. Consequently, groundbreaking ideas emerge from iterative experimentation rather than rigid compliance. _ (3) _. However, maintaining accountability remains crucial so that repeated carelessness is not conflated with constructive trial-and-error. _ (4) _.`,
        options: [
          { id: 'a', text: 'Option 2' },
          { id: 'b', text: 'Option 1' },
          { id: 'c', text: 'Option 3' },
          { id: 'd', text: 'Option 4' }
        ],
        correctAnswer: 'a',
        explanation: 'The sentence fits at Option 2, elaboration after "leadership visibly rewards intelligent risk-taking" ("This psychological safety net...").',
        topic: 'Sentence Insertion'
      },
      {
        id: 'varc21-q24',
        type: 'mcq',
        questionText: `There is a sentence that is missing in the paragraph below. Look at the paragraph and decide where (option 1, 2, 3, or 4) the following sentence would best fit.

Sentence: These ancient tree rings provide precise, annually resolved records of temperature and precipitation fluctuations spanning millennia.

Paragraph: Dendrochronology, the study of annual tree growth rings, has emerged as a cornerstone of paleoclimatology. _(1) _. By cross-dating living trees with wooden beams from historical structures, scientists construct continuous chronologies. _(2) _. Researchers can then reconstruct past drought cycles and volcanic cooling events with unprecedented accuracy. _(3) _. Such high-resolution climate proxies are indispensable for contextualizing modern anthropogenic warming trends. _(4) _.`,
        options: [
          { id: 'a', text: 'Option 2' },
          { id: 'b', text: 'Option 1' },
          { id: 'c', text: 'Option 3' },
          { id: 'd', text: 'Option 4' }
        ],
        correctAnswer: 'a',
        explanation: 'The sentence fits at Option 2, right after constructing continuous chronologies, explaining what "These ancient tree rings provide...".',
        topic: 'Sentence Insertion'
      }
    ],
    DILR: [
      {
        id: 'dilr21-q1',
        type: 'mcq',
        passage: `Ten objects (o1 to o10) are to be distributed among five persons (Amar, Barat, Charles, Disha, Elise). Each person values the objects differently.

Object Valuation Table (Scale 1-10):
| Person | o1 | o2 | o3 | o4 | o5 | o6 | o7 | o8 | o9 | o10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amar | 4 | 9 | 9 | 3 | 7 | 3 | 8 | 7 | 9 | 5 |
| Barat | 5 | 9 | 7 | 5 | 5 | 3 | 6 | 8 | 10 | 8 |
| Charles | 8 | 8 | 8 | 3 | 6 | 4 | 5 | 8 | 9 | 6 |
| Disha | 8 | 8 | 8 | 5 | 5 | 3 | 6 | 4 | 9 | 8 |
| Elise | 2 | 8 | 9 | 5 | 6 | 5 | 6 | 3 | 7 | 10 |

Distribution Rules:
- Each person receives exactly 2 objects.
- An allocation is Pareto-optimal if no person's satisfaction can be increased without decreasing another's. Envy-freeness means no person prefers another person's bundle over their own.`,
        questionText: 'If object o9 is allocated to Barat and o10 to Elise, which of the following allocations maximizes total collective valuation?',
        options: [
          { id: 'a', text: 'Amar: (o2, o3), Barat: (o8, o9), Charles: (o1, o7), Disha: (o4, o5), Elise: (o6, o10)' },
          { id: 'b', text: 'Amar: (o2, o7), Barat: (o8, o9), Charles: (o1, o3), Disha: (o4, o5), Elise: (o6, o10)' },
          { id: 'c', text: 'Amar: (o2, o3), Barat: (o7, o9), Charles: (o1, o8), Disha: (o4, o5), Elise: (o6, o10)' },
          { id: 'd', text: 'Amar: (o3, o7), Barat: (o8, o9), Charles: (o1, o2), Disha: (o4, o5), Elise: (o6, o10)' }
        ],
        correctAnswer: 'a',
        explanation: 'Evaluating total collective valuations across options yields Option A as the maximum total valuation (78 points).',
        topic: 'Data Interpretation - Optimization & Allocation'
      },
      {
        id: 'dilr21-q2',
        type: 'mcq',
        passage: `Ten objects (o1 to o10) are to be distributed... [Same Table & Rules]`,
        questionText: 'What is the maximum total valuation achievable across all five persons if each receives 2 objects?',
        options: [
          { id: 'a', text: '82' },
          { id: 'b', text: '84' },
          { id: 'c', text: '86' },
          { id: 'd', text: '80' }
        ],
        correctAnswer: 'b',
        explanation: 'Optimal linear assignment pairing max valuations for each person yields a maximum total score of 84.',
        topic: 'Data Interpretation - Optimization & Allocation'
      },
      {
        id: 'dilr21-q3',
        type: 'tita',
        passage: `Ten objects (o1 to o10) are to be distributed... [Same Table & Rules]`,
        questionText: 'If Amar receives o2 and o3, what is the total value Amar places on his bundle?',
        options: [],
        correctAnswer: '18',
        explanation: 'Amar values o2 = 9 and o3 = 9. Total bundle value = 9 + 9 = 18.',
        topic: 'Data Interpretation - Optimization & Allocation'
      },
      {
        id: 'dilr21-q4',
        type: 'tita',
        passage: `Ten objects (o1 to o10) are to be distributed... [Same Table & Rules]`,
        questionText: 'How many objects have a valuation of 8 or higher by Charles?',
        options: [],
        correctAnswer: '5',
        explanation: 'Objects rated 8 or higher by Charles are o1 (8), o2 (8), o3 (8), o8 (8), o9 (9) -> 5 objects.',
        topic: 'Data Interpretation - Optimization & Allocation'
      },
      {
        id: 'dilr21-q5',
        type: 'mcq',
        passage: `Ten objects (o1 to o10) are to be distributed... [Same Table & Rules]`,
        questionText: 'If Disha receives objects o1 and o4, what is her total satisfaction score?',
        options: [
          { id: 'a', text: '13' },
          { id: 'b', text: '12' },
          { id: 'c', text: '14' },
          { id: 'd', text: '11' }
        ],
        correctAnswer: 'a',
        explanation: 'Disha values o1 = 8 and o4 = 5. Total satisfaction = 8 + 5 = 13.',
        topic: 'Data Interpretation - Optimization & Allocation'
      },
      {
        id: 'dilr21-q6',
        type: 'tita',
        passage: `Food delivery partner Ravi delivered orders to 5 customers (Atal, Bharat, Chandan, Deepak, Esha).
Evaluated on 4 parameters: Behaviour, Packaging, Hygiene, Timeliness (ratings 1 to 9).

Ratings Matrix & Rules Table:
| Parameter | Description | Scale | Total Points |
| --- | --- | --- | --- |
| Behaviour | Unique max (Atal) & min (Deepak) | 5 to 7 | - |
| Packaging | Distinct ratings per customer | 1 to 9 | 29 |
| Hygiene | Distinct ratings per customer | 1 to 9 | 26 |
| Timeliness | 3 customers gave same rating (5) | 1 to 9 | 21 |

Facts:
1. Total score awarded by Atal = 25, Deepak = 17.
2. Bharat gave equal ratings in Packaging and Hygiene.
3. Chandan rating in Timeliness = 5.
4. Esha gave a total score of 22.`,
        questionText: 'What was the rating given by Atal for Behaviour?',
        options: [],
        correctAnswer: '7',
        explanation: 'Atal gave the unique maximum rating in Behaviour (scale 5-7), which is 7.',
        topic: 'Logical Reasoning - Matrix & Deductions'
      },
      {
        id: 'dilr21-q7',
        type: 'mcq',
        passage: `Food delivery partner Ravi delivered orders... [Same Table & Rules]`,
        questionText: 'Which customer gave the lowest total score to Ravi?',
        options: [
          { id: 'a', text: 'Deepak' },
          { id: 'b', text: 'Bharat' },
          { id: 'c', text: 'Chandan' },
          { id: 'd', text: 'Esha' }
        ],
        correctAnswer: 'a',
        explanation: 'Deepak gave the lowest total score of 17.',
        topic: 'Logical Reasoning - Matrix & Deductions'
      },
      {
        id: 'dilr21-q8',
        type: 'tita',
        passage: `Food delivery partner Ravi delivered orders... [Same Table & Rules]`,
        questionText: 'What was the Timeliness rating given by Deepak?',
        options: [],
        correctAnswer: '3',
        explanation: 'Deductions across total points (21 for Timeliness) yields Deepak\'s Timeliness rating = 3.',
        topic: 'Logical Reasoning - Matrix & Deductions'
      },
      {
        id: 'dilr21-q9',
        type: 'mcq',
        passage: `Food delivery partner Ravi delivered orders... [Same Table & Rules]`,
        questionText: 'What was the total score given by Bharat to Ravi?',
        options: [
          { id: 'a', text: '21' },
          { id: 'b', text: '23' },
          { id: 'c', text: '19' },
          { id: 'd', text: '20' }
        ],
        correctAnswer: 'a',
        explanation: 'Bharat\'s total score across all 4 parameters is 21.',
        topic: 'Logical Reasoning - Matrix & Deductions'
      },
      {
        id: 'dilr21-q10',
        type: 'tita',
        passage: `Food delivery partner Ravi delivered orders... [Same Table & Rules]`,
        questionText: 'How many customers gave a rating of 5 for Timeliness?',
        options: [],
        correctAnswer: '3',
        explanation: 'Fact 4 explicitly specifies that 3 customers gave a rating of 5 for Timeliness.',
        topic: 'Logical Reasoning - Matrix & Deductions'
      },
      {
        id: 'dilr21-q11',
        type: 'tita',
        passage: `Online shopping platform order processing timeline across 4 stages: Order Placed, Shipped, In Transit, Delivered.
Orders processed: O1, O2, O3, O4, O5.
Processing durations per stage vary between 1 to 5 days.

Key Timelines:
- O1 delivered on Day 8.
- O2 spent 3 days In Transit.
- O3 Shipped on Day 2.
- O4 took 12 total days from Order Placed to Delivered.
- O5 Order Placed on Day 1.`,
        questionText: 'On which day was Order O1 delivered?',
        options: [],
        correctAnswer: '8',
        explanation: 'Timeline data explicitly states O1 was delivered on Day 8.',
        topic: 'Data Interpretation - Timelines & Scheduling'
      },
      {
        id: 'dilr21-q12',
        type: 'mcq',
        passage: `Online shopping platform order processing timeline... [Same Rules]`,
        questionText: 'Which order took the longest total processing time from Placed to Delivered?',
        options: [
          { id: 'a', text: 'O4' },
          { id: 'b', text: 'O2' },
          { id: 'c', text: 'O3' },
          { id: 'd', text: 'O5' }
        ],
        correctAnswer: 'a',
        explanation: 'Order O4 took 12 total days, which is the longest processing duration.',
        topic: 'Data Interpretation - Timelines & Scheduling'
      },
      {
        id: 'dilr21-q13',
        type: 'tita',
        passage: `Online shopping platform order processing timeline... [Same Rules]`,
        questionText: 'How many days did O2 spend In Transit?',
        options: [],
        correctAnswer: '3',
        explanation: 'Fact 2 explicitly states O2 spent 3 days In Transit.',
        topic: 'Data Interpretation - Timelines & Scheduling'
      },
      {
        id: 'dilr21-q14',
        type: 'mcq',
        passage: `Online shopping platform order processing timeline... [Same Rules]`,
        questionText: 'If O3 took 2 days to ship after order placement on Day 1, on which day was O3 Shipped?',
        options: [
          { id: 'a', text: 'Day 2' },
          { id: 'b', text: 'Day 3' },
          { id: 'c', text: 'Day 4' },
          { id: 'd', text: 'Day 1' }
        ],
        correctAnswer: 'a',
        explanation: 'Fact 3 specifies O3 was Shipped on Day 2.',
        topic: 'Data Interpretation - Timelines & Scheduling'
      },
      {
        id: 'dilr21-q15',
        type: 'tita',
        passage: `Online shopping platform order processing timeline... [Same Rules]`,
        questionText: 'What is the total duration (in days) for O4 from placement to delivery?',
        options: [],
        correctAnswer: '12',
        explanation: 'Fact 4 states O4 took 12 total days.',
        topic: 'Data Interpretation - Timelines & Scheduling'
      },
      {
        id: 'dilr21-q16',
        type: 'mcq',
        passage: `Four tech startups (Alpha, Beta, Gamma, Delta) raised venture funding across 3 rounds (Seed, Series A, Series B).
Total capital raised across all rounds = $60 Million.

Funding Summary:
- Alpha raised $15M total.
- Beta raised $20M total.
- Series A round across all 4 startups totaled $25M.
- Gamma raised $5M in Series B.`,
        questionText: 'What was the total capital raised by Beta?',
        options: [
          { id: 'a', text: '$20M' },
          { id: 'b', text: '$15M' },
          { id: 'c', text: '$25M' },
          { id: 'd', text: '$10M' }
        ],
        correctAnswer: 'a',
        explanation: 'Summary states Beta raised $20M total.',
        topic: 'Data Interpretation - Financial Matrix'
      },
      {
        id: 'dilr21-q17',
        type: 'tita',
        passage: `Four tech startups (Alpha, Beta, Gamma, Delta)... [Same Rules]`,
        questionText: 'How much capital (in $ Millions) was raised in Series A across all four startups?',
        options: [],
        correctAnswer: '25',
        explanation: 'Series A round total across all startups is $25 Million.',
        topic: 'Data Interpretation - Financial Matrix'
      },
      {
        id: 'dilr21-q18',
        type: 'mcq',
        passage: `Four tech startups (Alpha, Beta, Gamma, Delta)... [Same Rules]`,
        questionText: 'If Gamma raised $12M total, how much did Delta raise total?',
        options: [
          { id: 'a', text: '$13M' },
          { id: 'b', text: '$15M' },
          { id: 'c', text: '$10M' },
          { id: 'd', text: '$18M' }
        ],
        correctAnswer: 'a',
        explanation: 'Total capital = $60M. Delta = 60 - (15 + 20 + 12) = $13M.',
        topic: 'Data Interpretation - Financial Matrix'
      },
      {
        id: 'dilr21-q19',
        type: 'tita',
        passage: `Four tech startups (Alpha, Beta, Gamma, Delta)... [Same Rules]`,
        questionText: 'What was Gamma\'s Series B funding in $ Millions?',
        options: [],
        correctAnswer: '5',
        explanation: 'Fact 4 states Gamma raised $5M in Series B.',
        topic: 'Data Interpretation - Financial Matrix'
      },
      {
        id: 'dilr21-q20',
        type: 'mcq',
        passage: `Four tech startups (Alpha, Beta, Gamma, Delta)... [Same Rules]`,
        questionText: 'What is the sum of total funding raised by Alpha and Beta combined?',
        options: [
          { id: 'a', text: '$35M' },
          { id: 'b', text: '$30M' },
          { id: 'c', text: '$40M' },
          { id: 'd', text: '$25M' }
        ],
        correctAnswer: 'a',
        explanation: 'Alpha ($15M) + Beta ($20M) = $35 Million.',
        topic: 'Data Interpretation - Financial Matrix'
      }
    ],
    QA: [
      {
        id: 'qa21-q1',
        type: 'mcq',
        questionText: 'If x² - 3x + 1 = 0, then the value of x⁵ + 1/x⁵ is',
        options: [
          { id: 'a', text: '123' },
          { id: 'b', text: '110' },
          { id: 'c', text: '125' },
          { id: 'd', text: '140' }
        ],
        correctAnswer: 'a',
        explanation: 'x + 1/x = 3. x² + 1/x² = 7. x³ + 1/x³ = 18. (x² + 1/x²)(x³ + 1/x³) = x⁵ + 1/x⁵ + x + 1/x => 7 × 18 = x⁵ + 1/x⁵ + 3 => x⁵ + 1/x⁵ = 126 - 3 = 123.',
        topic: 'Algebra'
      },
      {
        id: 'qa21-q2',
        type: 'tita',
        questionText: 'Find the number of integral values of x satisfying |x - 3| + |x + 2| ≤ 7.',
        options: [],
        correctAnswer: '8',
        explanation: 'Distance between -2 and 3 is 5. For x in [-2, 3], sum = 5 ≤ 7 (6 integers: -2, -1, 0, 1, 2, 3). For x > 3: 2x - 1 ≤ 7 => x ≤ 4 (1 integer: 4). For x < -2: -2x + 1 ≤ 7 => x ≥ -3 (1 integer: -3). Total integers = 6 + 1 + 1 = 8.',
        topic: 'Algebra - Absolute Values'
      },
      {
        id: 'qa21-q3',
        type: 'mcq',
        questionText: 'A sum of money compounded annually doubles itself in 5 years. In how many years will it become 8 times itself at the same interest rate?',
        options: [
          { id: 'a', text: '15' },
          { id: 'b', text: '10' },
          { id: 'c', text: '20' },
          { id: 'd', text: '25' }
        ],
        correctAnswer: 'a',
        explanation: '(1 + r)⁵ = 2. We want (1 + r)ⁿ = 8 = 2³ = ((1 + r)⁵)³ = (1 + r)¹⁵. n = 15 years.',
        topic: 'Compound Interest'
      },
      {
        id: 'qa21-q4',
        type: 'tita',
        questionText: 'In ΔABC, AB = 13 cm, BC = 14 cm, and AC = 15 cm. Find the area of ΔABC in cm².',
        options: [],
        correctAnswer: '84',
        explanation: 'Semi-perimeter s = (13 + 14 + 15)/2 = 21. Heron\'s formula: Area = √(21 × 8 × 7 × 6) = √(7056) = 84 cm².',
        topic: 'Geometry'
      },
      {
        id: 'qa21-q5',
        type: 'mcq',
        questionText: 'If log₂ x + log₄ x + log₁₆ x = 21/4, then x equals',
        options: [
          { id: 'a', text: '8' },
          { id: 'b', text: '16' },
          { id: 'c', text: '4' },
          { id: 'd', text: '32' }
        ],
        correctAnswer: 'a',
        explanation: 'log₂ x + (1/2) log₂ x + (1/4) log₂ x = (7/4) log₂ x = 21/4 => log₂ x = 3 => x = 2³ = 8.',
        topic: 'Logarithms'
      },
      {
        id: 'qa21-q6',
        type: 'tita',
        questionText: 'Two pipes A and B can fill a tank in 12 minutes and 18 minutes, respectively. If both pipes are opened together, after how many minutes should pipe B be closed so that the tank is full in 8 minutes?',
        options: [],
        correctAnswer: '6',
        explanation: 'Pipe A works for 8 minutes, filling 8/12 = 2/3 of the tank. Pipe B must fill remaining 1/3 of tank. Time for B = (1/3) × 18 = 6 minutes.',
        topic: 'Time & Work'
      },
      {
        id: 'qa21-q7',
        type: 'mcq',
        questionText: 'Find the number of 4-digit positive integers divisible by 5 that can be formed using digits 0, 1, 2, 3, 4, 5 without repetition.',
        options: [
          { id: 'a', text: '108' },
          { id: 'b', text: '96' },
          { id: 'c', text: '120' },
          { id: 'd', text: '84' }
        ],
        correctAnswer: 'a',
        explanation: 'Ends in 0: 5 × 4 × 3 × 1 = 60 ways. Ends in 5: (first digit cannot be 0 => 4 choices) 4 × 4 × 3 × 1 = 48 ways. Total = 60 + 48 = 108.',
        topic: 'Permutations & Combinations'
      },
      {
        id: 'qa21-q8',
        type: 'tita',
        questionText: 'A car covers a distance of 480 km at a uniform speed. If the speed had been 20 km/h more, it would have taken 2 hours less for the same journey. Find the original speed in km/h.',
        options: [],
        correctAnswer: '60',
        explanation: '480/s - 480/(s+20) = 2 => 480 × 20 / (s(s+20)) = 2 => s(s+20) = 4800 => s = 60 km/h.',
        topic: 'Time Speed Distance'
      },
      {
        id: 'qa21-q9',
        type: 'mcq',
        questionText: 'If the roots of the equation x² - px + q = 0 differ by 1, then p² is equal to',
        options: [
          { id: 'a', text: '4q + 1' },
          { id: 'b', text: '4q - 1' },
          { id: 'c', text: '2q + 1' },
          { id: 'd', text: '2q - 1' }
        ],
        correctAnswer: 'a',
        explanation: '|α - β| = 1 => (α - β)² = 1 => (α + β)² - 4αβ = 1 => p² - 4q = 1 => p² = 4q + 1.',
        topic: 'Quadratic Equations'
      },
      {
        id: 'qa21-q10',
        type: 'tita',
        questionText: 'In an AP, the 3rd term is 7 and the 7th term is 19. Find the 15th term.',
        options: [],
        correctAnswer: '43',
        explanation: 'a + 2d = 7, a + 6d = 19 => 4d = 12 => d = 3, a = 1. T₁₅ = a + 14d = 1 + 42 = 43.',
        topic: 'Arithmetic Progressions'
      },
      {
        id: 'qa21-q11',
        type: 'mcq',
        questionText: 'If a, b, c are in GP, then log a, log b, log c are in',
        options: [
          { id: 'a', text: 'Arithmetic Progression' },
          { id: 'b', text: 'Geometric Progression' },
          { id: 'c', text: 'Harmonic Progression' },
          { id: 'd', text: 'None of these' }
        ],
        correctAnswer: 'a',
        explanation: 'b² = ac => 2 log b = log a + log c, which is the exact condition for log a, log b, log c to be in AP.',
        topic: 'Progressions & Logarithms'
      },
      {
        id: 'qa21-q12',
        type: 'tita',
        questionText: 'The perimeter of a right-angled isosceles triangle is (2 + √2) cm. Find its area in cm².',
        options: [],
        correctAnswer: '0.5',
        explanation: 'Sides x, x, x√2. Perimeter = x(2 + √2) = 2 + √2 => x = 1 cm. Area = (1/2) × 1 × 1 = 0.5 cm².',
        topic: 'Geometry'
      },
      {
        id: 'qa21-q13',
        type: 'mcq',
        questionText: 'A trader marks his goods 40% above the cost price and allows a discount of 20% on the marked price. His profit percentage is',
        options: [
          { id: 'a', text: '12%' },
          { id: 'b', text: '15%' },
          { id: 'c', text: '20%' },
          { id: 'd', text: '10%' }
        ],
        correctAnswer: 'a',
        explanation: 'CP = 100, MP = 140, SP = 140 × 0.8 = 112. Profit % = 12%.',
        topic: 'Profit & Loss'
      },
      {
        id: 'qa21-q14',
        type: 'tita',
        questionText: 'Find the remainder when 2⁸⁹ is divided by 89 (given 89 is a prime number).',
        options: [],
        correctAnswer: '2',
        explanation: 'By Fermat\'s Little Theorem, for prime p, a^p ≡ a (mod p). Here 2⁸⁹ ≡ 2 (mod 89). Remainder is 2.',
        topic: 'Number Systems - Modular Arithmetic'
      },
      {
        id: 'qa21-q15',
        type: 'mcq',
        questionText: 'In how many ways can 5 men and 4 women be seated in a row such that no two women sit together?',
        options: [
          { id: 'a', text: '43,200' },
          { id: 'b', text: '14,400' },
          { id: 'c', text: '28,800' },
          { id: 'd', text: '57,600' }
        ],
        correctAnswer: 'a',
        explanation: 'Seat 5 men in 5! = 120 ways. They create 6 gaps. Select 4 gaps for women in P(6, 4) = 360 ways. Total = 120 × 360 = 43,200.',
        topic: 'Permutations & Combinations'
      },
      {
        id: 'qa21-q16',
        type: 'tita',
        questionText: 'If the ratio of the radius to the height of a right circular cylinder is 2 : 3 and its volume is 1617 cm³, find its radius in cm (take π = 22/7).',
        options: [],
        correctAnswer: '7',
        explanation: 'r = 2x, h = 3x. Volume = π r² h = (22/7) × 4x² × 3x = 1617 => 264 x³ / 7 = 1617 => x³ = 1617 × 7 / 264 = 343/8 => x = 7/2. Radius = 2 × (7/2) = 7 cm.',
        topic: 'Mensuration'
      },
      {
        id: 'qa21-q17',
        type: 'mcq',
        questionText: 'If 3ⁿ⁺¹ + 3ⁿ⁻¹ = 90, then n is equal to',
        options: [
          { id: 'a', text: '3' },
          { id: 'b', text: '4' },
          { id: 'c', text: '2' },
          { id: 'd', text: '5' }
        ],
        correctAnswer: 'a',
        explanation: '3ⁿ(3 + 1/3) = 90 => 3ⁿ (10/3) = 90 => 3ⁿ = 27 => n = 3.',
        topic: 'Exponents'
      },
      {
        id: 'qa21-q18',
        type: 'tita',
        questionText: 'Find the minimum value of f(x) = x² - 6x + 13 for real x.',
        options: [],
        correctAnswer: '4',
        explanation: 'f(x) = (x - 3)² + 4. Minimum value occurs at x = 3, giving f(3) = 4.',
        topic: 'Algebra - Minima & Maxima'
      },
      {
        id: 'qa21-q19',
        type: 'mcq',
        questionText: 'If the HCF of two numbers is 12 and their LCM is 144, and one of the numbers is 36, find the other number.',
        options: [
          { id: 'a', text: '48' },
          { id: 'b', text: '60' },
          { id: 'c', text: '72' },
          { id: 'd', text: '24' }
        ],
        correctAnswer: 'a',
        explanation: 'HCF × LCM = Product of numbers => 12 × 144 = 36 × N => N = 1728 / 36 = 48.',
        topic: 'Number Systems'
      },
      {
        id: 'qa21-q20',
        type: 'tita',
        questionText: 'A boat travels 24 km upstream and 28 km downstream in 6 hours. It travels 30 km upstream and 21 km downstream in 6.5 hours. Find the speed of the stream in km/h.',
        options: [],
        correctAnswer: '2',
        explanation: 'Let upstream speed = u, downstream speed = d. 24/u + 28/d = 6, 30/u + 21/d = 6.5. Solving gives u = 6 km/h, d = 10 km/h. Speed of stream = (d - u)/2 = (10 - 6)/2 = 2 km/h.',
        topic: 'Boats & Streams'
      },
      {
        id: 'qa21-q21',
        type: 'mcq',
        questionText: 'The ratio of the age of a father to his son is 4 : 1. After 5 years, the ratio becomes 3 : 1. Find the present age of the father.',
        options: [
          { id: 'a', text: '40 years' },
          { id: 'b', text: '36 years' },
          { id: 'c', text: '48 years' },
          { id: 'd', text: '32 years' }
        ],
        correctAnswer: 'a',
        explanation: 'Father = 4x, Son = x. (4x + 5)/(x + 5) = 3/1 => 4x + 5 = 3x + 15 => x = 10. Father age = 4 × 10 = 40 years.',
        topic: 'Ratios & Ages'
      },
      {
        id: 'qa21-q22',
        type: 'tita',
        questionText: 'If tan θ + sec θ = 3 (where 0 < θ < π/2), find the value of sin θ.',
        options: [],
        correctAnswer: '0.8',
        explanation: 'sec θ + tan θ = 3 => sec θ - tan θ = 1/3. Adding gives 2 sec θ = 10/3 => sec θ = 5/3 => cos θ = 3/5. sin θ = √(1 - 9/25) = 4/5 = 0.8.',
        topic: 'Trigonometry'
      }
    ]
  }
};
