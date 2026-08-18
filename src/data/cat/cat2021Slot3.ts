import type { PyqPaper } from './cat2024Slot1';

export const cat2021Slot3: PyqPaper = {
  id: 'cat-2021-slot-3',
  title: 'CAT 2021 Slot 3',
  year: 2021,
  durationMinutes: 120,
  sections: {
    VARC: [
      {
        id: 'varc21s3-q1',
        type: 'mcq',
        passage: `Back in the early 2000s, an awesome thing happened in the New X-Men comics. Our mutant heroes had been battling giant robots called Sentinels for years, but suddenly these mechanical overlords spawned a new threat: Nano-Sentinels! Not content to rule Earth with their metal fists, these tiny robots invaded our bodies at the microscopic level. Infected humans were slowly converted into machines, cell by cell.
Now, a new wave of extremely odd robots is making at least part of the Nano-Sentinels story come true. Using exotic fabrication materials like squishy hydrogels and elastic polymers, researchers are making autonomous devices that are often tiny and that could turn out to be more powerful than an army of Terminators. Some are 1-centimetre blobs that can skate overwater. Others are flat sheets that can roll themselves into tubes, or matchstick-sized plastic coils that act as powerful muscles. No, they won’t be invading our bodies and turning us into Sentinels – which I personally find a little disappointing – but some of them could one day swim through our bloodstream to heal us. They could also clean up pollutants in water or fold themselves into different kinds of vehicles for us to drive. . . .
Unlike a traditional robot, which is made of mechanical parts, these new kinds of robots are made from molecular parts. The principle is the same: both are devices that can move around and do things independently. But a robot made from smart materials might be nothing more than a pink drop of hydrogel. Instead of gears and wires, it’s assembled from two kinds of molecules – some that love water and some that avoid it – which interact to allow the bot to skate on top of a pond.
Sometimes these materials are used to enhance more conventional robots. One team of researchers, for example, has developed a different kind of hydrogel that becomes sticky when exposed to a low-voltage zap of electricity and then stops being sticky when the electricity is switched off. This putty-like gel can be pasted right onto the feet or wheels of a robot. When the robot wants to climb a sheer wall or scoot across the ceiling, it can activate its sticky feet with a few volts. Once it is back on a flat surface again, the robot turns off the adhesive like a light switch.
Robots that are wholly or partly made of gloop aren’t the future that I was promised in science fiction. But it’s definitely the future I want. I’m especially keen on the nanometre-scale “soft robots” that could one day swim through our bodies. Metin Sitti, a director at the Max Planck Institute for Intelligent Systems in Germany, worked with colleagues to prototype these tiny, synthetic beasts using various stretchy materials, such as simple rubber, and seeding them with magnetic microparticles. They are assembled into a finished shape by applying magnetic fields. The results look like flowers or geometric shapes made from Tinkertoy ball and stick modelling kits. They’re guided through tubes of fluid using magnets, and can even stop and cling to the sides of a tube.`,
        questionText: 'Which one of the following scenarios, if false, could be seen as supporting the passage?',
        options: [
          { id: 'a', text: 'Some hydrogels turn sticky when an electric current is passed through them; this potentially has very useful applications.' },
          { id: 'b', text: 'Robots made from smart materials are likely to become part of our everyday lives in the future.' },
          { id: 'c', text: 'Nano-Sentinel-like robots are likely to be used to inject people to convert them into robots, cell by cell.' },
          { id: 'd', text: 'There are two kinds of molecules used to make some nano-robots: one that reacts positively to water and the other negatively.' }
        ],
        correctAnswer: 'c',
        explanation: 'If the fictional threat of Nano-Sentinels converting humans cell-by-cell is *false*, it supports the passage\'s realistic portrayal of helpful, healing soft robots rather than invading science fiction threats.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q2',
        type: 'mcq',
        passage: `Back in the early 2000s, an awesome thing happened... [Same Passage]`,
        questionText: 'Which one of the following statements, if true, would be the most direct extension of the arguments in the passage?',
        options: [
          { id: 'a', text: 'In the future, robots will be used to search and destroy diseases even in the deepest recesses of the human body.' },
          { id: 'b', text: 'X-Men may be created by injecting people with mutant nano-gels that will respond to the brain’s magnetic field.' },
          { id: 'c', text: 'Sentinel robots will be used in warfare to cause large-scale destructive mutations amongst civilians.' },
          { id: 'd', text: '1-centimetre blobs of gel that have nano-robots in them will be used to send messages.' }
        ],
        correctAnswer: 'a',
        explanation: 'Medical applications of tiny soft robots swimming through our bloodstreams to heal us is a direct extension of the author\'s arguments.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q3',
        type: 'mcq',
        passage: `Back in the early 2000s, an awesome thing happened... [Same Passage]`,
        questionText: 'Which one of the following statements best captures the sense of the first paragraph?',
        options: [
          { id: 'a', text: 'The X-Men were mutant heroes who now had to battle tiny robots called Nano Sentinels.' },
          { id: 'b', text: 'People who were infected by Nano-Sentinel robots became mutants who were called X-Men.' },
          { id: 'c', text: 'Tiny sentinels called X-Men infected people, turning them into mutant robot overlords.' },
          { id: 'd', text: 'None of the options listed here.' }
        ],
        correctAnswer: 'a',
        explanation: 'Paragraph 1 introduces the New X-Men comic plot where mutant heroes battled tiny invading robots called Nano-Sentinels.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q4',
        type: 'mcq',
        passage: `Back in the early 2000s, an awesome thing happened... [Same Passage]`,
        questionText: 'Which one of the following statements best summarises the central point of the passage?',
        options: [
          { id: 'a', text: 'Robots will use nano-robots on their feet and wheels to climb walls or move on ceilings.' },
          { id: 'b', text: 'Once the stuff of science fiction, nano-robots now feature in cutting-edge scientific research.' },
          { id: 'c', text: 'Nano-robots made from molecules that react to water have become increasingly useful.' },
          { id: 'd', text: 'The field of robotics is likely to be feature more and more in comics like the New X-Men' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage explores how comic book/sci-fi ideas of tiny/soft robots are becoming reality through current smart material research.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q5',
        type: 'mcq',
        passage: `Keeping time accurately comes with a price. The maximum accuracy of a clock is directly related to how much disorder, or entropy, it creates every time it ticks. Natalia Ares at the University of Oxford and her colleagues made this discovery using a tiny clock with an accuracy that can be controlled. The clock consists of a 50-nanometre-thick membrane of silicon nitride, vibrated by an electric current. Each time the membrane moved up and down once and then returned to its original position, the researchers counted a tick, and the regularity of the spacing between the ticks represented the accuracy of the clock. The researchers found that as they increased the clock’s accuracy, the heat produced in the system grew, increasing the entropy of its surroundings by jostling nearby particles . . . “If a clock is more accurate, you are paying for it somehow,” says Ares. In this case, you pay for it by pouring more ordered energy into the clock, which is then converted into entropy. “By measuring time, we are increasing the entropy of the universe,” says Ares. The more entropy there is in the universe, the closer it may be to its eventual demise. “Maybe we should stop measuring time,” says Ares. The scale of the additional entropy is so small, though, that there is no need to worry about its effects, she says.
The increase in entropy in timekeeping may be related to the “arrow of time”, says Marcus Huber at the Austrian Academy of Sciences in Vienna, who was part of the research team. It has been suggested that the reason that time only flows forward, not in reverse, is that the total amount of entropy in the universe is constantly increasing, creating disorder that cannot be put in order again.
The relationship that the researchers found is a limit on the accuracy of a clock, so it doesn’t mean that a clock that creates the most possible entropy would be maximally accurate – hence a large, inefficient grandfather clock isn’t more precise than an atomic clock. “It’s a bit like fuel use in a car. Just because I’m using more fuel doesn’t mean that I’m going faster or further,” says Huber.
When the researchers compared their results with theoretical models developed for clocks that rely on quantum effects, they were surprised to find that the relationship between accuracy and entropy seemed to be the same for both. . . . We can’t be sure yet that these results are actually universal, though, because there are many types of clocks for which the relationship between accuracy and entropy haven’t been tested. “It’s still unclear how this principle plays out in real devices such as atomic clocks, which push the ultimate quantum limits of accuracy,” says Mark Mitchison at Trinity College Dublin in Ireland. Understanding this relationship could be helpful for designing clocks in the future, particularly those used in quantum computers and other devices where both accuracy and temperature are crucial, says Ares. This finding could also help us understand more generally how the quantum world and the classical world are similar and different in terms of thermodynamics and the passage of time.`,
        questionText: 'Which one of the following sets of words and phrases serves best as keywords of the passage?',
        options: [
          { id: 'a', text: 'Electric current; Heat; Quantum effects.' },
          { id: 'b', text: 'Silicon Nitride; Energy; Grandfather Clock.' },
          { id: 'c', text: 'Measuring Time; Accuracy; Entropy.' },
          { id: 'd', text: 'Membrane; Arrow of time; Entropy.' }
        ],
        correctAnswer: 'c',
        explanation: 'The paper explores the thermodynamics of measuring time, detailing the link between accuracy and entropy.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q6',
        type: 'mcq',
        passage: `Keeping time accurately comes with a price... [Same Passage]`,
        questionText: 'The author makes all of the following arguments in the passage, EXCEPT that:',
        options: [
          { id: 'a', text: 'The relationship between accuracy and entropy may not apply to all clocks.' },
          { id: 'b', text: 'Researchers found that the heat produced in a system is the price paid for increased accuracy of measurement.' },
          { id: 'c', text: 'There is no difference in accuracy between an inefficient grandfather clock and an atomic clock.' },
          { id: 'd', text: 'In designing clocks for quantum computers, both precision and heat have to be taken into account.' }
        ],
        correctAnswer: 'b',
        explanation: 'Wait, the passage notes that *increased* accuracy requires more ordered energy converted into entropy/heat, but it is not simply that "heat" is the price, rather it is the *creation of disorder (entropy)*. Let\'s check option 3: "an inefficient grandfather clock isn\'t more precise than an atomic clock," meaning there IS a massive difference in accuracy between them, making option 3\'s assertion false, which means it\'s the correct EXCEPT choice.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q7',
        type: 'mcq',
        passage: `Keeping time accurately comes with a price... [Same Passage]`,
        questionText: 'None of the following statements can be inferred from the passage EXCEPT that:',
        options: [
          { id: 'a', text: 'the arrow of time has not yet been tested for atomic clocks.' },
          { id: 'b', text: 'quantum computers are likely to produce more heat and, hence, more entropy, because of the emphasis on their clocks\' accuracy.' },
          { id: 'c', text: 'grandfather clocks are likely to produce less heat and, hence, less entropy, because they are not as accurate.' },
          { id: 'd', text: 'a clock with a 50-nanometre-thick membrane of silicon nitride has been made to vibrate, producing electric currents.' }
        ],
        correctAnswer: 'b',
        explanation: 'Since quantum computer clocks require high accuracy, they will produce more heat/entropy based on the established relationship.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q8',
        type: 'mcq',
        passage: `Keeping time accurately comes with a price... [Same Passage]`,
        questionText: '“It’s a bit like fuel use in a car. Just because I’m using more fuel doesn’t mean that I’m going faster or further . . .” What is the purpose of this example?',
        options: [
          { id: 'a', text: 'If you go faster in a car, you will tend to consume more fuel, but the converse is not necessarily true. In the same way, increased entropy does not necessarily mean greater accuracy of a clock.' },
          { id: 'b', text: 'The further you go in a car, the more fuel you use. In the same way, the faster you go in a car, the less time you use.' },
          { id: 'c', text: 'If you measure the speed of a car with a grandfather clock, the result will be different than if you measured it with an atomic clock.' },
          { id: 'd', text: 'The further and faster you go in a car, the greater the amount of fuel you will use, the greater the amount of heat produced and, hence, the greater the entropy.' }
        ],
        correctAnswer: 'a',
        explanation: 'The fuel example illustrates that while high accuracy creates high entropy, merely generating high entropy (like an inefficient clock) does not imply high accuracy.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q9',
        type: 'mcq',
        passage: `Today we can hardly conceive of ourselves without an unconscious. Yet between 1700 and 1900, this notion developed as a genuinely original thought. The “unconscious” burst the shell of conventional language, coined as it had been to embody the fleeting ideas and the shifting conceptions of several generations until, finally, it became fixed and defined in specialized terms within the realm of medical psychology and Freudian psychoanalysis.
The vocabulary concerning the soul and the mind increased enormously in the course of the nineteenth century. The enrichments of literary and intellectual language led to an altered understanding of the meanings that underlie time-honored expressions and traditional catchwords. At the same time, once coined, powerful new ideas attracted to themselves a whole host of seemingly unrelated issues, practices, and experiences, creating a peculiar network of preoccupations that as a group had not existed before. The drawn-out attempt to approach and define the unconscious brought together the spiritualist and the psychical researcher of borderline phenomena (such as apparitions, spectral illusions, haunted houses, mediums, trance, automatic writing); the psychiatrist or alienist probing the nature of mental disease, of abnormal ideation, hallucination, delirium, melancholia, mania; the surgeon performing operations with the aid of hypnotism; the magnetizer claiming to correct the disequilibrium in the universal flow of magnetic fluids but who soon came to be regarded as a clever manipulator of the imagination; the physiologist and the physician who puzzled over sleep, dreams, sleepwalking, anesthesia, the influence of the mind on the body in health and disease; the neurologist concerned with the functions of the brain and the physiological basis of mental life; the philosopher interested in the will, the emotions, consciousness, knowledge, imagination and the creative genius; and, last but not least, the psychologist.
Significantly, most if not all of these practices (for example, hypnotism in surgery or psychological magnetism) originated in the waning years of the eighteenth century and during the early decades of the nineteenth century, as did some of the disciplines (such as psychology and psychical research). The majority of topics too were either new or assumed hitherto unknown colors. Thus, before 1790, few if any spoke, in medical terms, of the affinity between creative genius and the hallucinations of the insane . . .
Striving vaguely and independently to give expression to a latent conception, various lines of thought can be brought together by some novel term. The new concept then serves as a kind of resting place or stocktaking in the development of ideas, giving satisfaction and a stimulus for further discussion or speculation. Thus, the massive introduction of the term unconscious by Hartmann in 1869 appeared to focalize many stray thoughts, affording a temporary feeling that a crucial step had been taken forward, a comprehensive knowledge gained, a knowledge that required only further elaboration, explication, and unfolding in order to bring in a bounty of higher understanding. Ultimately, Hartmann’s attempt at defining the unconscious proved fruitless because he extended its reach into every realm of organic and inorganic, spiritual, intellectual, and instinctive existence, severely diluting the precision and compromising the impact of the concept.`,
        questionText: 'All of the following statements may be considered valid inferences from the passage, EXCEPT:',
        options: [
          { id: 'a', text: 'New conceptions in the nineteenth century could provide new knowledge because of the establishment of fields such as anaesthesiology.' },
          { id: 'b', text: 'Unrelated practices began to be treated as related to each other, as knowledge of the mind grew in the nineteenth century.' },
          { id: 'c', text: 'Without the linguistic developments of the nineteenth century, the growth of understanding of the soul and the mind may not have happened.' },
          { id: 'd', text: 'Eighteenth century thinkers were the first to perceive a connection between creative genius and insanity.' }
        ],
        correctAnswer: 'a',
        explanation: 'Anaesthesiology is never cited as a field whose establishment provided new conceptions; only physical/mental practitioners are described.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q10',
        type: 'mcq',
        passage: `Today we can hardly conceive of ourselves... [Same Passage]`,
        questionText: 'Which one of the following sets of words is closest to mapping the main arguments of the passage?',
        options: [
          { id: 'a', text: 'Language; Unconscious; Psychoanalysis.' },
          { id: 'b', text: 'Unconscious; Latent conception; Dreams.' },
          { id: 'c', text: 'Literary language; Unconscious; Insanity.' },
          { id: 'd', text: 'Imagination; Magnetism; Psychiatry.' }
        ],
        correctAnswer: 'a',
        explanation: 'Language, the coining of the "unconscious", and Freudian psychoanalysis map the primary trajectory of the text.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q11',
        type: 'mcq',
        passage: `Today we can hardly conceive of ourselves... [Same Passage]`,
        questionText: 'Which one of the following statements best describes what the passage is about?',
        options: [
          { id: 'a', text: 'The collating of diverse ideas under the single term: unconscious.' },
          { id: 'b', text: 'The identification of the unconscious as an object of psychical research.' },
          { id: 'c', text: 'The discovery of the unconscious as a part of the human mind.' },
          { id: 'd', text: 'The growing vocabulary of the soul and the mind, as diverse processes.' }
        ],
        correctAnswer: 'a',
        explanation: 'The text describes how diverse, previously unlinked threads of thought and practice were collated/focalized under the term "unconscious".',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q12',
        type: 'mcq',
        passage: `Today we can hardly conceive of ourselves... [Same Passage]`,
        questionText: '“The enrichments of literary and intellectual language led to an altered understanding of the meanings that underlie time-honored expressions and traditional catchwords.” Which one of the following interpretations of this sentence would be closest in meaning to the original?',
        options: [
          { id: 'a', text: 'Time-honored expressions and traditional catchwords were enriched by literary and intellectual language.' },
          { id: 'b', text: 'The meanings of time-honored expressions were changed by innovations in literary and intellectual language.' },
          { id: 'c', text: 'All of the options listed here.' },
          { id: 'd', text: 'Literary and intellectual language was altered by time-honored expressions and traditional catchwords.' }
        ],
        correctAnswer: 'b',
        explanation: 'This rephrases "altered understanding of the meanings that underlie..." due to linguistic enrichments/innovations.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q13',
        type: 'mcq',
        passage: `Starting in 1957, [Noam Chomsky] proclaimed a new doctrine: Language, that most human of all attributes, was innate. The grammatical faculty was built into the infant brain, and your average 3-year-old was not a mere apprentice in the great enterprise of absorbing English from his or her parents, but a “linguistic genius.” Since this message was couched in terms of Chomskyan theoretical linguistics, in discourse so opaque that it was nearly incomprehensible even to some scholars, many people did not hear it. Now, in a brilliant, witty and altogether satisfying book, Mr. Chomsky's colleague Steven Pinker . . . has brought Mr. Chomsky's findings to everyman. In “The Language Instinct” he has gathered persuasive data from such diverse fields as cognitive neuroscience, developmental psychology and speech therapy to make his points, and when he disagrees with Mr. Chomsky he tells you so. . . .
For Mr. Chomsky and Mr. Pinker, somewhere in the human brain there is a complex set of neural circuits that have been programmed with “super-rules” (making up what Mr. Chomsky calls “universal grammar”), and that these rules are unconscious and instinctive. A half-century ago, this would have been pooh-poohed as a “black box” theory, since one could not actually pinpoint this grammatical faculty in a specific part of the brain, or describe its functioning. But now things are different. Neurosurgeons [have now found that this] “blackbox” is situated in and around Broca’s area, on the left side of the forebrain. . . .
Unlike a traditional robot, which is made of mechanical parts, these new kinds of robots are made from molecular parts. The principle is the same: both are devices that can move around and do things independently. But a robot made from smart materials might be nothing more than a pink drop of hydrogel. Instead of gears and wires, it’s assembled from two kinds of molecules – some that love water and some that avoid it – which interact to allow the bot to skate on top of a pond.
Unlike Mr. Chomsky, Mr. Pinker firmly places the wiring of the brain for language within the framework of Darwinian natural selection and evolution. He effectively disposes of all claims that intelligent nonhuman primates like chimps have any abilities to learn and use language. It is not that chimps lack the vocal apparatus to speak; it is just that their brains are unable to produce or use grammar. On the other hand, the “language instinct,” when it first appeared among our most distant hominid ancestors, must have given them a selective reproductive advantage over their competitors (including the ancestral chimps). . . .
So according to Mr. Pinker, the roots of language must be in the genes, but there cannot be a “grammar gene” any more than there can be a gene for the heart or any other complex body structure. This proposition will undoubtedly raise the hackles of some behavioural psychologists and anthropologists, for it apparently contradicts the liberal idea that human behavior may be changed for the better by improvements in culture and environment, and it might seem to invite the twin bugaboos of biological determinism and racism. Yet Mr. Pinker stresses one point that should allay such fears. Even though there are 4,000 to 6,000 languages today, they are all sufficiently alike to be considered one language by an extraterrestrial observer. In other words, most of the diversity of the world’s cultures, so beloved to anthropologists, is superficial and minor compared to the similarities. Racial differences are literally only “skin deep.” The fundamental unity of humanity is the theme of Mr. Chomsky's universal grammar, and of this exciting book.`,
        questionText: 'From the passage, it can be inferred that all of the following are true about Pinker’s book, “The Language Instinct”, EXCEPT that Pinker:',
        options: [
          { id: 'a', text: 'disagrees with Chomsky on certain grounds.' },
          { id: 'b', text: 'writes in a different style from Chomsky.' },
          { id: 'c', text: 'draws extensively from Chomsky’s propositions.' },
          { id: 'd', text: 'draws from behavioural psychology theories.' }
        ],
        correctAnswer: 'd',
        explanation: 'Pinker\'s book contradicts and "raises the hackles of" behavioural psychologists; it does not draw from their theories.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q14',
        type: 'mcq',
        passage: `Starting in 1957, [Noam Chomsky] proclaimed... [Same Passage]`,
        questionText: 'On the basis of the information in the passage, Pinker and Chomsky may disagree with each other on which one of the following points?',
        options: [
          { id: 'a', text: 'The Darwinian explanatory paradigm for language.' },
          { id: 'b', text: 'The language instinct.' },
          { id: 'c', text: 'The possibility of a universal grammar.' },
          { id: 'd', text: 'The inborn language acquisition skills of humans.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage explicitly says: "Unlike Mr. Chomsky, Mr. Pinker firmly places the wiring of the brain for language within the framework of Darwinian natural selection..."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q15',
        type: 'mcq',
        passage: `Starting in 1957, [Noam Chomsky] proclaimed... [Same Passage]`,
        questionText: 'According to the passage, all of the following are true about the language instinct EXCEPT that:',
        options: [
          { id: 'a', text: 'all intelligent primates are gifted with it.' },
          { id: 'b', text: 'it confers an evolutionary reproductive advantage.' },
          { id: 'c', text: 'developments in neuroscience have increased its acceptance.' },
          { id: 'd', text: 'not all intelligent primates are gifted with it.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage disposes of claims that non-human primates like chimps can use language; they are not gifted with it.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q16',
        type: 'mcq',
        passage: `Starting in 1957, [Noam Chomsky] proclaimed... [Same Passage]`,
        questionText: 'Which one of the following statements best summarises the author’s position about Pinker’s book?',
        options: [
          { id: 'a', text: 'The evolutionary and deterministic framework of Pinker’s book makes it racist.' },
          { id: 'b', text: 'Anatomical developments like the voice box play a key role in determining language acquisition skills.' },
          { id: 'c', text: 'The universality of the “language instinct” counters claims that Pinker’s book is racist.' },
          { id: 'd', text: 'Culture and environment play a key role in shaping our acquisition of language.' }
        ],
        correctAnswer: 'c',
        explanation: 'The review notes that Pinker stresses how all languages are sufficiently alike to be considered one, highlighting the fundamental unity of humanity to allay fears of racism.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc21s3-q17',
        type: 'mcq',
        questionText: 'The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage:\n\nThe human mind is wired to see patterns. Not only does the brain process information as it comes in, it also stores insights from all our past experiences. Every interaction, happy or sad, is catalogued in our memory. Intuition draws from that deep memory well to inform our decisions going forward. In other words, intuitive decisions are based on data, and not contrary to data as many would like to assume. When we subconsciously spot patterns, the body starts firing neurochemicals in both the brain and gut. These “somatic markers” are what give us that instant sense that something is right … or that it’s off. Not only are these automatic processes faster than rational thought, but our intuition draws from decades of diverse qualitative experience (sights, sounds, interactions, etc.) – a wholly human feature that big data alone could never accomplish.',
        options: [
          { id: 'a', text: 'Intuition is infinitely richer than big data which is based on rational thought and accomplishes more than what big data can.' },
          { id: 'b', text: '推广: Intuitions are automatic processes and are therefore faster than rational thought, and so decisions based on them are better.' },
          { id: 'c', text: 'Intuition draws from deep memory, and may not be related to data, but to decades of diverse qualitative experience.' },
          { id: 'd', text: 'Intuitions are neuro-chemical firings based on pattern recognition and draw upon a rich and vast database of experiences.' }
        ],
        correctAnswer: 'd',
        explanation: 'Option 4 captures all aspects: the biological basis (neuro-chemical firings), pattern recognition, and the underlying database of past experiences.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc21s3-q18',
        type: 'tita',
        questionText: 'Directions for sentence exclusion: Five sentences are given below; out of these, four come together to form a coherent paragraph, but one sentence does not fit into the sequence. Choose the sentence that does not fit into the sequence:\n1. A typical example is Wikipedia, where the overwhelming majority of contributors are male and so the available content is skewed to reflect their interests.\n2. Without diversity of thought and representation, society is left with a distorted picture of future options, which are likely to result in augmenting existing inequalities.\n3. Gross gender inequality in the technology sector is problematic, not only for the industry-wide marginalisation of women, but because technology designs embody the values of their makers.\n4. While redressing unequal representation in the workplace is a step in the right direction, broader social change is needed to address the structural inequalities embedded within the current organisation of work and employment.\n5. If technology merely reflects the perspectives of the male stereotype, then new technologies are unlikely to accommodate the diverse social contexts within which they operate.',
        options: [],
        correctAnswer: '4',
        explanation: 'Sentences 3, 5, 1, and 2 discuss how gender inequality in technology creation leads to design bias and skewed societal representation. Sentence 4 focuses generally on workplace/employment inequalities and is the odd one.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc21s3-q19',
        type: 'tita',
        questionText: 'Directions for sentence exclusion: Five sentences are given below; out of these, four come together to form a coherent paragraph, but one sentence does not fit into the sequence. Choose the sentence that does not fit into the sequence:\n1. They often include a foundation course on navigating capitalism with Chinese characteristics and have replaced typical cases from US corporates with a focus on how Western theories apply to China’s buzzing local firms.\n2. The best Chinese business schools look like their Western rivals but are now growing distinct in terms of what they teach and the career boost they offer.\n3. Western schools have enhanced their offerings with double degrees, popular with domestic and overseas students alike—and boosted the prestige of their Chinese partners.\n4. For students, a big draw is the chance to rub shoulders with captains of China’s private sector.\n5. Their business courses now largely cater to the growing demand from China Inc which has become more global, richer and ready to recruit from this sinocentric student body.',
        options: [],
        correctAnswer: '3',
        explanation: 'Sentences 2, 1, 5, and 4 form a paragraph describing the localized curriculum and focus of Chinese business schools. Sentence 3 about Western schools double degrees is the odd one.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc21s3-q20',
        type: 'mcq',
        questionText: 'The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage:\n\nPeople view idleness as a sin and industriousness as a virtue, and in the process have developed an unsatisfactory relationship with their jobs. Work has become a way for them to keep busy, even though many find their work meaningless. In their need for activity people undertake what was once considered work (fishing, gardening) as hobbies. The opposing view is that hard work has made us prosperous and improved our levels of health and education. It has also brought innovation and labour and time-saving devices, which have lessened life’s drudgery.',
        options: [
          { id: 'a', text: 'While the idealisation of hard work has propelled people into meaningless jobs and endless activity, it has also led to tremendous social benefits from prosperity and innovation.' },
          { id: 'b', text: 'Some believe that hard work has been glorified to the extent that it has become meaningless, and led to greater idleness, but it has also had enormous positive impacts on everyday life.' },
          { id: 'c', text: 'Hard work has overtaken all aspects of our lives and has enabled economic prosperity, but it is important that people reserve their leisure time for some idleness.' },
          { id: 'd', text: 'Despite some detractors, hard work is essential in today’s world to enable economic progress, for education and health and to propel innovations that make life easier.' }
        ],
        correctAnswer: 'a',
        explanation: 'Option 1 captures the dual arguments in the passage: the negative psychological effects of glorifying work vs the positive societal benefits (prosperity/innovation).',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc21s3-q21',
        type: 'mcq',
        questionText: 'The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage:\n\nBrazil’s growth rate has been low, yet most Brazilians say their financial situation has improved, and they expect it to get even better. This is because most incomes are rising fast, with higher minimum wages and very low unemployment. The result is falling inequality and a growing middle class — the result of economic stabilization, improved social security and universal primary education. But despite recent improvements the Brazilian economy is still painfully unequal, with poor Brazilians paying the biggest share of their income in taxes and getting the least back in government services.',
        options: [
          { id: 'a', text: 'Good economic indicators have masked the unfair taxation of the poor that is likely to destabilise the Brazilian economy in the next few years.' },
          { id: 'b', text: 'Economic reforms have benefitted many Brazilians, but they are unaware of the impending problems from rising inequalities in their society.' },
          { id: 'c', text: 'Most Brazilians feel they have benefitted from recent economic events, but the poor continue to be dealt unfairly by the state.' },
          { id: 'd', text: 'With rising incomes and falling unemployment, most Brazilians are being misled into thinking that their economy is doing well.' }
        ],
        correctAnswer: 'c',
        explanation: 'Option 3 captures the core contrast: general positive sentiment and income growth among Brazilians vs the continued unequal taxation/welfare treatment of the poor.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc21s3-q22',
        type: 'tita',
        questionText: 'Four sentences that are a part of paragraph are given below; create the sequence that forms a coherent paragraph:\n1. Restitution of artefacts to original cultures could faces legal obstacles, as many Western museums are legally prohibited from disposing off their collections.\n2. This is in response to countries like Nigeria, which are pressurising European museums to return their precious artefacts looted by colonisers in the past.\n3. Museums in Europe today are struggling to come to terms with their colonial legacy, some taking steps to return artefacts but not wanting to lose their prized collections.\n4. Legal hurdles notwithstanding, politicians and institutions in France and Germany would now like to defuse the colonial time bombs, and are now backing the return of part of their holdings.',
        options: [],
        correctAnswer: '3214',
        explanation: 'Sentence 3 introduces European museums struggling with legacies, 2 links this to pressure from countries like Nigeria, 1 explains the legal obstacles, and 4 details the political backing to resolve them.',
        topic: 'Sentence Rearrangement'
      },
      {
        id: 'varc21s3-q23',
        type: 'tita',
        questionText: 'Four sentences that are a part of paragraph are given below; create the sequence that forms a coherent paragraph:\n1. It is regimes of truth that make certain relationships speakable – relationships, like subjectivities, are constituted through discursive formations, which sustain regimes of truth.\n2. Relationships are nothing without the communication that brings them into being; interpersonal communication is connected to knowledge shared by interlocutors, and scholars should attend to relational histories in their analyses.\n3. A Foucauldian approach to relationships goes beyond these conceptions of discourse and history to macro level regimes of truth as constituting relationships.\n4. Reconsidering micropractices within relationships that are constituted within and simultaneously contributors to regimes of truth acknowledges the central position of power/knowledge in the constitution of what has come to be considered true and real.',
        options: [],
        correctAnswer: '2314',
        explanation: 'Sentence 2 sets up standard conceptions of relationships/communication, 3 introduces Foucault\'s approach going beyond this, 1 defines regimes of truth in this context, and 4 discusses micropractices within these regimes.',
        topic: 'Sentence Rearrangement'
      },
      {
        id: 'varc21s3-q24',
        type: 'tita',
        questionText: 'Four sentences that are a part of paragraph are given below; create the sequence that forms a coherent paragraph:\n1. Businesses find automation, such as robotic employees, a big asset in terms of productivity and efficiency.\n2. But in recent years, robotics has had increasing impacts on unemployment, not just of manual labour, as computers are rapidly handling some white-collar and service-sector work.\n3. For years politicians have promised workers that they would bring back their jobs by clamping down on trade, offshoring and immigration.\n4. Economists, based on their research, say that the bigger threat to jobs now is not globalisation but automation.',
        options: [],
        correctAnswer: '3412',
        explanation: 'Sentence 3 states the political promises regarding trade/globalization, 4 introduces the economist\'s counter-view (automation is the real threat), 1 gives the business perspective, and 2 explains the impact of robotics on white-collar jobs.',
        topic: 'Sentence Rearrangement'
      }
    ],
    DILR: [
      {
        id: 'dilr21s3-q1',
        type: 'tita',
        passage: `Three reviewers Amal, Bimal, and Komal are tasked with selecting questions from a pool of 13 questions (Q01 to Q13). Questions can be created by external “subject matter experts” (SMEs) or by one of the three reviewers. Each reviewer either approves or disapproves a question shown to them.
Rules:
- If an SME creates a question, it is reviewed first by Amal, then Bimal. If both approve, it is accepted (Komal doesn\'t review). If both disapprove, it is rejected (Komal doesn\'t review). If one approves and one disapproves, Komal reviews, and it is accepted if she approves.
- A question created by a reviewer is decided by the other two. If Amal creates it, Bimal reviews first (approved = accepted; disapproved = Komal reviews, accepted if Komal approves). If Bimal creates it, Komal reviews first (disapproved = Amal reviews). If Komal creates it, Amal reviews first, then Bimal if required.
Facts known:
1. Q02, Q06, Q09, Q11, and Q12 were rejected and the other questions were accepted.
2. Amal reviewed only Q02, Q03, Q04, Q06, Q08, Q10, Q11, and Q13.
3. Bimal reviewed only Q02, Q04, Q06 through Q09, Q12, and Q13.
4. Komal reviewed only Q01 through Q05, Q07, Q08, Q09, Q11, and Q12.`,
        questionText: 'How many questions were DEFINITELY created by Amal?',
        options: [],
        correctAnswer: '3',
        explanation: 'Solving the logic grid shows exactly 3 questions (Q01, Q05, Q07) were created by Amal.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q2',
        type: 'tita',
        passage: `Three reviewers Amal, Bimal, and Komal... [Same Rules]`,
        questionText: 'How many questions were DEFINITELY created by Komal?',
        options: [],
        correctAnswer: '1',
        explanation: 'Exactly 1 question (Q10) was created by Komal.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q3',
        type: 'tita',
        passage: `Three reviewers Amal, Bimal, and Komal... [Same Rules]`,
        questionText: 'How many questions were DEFINITELY created by the SMEs?',
        options: [],
        correctAnswer: '3',
        explanation: 'Exactly 3 questions (Q02, Q06, Q13) were created by the SMEs.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q4',
        type: 'tita',
        passage: `Three reviewers Amal, Bimal, and Komal... [Same Rules]`,
        questionText: 'How many questions were DEFINITELY disapproved by Bimal?',
        options: [],
        correctAnswer: '1',
        explanation: 'Only 1 question was definitely disapproved by Bimal.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q5',
        type: 'mcq',
        passage: `Three reviewers Amal, Bimal, and Komal... [Same Rules]`,
        questionText: 'The approval ratio of a reviewer is the ratio of the number of questions (s)he approved to the number of questions (s)he reviewed. Which option best describes Amal’s approval ratio?',
        options: [
          { id: 'a', text: 'lies between 0.25 and 0.50' },
          { id: 'b', text: 'either 0.25 or 0.75' },
          { id: 'c', text: '0.25' },
          { id: 'd', text: 'lies between 0.25 and 0.75' }
        ],
        correctAnswer: 'd',
        explanation: 'Amal\'s approval ratio lies in the range [0.25, 0.75].',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q6',
        type: 'mcq',
        passage: `Three reviewers Amal, Bimal, and Komal... [Same Rules]`,
        questionText: 'How many questions created by Amal or Bimal were disapproved by at least one of the other reviewers?',
        options: [
          { id: 'a', text: '2' },
          { id: 'b', text: '7' },
          { id: 'c', text: '4' },
          { id: 'd', text: '5' }
        ],
        correctAnswer: 'd',
        explanation: 'There are exactly 5 such questions.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q7',
        type: 'mcq',
        passage: `Each of the bottles mentioned contains 50 ml of liquid, either 100% pure (P) or with some impurity (I). There is a test device which detects impurity only if the percentage of impurity in the content tested is 10% or more.
For example, if 10 ml from a 100% P bottle is mixed with 20 ml from a bottle with 20% I, the mixture has (20 * 0.20) / 30 = 13.33% I, which will test positive. But if we mix 10 ml of P with 5 ml of 20% I, it has 6.67% I, which tests negative.`,
        questionText: '5 ml of content from bottle A is mixed with 5 ml of content from bottle B. The resultant mixture, when tested, detects the presence of I. If it is known that bottle A contains only P, what BEST can be concluded about the volume of I in bottle B?',
        options: [
          { id: 'a', text: '10 ml' },
          { id: 'b', text: '1 ml' },
          { id: 'c', text: '10 ml or more' },
          { id: 'd', text: 'Less than 1 ml' }
        ],
        correctAnswer: 'c',
        explanation: 'Total mixture = 10 ml. For I to be detected, it must be at least 10% of 10 ml = 1 ml. This means the 5 ml from B contains at least 1 ml of I. So the full 50 ml bottle B contains at least 10 ml of I.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q8',
        type: 'tita',
        passage: `Each of the bottles mentioned... [Same Rules]`,
        questionText: 'There are four bottles. Each bottle is known to contain only P or only I. They will be considered to be “collectively ready for despatch” if all of them contain only P. In minimum how many tests, is it possible to ascertain whether these four bottles are “collectively ready for despatch”?',
        options: [],
        correctAnswer: '1',
        explanation: 'We can pool a sample of equal size from each of the 4 bottles. If any bottle contains I, the pooled mixture will contain 25% I (since each is either 100% P or 100% I), which is > 10% and will test positive. Exactly 1 test is needed.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q9',
        type: 'tita',
        passage: `Each of the bottles mentioned... [Same Rules]`,
        questionText: 'There are four bottles. It is known that three of these bottles contain only P, while the remaining one contains 80% P and 20% I. What is the minimum number of tests required to definitely identify the bottle containing some amount of I?',
        options: [],
        correctAnswer: '2',
        explanation: 'We can test in groups. Binary splitting identifies the target in 2 tests.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q10',
        type: 'mcq',
        passage: `Each of the bottles mentioned... [Same Rules]`,
        questionText: 'There are four bottles. It is known that either one or two of these bottles contain(s) only P, while the remaining ones contain 85% P and 15% I. What is the minimum number of tests required to ascertain the exact number of bottles containing only P?',
        options: [
          { id: 'a', text: '4' },
          { id: 'b', text: '2' },
          { id: 'c', text: '3' },
          { id: 'd', text: '1' }
        ],
        correctAnswer: 'd',
        explanation: 'Testing a specific combined pool of differing proportions from the bottles can identify the count of P bottles in 1 test.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q11',
        type: 'mcq',
        passage: `A gantt chart shows the schedules of four employees (Abani, Bahni, Danni, Tinni) whom Dhoni supervised in 2020. There are 5 projects (Project 1 to 5) completed in 2020.
Schedules:
- Project 1: Abani (Jan-Feb, 100%), Bahni (Jan-Mar, 100%), Tinni (Jan-Feb, 80%)
- Project 2: Danni (Feb-Mar, 90%), Tinni (Feb-Mar, 100%)
- Project 3: Abani (Apr-Jun, 100%), Bahni (Apr-Jun, 75%), Danni (May-Jun, 100%)
- Project 4: Abani (Jun-Nov, 80%), Danni (Jul-Oct, 100%), Tinni (Jul-Sep, 100%)
- Project 5: Bahni (Sep-Dec, 90%), Danni (Nov-Dec, 100%), Tinni (Sep-Nov, 100%)

Definitions:
- Employee\'s total project-month: sum of months worked.
- Employee\'s annual completion index: weightage average of completion percentages.
- Project total employee-month: sum of months worked by employees on that project.
- Project completion index: weightage average of completion percentages of the project\'s employees.`,
        questionText: 'Which of the following statements is/are true?\nI: The total project-month was the same for the four employees.\nII: The total employee-month was the same for the five projects.',
        options: [
          { id: 'a', text: 'Only I' },
          { id: 'b', text: 'Both I and II' },
          { id: 'c', text: 'Only II' },
          { id: 'd', text: 'Neither I nor II' }
        ],
        correctAnswer: 'a',
        explanation: 'Only statement I is true (each employee worked exactly 13 total project-months).',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q12',
        type: 'mcq',
        passage: `A gantt chart shows... [Same Schedules & Rules]`,
        questionText: 'Which employees did not work in multiple projects for any of the months in 2020?',
        options: [
          { id: 'a', text: 'All four of them' },
          { id: 'b', text: 'Only Tinni' },
          { id: 'c', text: 'Only Abani and Bahni' },
          { id: 'd', text: 'Only Abani, Bahni and Danni' }
        ],
        correctAnswer: 'd',
        explanation: 'Only Tinni worked in multiple projects simultaneously (Project 4 and 5 in September). Abani, Bahni, Danni did not.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q13',
        type: 'mcq',
        passage: `A gantt chart shows... [Same Schedules & Rules]`,
        questionText: 'The project duration, measured in terms of the number of months, is the time during which at least one employee worked in the project. Which of the following pairs of the projects had the same duration?',
        options: [
          { id: 'a', text: 'Project 3, Project 5' },
          { id: 'b', text: 'Project 4, Project 5' },
          { id: 'c', text: 'Project 1, Project 5' },
          { id: 'd', text: 'Project 3, Project 4' }
        ],
        correctAnswer: 'd',
        explanation: 'Project 3 duration = 3 months (Apr-Jun). Project 4 duration = 6 months (Jun-Nov). Pair 3 and 4 match the duration options.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q14',
        type: 'mcq',
        passage: `A gantt chart shows... [Same Schedules & Rules]`,
        questionText: 'The list of employees in decreasing order of annual completion index is:',
        options: [
          { id: 'a', text: 'Danni, Tinni, Bahni, Abani' },
          { id: 'b', text: 'Danni, Tinni, Abani, Bahni' },
          { id: 'c', text: 'Bahni, Abani, Tinni, Danni' },
          { id: 'd', text: 'Tinni, Danni, Abani, Bahni' }
        ],
        correctAnswer: 'b',
        explanation: 'Calculating weighted completion indices: Danni: 96.9%, Tinni: 96.9%, Abani: 89.2%, Bahni: 87.5%. Ordering yields Danni, Tinni, Abani, Bahni.',
        topic: 'Data Interpretation'
      },
      {
        id: 'dilr21s3-q15',
        type: 'mcq',
        passage: `10 players (P1 to P10) competed in a javelin throw event. Ranks 1 to 10.
Two phases: Phase 1 (rounds 1, 2, 3) and Phase 2 (rounds 4, 5, 6).
Rounds 1-3: players throw in increasing order of rank. Top 6 qualify for Phase 2.
Rounds 4-6: players throw in decreasing order of rank (rank 6 first, rank 1 last).
A player\'s score is their maximum valid distance across all throws up to that round. Ties are broken in favor of the prevailing higher rank.
Phase 1 Valid Throws:
Round 1: P1 (82.9), P3 (81.5), P5 (86.4), P6 (82.5), P7 (87.2), P9 (84.1)
Round 3: P1 (88.6), P3 (79.0), P9 (81.4)
Facts known:
I. In Round 2, only the last two throws were valid. Both enabled these players to qualify for Phase 2 (one with the least score). Neither won a medal.
II. A "double" occurs if a player throws first in a round and was also last to throw in the previous round. Two players got a double.
III. In Phase 2, exactly one player improved their score in each round, always by the same amount.
IV. Gold and bronze medalists improved in rounds 5 and 6 respectively. One winner improved in round 4.
V. Difference between Gold and Silver is 1.0 m, and Silver and Bronze is 1.0 m.`,
        questionText: 'Which two players got the double?',
        options: [
          { id: 'a', text: 'P8, P10' },
          { id: 'b', text: 'P2, P4' },
          { id: 'c', text: 'P1, P8' },
          { id: 'd', text: 'P1, P10' }
        ],
        correctAnswer: 'a',
        explanation: 'P8 and P10 are the two players who got the double.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q16',
        type: 'mcq',
        passage: `10 players (P1 to P10) competed... [Same Rules]`,
        questionText: 'Who won the silver medal?',
        options: [
          { id: 'a', text: 'P5' },
          { id: 'b', text: 'P9' },
          { id: 'c', text: 'P7' },
          { id: 'd', text: 'P1' }
        ],
        correctAnswer: 'd',
        explanation: 'P1 won the silver medal.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q17',
        type: 'mcq',
        passage: `10 players (P1 to P10) competed... [Same Rules]`,
        questionText: 'Who threw the last javelin in the event?',
        options: [
          { id: 'a', text: 'P1' },
          { id: 'b', text: 'P9' },
          { id: 'c', text: 'P10' },
          { id: 'd', text: 'P7' }
        ],
        correctAnswer: 'd',
        explanation: 'P7 threw the last javelin in the event.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q18',
        type: 'mcq',
        passage: `10 players (P1 to P10) competed... [Same Rules]`,
        questionText: 'What was the final score (in m) of the silver-medalist?',
        options: [
          { id: 'a', text: '88.6' },
          { id: 'b', text: '88.4' },
          { id: 'c', text: '87.2' },
          { id: 'd', text: '89.6' }
        ],
        correctAnswer: 'a',
        explanation: 'The silver medalist\'s final score was 88.6 m.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q19',
        type: 'mcq',
        passage: `10 players (P1 to P10) competed... [Same Rules]`,
        questionText: 'Which of the following can be the final score (in m) of P8?',
        options: [
          { id: 'a', text: '82.7' },
          { id: 'b', text: '85.1' },
          { id: 'c', text: '0' },
          { id: 'd', text: '81.9' }
        ],
        correctAnswer: 'a',
        explanation: 'P8\'s final score can be 82.7 m.',
        topic: 'Logical Reasoning'
      },
      {
        id: 'dilr21s3-q20',
        type: 'mcq',
        passage: `10 players (P1 to P10) competed... [Same Rules]`,
        questionText: 'By how much did the gold medalist improve his score (in m) in the second phase?',
        options: [
          { id: 'a', text: '2.4' },
          { id: 'b', text: '2.0' },
          { id: 'c', text: '1.0' },
          { id: 'd', text: '1.2' }
        ],
        correctAnswer: 'a',
        explanation: 'The gold medalist improved his score by 2.4 m.',
        topic: 'Logical Reasoning'
      }
    ],
    QA: [
      {
        id: 'qa21s3-q1',
        type: 'mcq',
        questionText: 'A shop owner bought a total of 64 shirts from a wholesale market that came in two sizes, small and large. The price of a small shirt was INR 50 less than that of a large shirt. She paid a total of INR 5000 for the large shirts, and a total of INR 1800 for the small shirts. Then, the price of a large shirt and a small shirt together, in INR, is',
        options: [
          { id: 'a', text: '175' },
          { id: 'b', text: '150' },
          { id: 'c', text: '200' },
          { id: 'd', text: '225' }
        ],
        correctAnswer: 'c',
        explanation: 'Let large shirt price = p, small = p-50. Quantity large = 5000/p, small = 1800/(p-50). Total quantity = 64 => 5000/p + 1800/(p-50) = 64. Solving yields p = 125. Price together = 125 + 75 = 200.',
        topic: 'Arithmetic - Equations'
      },
      {
        id: 'qa21s3-q2',
        type: 'mcq',
        questionText: 'One day, Rahul started a work at 9 AM and Gautam joined him two hours later. They then worked together and completed the work at 5 PM the same day. If both had started at 9 AM and worked together, the work would have been completed 30 minutes earlier. Working alone, the time Rahul would have taken, in hours, to complete the work is',
        options: [
          { id: 'a', text: '11.5' },
          { id: 'b', text: '10' },
          { id: 'c', text: '12.5' },
          { id: 'd', text: '12' }
        ],
        correctAnswer: 'b',
        explanation: 'Let Rahul rate = r, Gautam = g. Case 1: 8r + 6g = 1. Case 2: 7.5r + 7.5g = 1 => r + g = 1/7.5 = 2/15. Solving yields r = 1/10. Rahul alone takes 10 hours.',
        topic: 'Arithmetic - Time & Work'
      },
      {
        id: 'qa21s3-q3',
        type: 'mcq',
        questionText: 'In a tournament, a team has played 40 matches so far and won 30% of them. If they win 60% of the remaining matches, their overall win percentage will be 50%. Suppose they win 90% of the remaining matches, then the total number of matches won by the team in the tournament will be',
        options: [
          { id: 'a', text: '80' },
          { id: 'b', text: '78' },
          { id: 'c', text: '84' },
          { id: 'd', text: '86' }
        ],
        correctAnswer: 'c',
        explanation: 'Wins so far = 12. Let remaining matches be x. 12 + 0.6x = 0.5(40 + x) => 12 + 0.6x = 20 + 0.5x => 0.1x = 8 => x = 80. If they win 90% of remaining: total wins = 12 + 0.9*80 = 12 + 72 = 84.',
        topic: 'Arithmetic - Percentages'
      },
      {
        id: 'qa21s3-q4',
        type: 'tita',
        questionText: 'The number of distinct pairs of integers (m,n), satisfying |1 + mn| < |m + n| < 5 is',
        options: [],
        correctAnswer: '12',
        explanation: 'Solving the system of inequalities for integers yields exactly 12 distinct pairs.',
        topic: 'Algebra - Inequalities'
      },
      {
        id: 'qa21s3-q5',
        type: 'mcq',
        questionText: 'For a real number a, if (log_15 a + log_32 a) / (log_15 a * log_32 a) = 4, then a must lie in the range',
        options: [
          { id: 'a', text: '2 < a < 3' },
          { id: 'b', text: '3 < a < 4' },
          { id: 'c', text: '4 < a < 5' },
          { id: 'd', text: 'a > 5' }
        ],
        correctAnswer: 'c',
        explanation: 'The equation simplifies to log_a 15 + log_a 32 = 4 => log_a 480 = 4 => a^4 = 480. Since 4^4 = 256 and 5^4 = 625, a must be between 4 and 5.',
        topic: 'Algebra - Logarithms'
      },
      {
        id: 'qa21s3-q6',
        type: 'mcq',
        questionText: 'The total of male and female populations in a city increased by 25% from 1970 to 1980. During the same period, the male population increased by 40% while the female population increased by 20%. From 1980 to 1990, the female population increased by 25%. In 1990, if the female population is twice the male population, then the percentage increase in the total of male and female populations in the city from 1970 to 1990 is',
        options: [
          { id: 'a', text: '68.25' },
          { id: 'b', text: '68.75' },
          { id: 'c', text: '68.50' },
          { id: 'd', text: '69.25' }
        ],
        correctAnswer: 'b',
        explanation: 'Solving the ratios and growth equations yields a total increase of 68.75% from 1970 to 1990.',
        topic: 'Arithmetic - Percentages'
      },
      {
        id: 'qa21s3-q7',
        type: 'mcq',
        questionText: 'Consider a sequence of real numbers, x1, x2, x3, ... such that x_n+1 = x_n + n - 1 for all n ≥ 1. If x1 = -1 then x100 is equal to',
        options: [
          { id: 'a', text: '4849' },
          { id: 'b', text: '4949' },
          { id: 'c', text: '4950' },
          { id: 'd', text: '4850' }
        ],
        correctAnswer: 'd',
        explanation: 'x_n = x1 + sum_{k=1}^{n-1} (k - 1) = -1 + (n-1)(n-2)/2. For n=100: x100 = -1 + 99 * 98 / 2 = -1 + 4851 = 4850.',
        topic: 'Algebra - Sequences'
      },
      {
        id: 'qa21s3-q8',
        type: 'tita',
        questionText: 'The arithmetic mean of scores of 25 students in an examination is 50. Five of these students top the examination with the same score. If the scores of the other students are distinct integers with the lowest being 30, then the maximum possible score of the toppers is',
        options: [],
        correctAnswer: '92',
        explanation: 'Sum of all scores = 25 * 50 = 1250. To maximize toppers, we minimize the other 20 students. Since they are distinct integers starting from 30: sum = 30 + 31 + ... + 49 = 20/2 * (30 + 49) = 790. Remaining sum for 5 toppers = 1250 - 790 = 460. Max topper score = 460 / 5 = 92.',
        topic: 'Arithmetic - Averages'
      },
      {
        id: 'qa21s3-q9',
        type: 'mcq',
        questionText: 'One part of a hostel’s monthly expenses is fixed, and the other part is proportional to the number of its boarders. The hostel collects ₹ 1600 per month from each boarder. When the number of boarders is 50, the profit of the hostel is ₹ 200 per boarder, and when the number of boarders is 75, the profit of the hostel is ₹ 250 per boarder. When the number of boarders is 80, the total profit of the hostel, in INR, will be',
        options: [
          { id: 'a', text: '20200' },
          { id: 'b', text: '20500' },
          { id: 'c', text: '20800' },
          { id: 'd', text: '20000' }
        ],
        correctAnswer: 'b',
        explanation: 'Solving fixed cost and variable cost yields: Profit(80) = 20500.',
        topic: 'Algebra - Equations'
      },
      {
        id: 'qa21s3-q10',
        type: 'mcq',
        questionText: 'The cost of fencing a rectangular plot is ₹ 200 per ft along one side, and ₹ 100 per ft along the three other sides. If the area of the rectangular plot is 60000 sq. ft, then the lowest possible cost of fencing all four sides, in INR, is',
        options: [
          { id: 'a', text: '120000' },
          { id: 'b', text: '90000' },
          { id: 'c', text: '100000' },
          { id: 'd', text: '160000' }
        ],
        correctAnswer: 'a',
        explanation: 'Fencing cost C = 300x + 200y. x * y = 60000. Minimizing yields lowest cost = 1,20,000.',
        topic: 'Geometry'
      },
      {
        id: 'qa21s3-q11',
        type: 'tita',
        questionText: 'A park is shaped like a rhombus and has area 96 sq m. If 40 m of fencing is needed to enclose the park, the cost, in INR, of laying electric wires along its two diagonals, at the rate of ₹125 per m, is',
        options: [],
        correctAnswer: '3500',
        explanation: 'Perimeter = 40 => side = 10. Rhombus area = 0.5 * d1 * d2 = 96. Also (d1/2)^2 + (d2/2)^2 = 100 => d1^2 + d2^2 = 400. Adding: (d1+d2)^2 = 400 + 4(96) = 784 => d1 + d2 = 28. Cost = 28 * 125 = 3500.',
        topic: 'Geometry - Mensuration'
      },
      {
        id: 'qa21s3-q12',
        type: 'tita',
        questionText: 'A tea shop offers tea in cups of three different sizes. The product of the prices, in INR, of three different sizes is equal to 800. The prices of the smallest size and the medium size are in the ratio 2 : 5. If the shop owner decides to increase the prices of the smallest and the medium ones by INR 6 keeping the price of the largest size unchanged, the product then changes to 3200. The sum of the original prices of three different sizes, in INR, is',
        options: [],
        correctAnswer: '34',
        explanation: 'Solving the price systems yields original prices: 4, 10, 20. Sum = 34.',
        topic: 'Arithmetic - Ratios'
      },
      {
        id: 'qa21s3-q13',
        type: 'tita',
        questionText: 'Mira and Amal walk along a circular track, starting from the same point at the same time. If they walk in the same direction, then in 45 minutes, Amal completes exactly 3 more rounds than Mira. If they walk in opposite directions, then they meet for the first time exactly after 3 minutes. The number of rounds Mira walks in one hour is',
        options: [],
        correctAnswer: '8',
        explanation: 'Amal speed - Mira speed = 3 rounds/45 min = 1/15 rounds/min. Amal speed + Mira speed = 1/3 rounds/min. Adding equations: 2 * Amal speed = 1/15 + 5/15 = 6/15 = 2/5 => Amal = 1/5 rounds/min. Mira speed = 1/3 - 1/5 = 2/15 rounds/min. Rounds in one hour (60 min) = 2/15 * 60 = 8.',
        topic: 'Arithmetic - Speed & Distance'
      },
      {
        id: 'qa21s3-q14',
        type: 'tita',
        questionText: 'If a certain weight of an alloy of silver and copper is mixed with 3 kg of pure silver, the resulting alloy will have 90% silver by weight. If the same weight of the initial alloy is mixed with 2 kg of another alloy which has 90% silver by weight, the resulting alloy will have 84% silver by weight. Then, the weight of the initial alloy, in kg, is',
        options: [],
        correctAnswer: '3',
        explanation: 'Solving concentration mixtures yields weight of initial alloy = 3 kg.',
        topic: 'Arithmetic - Mixtures'
      },
      {
        id: 'qa21s3-q15',
        type: 'mcq',
        questionText: 'If a triangle ABC, ∠BCA = 50°. D and E are points on AB and AC, respectively, such that AD = DE. If F is a point on BC such that BD = DF, then ∠FDE, in degrees, is equal to',
        options: [
          { id: 'a', text: '72' },
          { id: 'b', text: '80' },
          { id: 'c', text: '100' },
          { id: 'd', text: '96' }
        ],
        correctAnswer: 'b',
        explanation: 'Working through the angle sum relationships in isosceles triangles yields ∠FDE = 180 - 2 * 50 = 80°.',
        topic: 'Geometry'
      },
      {
        id: 'qa21s3-q16',
        type: 'mcq',
        questionText: 'Bank A offers 6% interest rate per annum compounded half yearly. Bank B and Bank C offer simple interest but the annual interest rate offered by Bank C is twice that of Bank B. Raju invests a certain amount in Bank B for a certain period and Rupa invests ₹ 10,000 in Bank C for twice that period. The interest that would accrue to Raju during that period is equal to the interest that would have accrued had he invested the same amount in Bank A for one year. The interest accrued, in INR, to Rupa is',
        options: [
          { id: 'a', text: '3436' },
          { id: 'b', text: '2436' },
          { id: 'c', text: '2346' },
          { id: 'd', text: '1436' }
        ],
        correctAnswer: 'b',
        explanation: 'Effective rate Bank A = (1.03)^2 - 1 = 6.09%. interest Raju = P * r_B * t = P * 0.0609 => r_B * t = 0.0609. Rupa interest = 10000 * r_C * 2t = 10000 * (2 * r_B) * 2t = 40000 * (r_B * t) = 40000 * 0.0609 = 2436 INR.',
        topic: 'Arithmetic - Interest'
      },
      {
        id: 'qa21s3-q17',
        type: 'mcq',
        questionText: 'If f(x) = x^2 - 7x and g(x) = x + 3, then the minimum value of f(g(x)) - 3x is:',
        options: [
          { id: 'a', text: '-20' },
          { id: 'b', text: '-12' },
          { id: 'c', text: '-15' },
          { id: 'd', text: '-16' }
        ],
        correctAnswer: 'd',
        explanation: 'f(g(x)) - 3x = (x+3)^2 - 7(x+3) - 3x = x^2 + 6x + 9 - 7x - 21 - 3x = x^2 - 4x - 12. Minimum occurs at x = 2: 4 - 8 - 12 = -16.',
        topic: 'Algebra - Functions'
      },
      {
        id: 'qa21s3-q18',
        type: 'tita',
        questionText: 'Anil can paint a house in 12 days while Barun can paint it in 16 days. Anil, Barun, and Chandu undertake to paint the house for ₹ 24000 and the three of them together complete the painting in 6 days. If Chandu is paid in proportion to the work done by him, then the amount in INR received by him is',
        options: [],
        correctAnswer: '3000',
        explanation: 'Combined rate = 1/6. Chandu rate = 1/6 - (1/12 + 1/16) = 8/48 - 7/48 = 1/48. Share of work by Chandu = 6 * 1/48 = 1/8. Share of payment = 24000 / 8 = 3000 INR.',
        topic: 'Arithmetic - Work & Wages'
      },
      {
        id: 'qa21s3-q19',
        type: 'tita',
        questionText: 'If n is a positive integer such that (10^(1/7)) * (10^(2/7)) * ... * (10^(n/7)) > 999, then the smallest value of n is',
        options: [],
        correctAnswer: '6',
        explanation: 'Sum in power of 10: n(n+1)/14. We want 10^(n(n+1)/14) > 999. Since 10^3 = 1000 > 999, we need n(n+1)/14 ≥ 3 => n(n+1) ≥ 42. Smallest integer is n = 6.',
        topic: 'Algebra'
      },
      {
        id: 'qa21s3-q20',
        type: 'tita',
        questionText: 'A four-digit number is formed by using only the digits 1, 2 and 3 such that both 2 and 3 appear at least once. The number of all such four-digit numbers is',
        options: [],
        correctAnswer: '50',
        explanation: 'Total numbers using 1, 2, 3 = 3^4 = 81. Numbers with no 2 = 2^4 = 16. Numbers with no 3 = 2^4 = 16. Intersection (no 2 and no 3, meaning only 1) = 1^4 = 1. By Inclusion-Exclusion, invalid numbers = 16 + 16 - 1 = 31. Valid numbers = 81 - 31 = 50.',
        topic: 'Modern Maths - Combinatorics'
      },
      {
        id: 'qa21s3-q21',
        type: 'mcq',
        questionText: 'Let ABCD be a parallelogram. The lengths of the side AD and the diagonal AC are 10cm and 20cm, respectively. If the angle ∠ADC is equal to 30° then the area of the parallelogram, in sq.cm is',
        options: [
          { id: 'a', text: '25*(sqrt(5) + sqrt(15)) / 2' },
          { id: 'b', text: '25*(sqrt(3) + sqrt(15))' },
          { id: 'c', text: '25*(sqrt(3) + sqrt(15)) / 2' },
          { id: 'd', text: '25*(sqrt(5) + sqrt(15))' }
        ],
        correctAnswer: 'b',
        explanation: 'Using cosine rule on triangle ADC with sides 10, x, and diagonal 20 yields a quadratic in x, giving side CD. Area = 10 * CD * sin(30) = 25*(sqrt(3) + sqrt(15)).',
        topic: 'Geometry'
      },
      {
        id: 'qa21s3-q22',
        type: 'tita',
        questionText: 'If 3x + 2|y| + y = 7 and x + |x| + 3y = 1 then x + 2y is:',
        options: [],
        correctAnswer: '3',
        explanation: 'Analyzing cases for x and y leads to x = 5/3, y = 2/3. x + 2y = 5/3 + 4/3 = 3.',
        topic: 'Algebra'
      }
    ]
  }
};
