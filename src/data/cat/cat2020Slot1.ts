import type { PyqPaper } from './cat2024Slot1';

export const cat2020Slot1: PyqPaper = {
  id: 'cat-2020-slot-1',
  title: 'CAT 2020 Slot 1',
  year: 2020,
  durationMinutes: 120,
  sections: {
    VARC: [
      {
        id: 'varc20-q1',
        type: 'mcq',
        passage: `In the late 1960s, while studying the northern-elephant-seal population along the coasts of Mexico and California, Burney Le Boeuf and his colleagues couldn’t help but notice that the threat calls of males at some sites sounded different from those of males at other sites. . . . That was the first time dialects were documented in a nonhuman mammal. . . .

All the northern elephant seals that exist today are descendants of the small herd that survived on Isla Guadalupe [after the near extinction of the species in the nineteenth century]. As that tiny population grew, northern elephant seals started to recolonize former breeding locations. It was precisely on the more recently colonized islands where Le Boeuf found that the tempos of the male vocal displays showed stronger differences to the ones from Isla Guadalupe, the founder colony.

In order to test the reliability of these dialects over time, Le Boeuf and other researchers visited Año Nuevo Island in California—the island where males showed the slowest pulse rates in their calls—every winter from 1968 to 1972. “What we found is that the pulse rate increased, but it still remained relatively slow compared to the other colonies we had measured in the past” Le Boeuf told me.

At the individual level, the pulse of the calls stayed the same: A male would maintain his vocal signature throughout his lifetime. But the average pulse rate was changing. Immigration could have been responsible for this increase, as in the early 1970s, 43 percent of the males on Año Nuevo had come from southern rookeries that had a faster pulse rate. This led Le Boeuf and his collaborator, Lewis Petrinovich, to deduce that the dialects were, perhaps, a result of isolation over time, after the breeding sites had been recolonized. For instance, the first settlers of Año Nuevo could have had, by chance, calls with low pulse rates. At other sites, where the scientists found faster pulse rates, the opposite would have happened—seals with faster rates would have happened to arrive first.

As the population continued to expand and the islands kept on receiving immigrants from the original population, the calls in all locations would have eventually regressed to the average pulse rate of the founder colony. In the decades that followed, scientists noticed that the geographical variations reported in 1969 were not obvious anymore. . . . In the early 2010s, while studying northern elephant seals on Año Nuevo Island, [researcher Caroline] Casey noticed, too, that what Le Boeuf had heard decades ago was not what she heard now. . . . By performing more sophisticated statistical analyses on both sets of data, [Casey and Le Boeuf] confirmed that dialects existed back then but had vanished. Yet there are other differences between the males from the late 1960s and their great-great grandsons: Modern males exhibit more individual diversity, and their calls are more complex. While 50 years ago the drumming pattern was quite simple and the dialects denoted just a change in tempo, Casey explained, the calls recorded today have more complex structures, sometimes featuring doublets or triplets. . . .`,
        questionText: 'From the passage it can be inferred that the call pulse rate of male northern elephant seals in the southern rookeries was faster because:',
        options: [
          { id: 'a', text: 'a large number of male northern elephant seals from Año Nuevo Island might have migrated to the southern rookeries to recolonise them.' },
          { id: 'b', text: 'a large number of male northern elephant seals migrated from the southern rookeries to Año Nuevo Island in the early 1970s.' },
          { id: 'c', text: 'the male northern elephant seals of Isla Guadalupe with faster call pulse rates might have been the original settlers of the southern rookeries.' },
          { id: 'd', text: 'the calls of male northern elephant seals in the southern rookeries have more sophisticated structures, containing doublets and triplets.' }
        ],
        correctAnswer: 'c',
        explanation: 'The passage explains that dialects arose by chance based on the initial settlers: seals with faster rates happened to arrive first at the southern rookeries.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q2',
        type: 'mcq',
        passage: `In the late 1960s, while studying the northern-elephant-seal population along the coasts of Mexico and California... [Same Passage]`,
        questionText: 'Which one of the following conditions, if true, could have ensured that male northern elephant seal dialects did not disappear?',
        options: [
          { id: 'a', text: 'The call tempo of individual immigrant male seals changed to match the average tempo of resident male seals in the host colony.' },
          { id: 'b', text: 'Besides Isla Guadalupe, there was one more founder colony with the same average male call tempo from which male seals migrated to various other colonies.' },
          { id: 'c', text: 'The call tempo of individual male seals in host colonies changed to match the average call tempo of immigrant male seals.' },
          { id: 'd', text: 'Besides Isla Guadalupe, there was one more surviving colony with the same average male call tempo from which no migration took place.' }
        ],
        correctAnswer: 'a',
        explanation: 'If immigrant seals adapted their tempo to match the resident host colony tempo, the distinct local dialects would not have regressed and disappeared.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q3',
        type: 'mcq',
        passage: `In the late 1960s, while studying the northern-elephant-seal population along the coasts of Mexico and California... [Same Passage]`,
        questionText: 'Which one of the following best sums up the overall history of transformation of male northern elephant seal calls?',
        options: [
          { id: 'a', text: 'The calls have transformed from exhibiting simple composition, great individual variety, and less regional variety to complex composition, less individual variety, and great regional variety.' },
          { id: 'b', text: 'Owing to migrations in the aftermath of near species extinction, the average call pulse rates in the recolonised breeding locations exhibited a gradual increase until they matched the tempo at the founding colony.' },
          { id: 'c', text: 'The calls have transformed from exhibiting simple composition, less individual variety, and great regional variety to complex composition, great individual variety, and less regional variety.' },
          { id: 'd', text: 'Owing to migrations in the aftermath of near species extinction, the calls have transformed from exhibiting complex composition, less individual variety, and great regional variety to simple composition, less individual variety, and great regional variety.' }
        ],
        correctAnswer: 'c',
        explanation: 'The passage concludes: calls went from simple composition, less individual variety & great regional dialects to complex structures, higher individual diversity & disappeared regional dialects.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q4',
        type: 'mcq',
        passage: `In the late 1960s, while studying the northern-elephant-seal population along the coasts of Mexico and California... [Same Passage]`,
        questionText: 'All of the following can be inferred from Le Boeuf’s study as described in the passage EXCEPT that:',
        options: [
          { id: 'a', text: 'male northern elephant seals might not have exhibited dialects had they not become nearly extinct in the nineteenth century.' },
          { id: 'b', text: 'the average call pulse rate of male northern elephant seals at Año Nuevo Island increased from the early 1970s till the disappearance of dialects.' },
          { id: 'c', text: 'the influx of new northern elephant seals into Año Nuevo Island would have soon made the call pulse rate of its male seals exceed that of those at Isla Guadalupe.' },
          { id: 'd', text: 'changes in population and migration had no effect on the call pulse rate of individual male northern elephant seals.' }
        ],
        correctAnswer: 'c',
        explanation: 'The influx caused rates to regress towards the founder colony average, not exceed it.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q5',
        type: 'mcq',
        passage: `Vocabulary used in speech or writing organizes itself in seven parts of speech (eight, if you count interjections such as Oh! and Gosh! and Fuhgeddaboudit!). Communication composed of these parts of speech must be organized by rules of grammar upon which we agree. When these rules break down, confusion and misunderstanding result. Bad grammar produces bad sentences. My favorite example from Strunk and White is this one: “As a mother of five, with another one on the way, my ironing board is always up.”

Nouns and verbs are the two indispensable parts of writing. Without one of each, no group of words can be a sentence, since a sentence is, by definition, a group of words containing a subject (noun) and a predicate (verb); these strings of words begin with a capital letter, end with a period, and combine to make a complete thought which starts in the writer’s head and then leaps to the reader’s.

Must you write complete sentences each time, every time? Perish the thought. If your work consists only of fragments and floating clauses, the Grammar Police aren’t going to come and take you away. Even William Strunk, that Mussolini of rhetoric, recognized the delicious pliability of language. “It is an old observation,” he writes, “that the best writers sometimes disregard the rules of rhetoric.” Yet he goes on to add this thought, which I urge you to consider: “Unless he is certain of doing well, [the writer] will probably do best to follow the rules.”

The telling clause here is Unless he is certain of doing well. If you don’t have a rudimentary grasp of how the parts of speech translate into coherent sentences, how can you be certain that you are doing well? How will you know if you’re doing ill, for that matter? The answer, of course, is that you can’t, you won’t. One who does grasp the rudiments of grammar finds a comforting simplicity at its heart, where there need be only nouns, the words that name, and verbs, the words that act.

Take any noun, put it with any verb, and you have a sentence. It never fails. Rocks explode. Jane transmits. Mountains float. These are all perfect sentences. Many such thoughts make little rational sense, but even the stranger ones (Plums deify!) have a kind of poetic weight that’s nice. The simplicity of noun-verb construction is useful—at the very least it can provide a safety net for your writing. Strunk and White caution against too many simple sentences in a row, but simple sentences provide a path you can follow when you fear getting lost in the tangles of rhetoric—all those restrictive and nonrestrictive clauses, those modifying phrases, those appositives and compound-complex sentences. If you start to freak out at the sight of such unmapped territory (unmapped by you, at least), just remind yourself that rocks explode, Jane transmits, mountains float, and plums deify. Grammar is . . . the pole you grab to get your thoughts up on their feet and walking.`,
        questionText: 'Inferring from the passage, the author could be most supportive of which one of the following practices?',
        options: [
          { id: 'a', text: 'The critique of standardised rules of punctuation and capitalisation.' },
          { id: 'b', text: 'A campaign demanding that a writer’s creative license should allow the breaking of grammatical rules.' },
          { id: 'c', text: 'A Creative Writing course that focuses on how to avoid the use of rhetoric.' },
          { id: 'd', text: 'The availability of language software that will standardise the rules of grammar as an aid to writers' }
        ],
        correctAnswer: 'd',
        explanation: 'The author advocates using grammar as a supportive foundation/tool for clear writing.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q6',
        type: 'mcq',
        passage: `Vocabulary used in speech or writing... [Same Passage]`,
        questionText: '“Take any noun, put it with any verb, and you have a sentence. It never fails. Rocks explode. Jane transmits. Mountains float.” None of the following statements can be seen as similar EXCEPT:',
        options: [
          { id: 'a', text: 'Take an apple tree, plant it in a field, and you have an orchard.' },
          { id: 'b', text: 'A group of nouns arranged in a row becomes a sentence.' },
          { id: 'c', text: 'A collection of people with the same sports equipment is a sports team.' },
          { id: 'd', text: 'Take any vegetable, put some spices in it, and you have a dish.' }
        ],
        correctAnswer: 'd',
        explanation: 'Combining any element of Category A (vegetable/noun) with Category B (spices/verb) yields a complete outcome (dish/sentence).',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q7',
        type: 'mcq',
        passage: `Vocabulary used in speech or writing... [Same Passage]`,
        questionText: 'All of the following statements can be inferred from the passage EXCEPT that:',
        options: [
          { id: 'a', text: 'the primary purpose of grammar is to ensure that sentences remain simple.' },
          { id: 'b', text: 'the subject–predicate relation is the same as the noun–verb relation.' },
          { id: 'c', text: '“Grammar Police” is a metaphor for critics who focus on linguistic rules.' },
          { id: 'd', text: 'sentences do not always have to be complete.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage does not claim grammar\'s primary purpose is to keep sentences simple, but to provide clarity and coherence.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q8',
        type: 'mcq',
        passage: `Vocabulary used in speech or writing... [Same Passage]`,
        questionText: 'Which one of the following quotes best captures the main concern of the passage?',
        options: [
          { id: 'a', text: '“Bad grammar produces bad sentences.”' },
          { id: 'b', text: '“The telling clause here is Unless he is certain of doing well.”' },
          { id: 'c', text: '“Nouns and verbs are the two indispensable parts of writing. Without one of each, no group of words can be a sentence . . .”' },
          { id: 'd', text: '“Strunk and White caution against too many simple sentences in a row, but simple sentences provide a path you can follow when you fear getting lost in the tangles of rhetoric . . .”' }
        ],
        correctAnswer: 'a',
        explanation: 'The opening thesis "Bad grammar produces bad sentences" captures the central theme of establishing grammar as essential.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q9',
        type: 'mcq',
        passage: `Vocabulary used in speech or writing... [Same Passage]`,
        questionText: 'Which one of the following statements, if false, could be seen as supporting the arguments in the passage?',
        options: [
          { id: 'a', text: 'An understanding of grammar helps a writer decide if she/he is writing well or not.' },
          { id: 'b', text: 'Perish the thought that complete sentences necessarily need nouns and verbs!' },
          { id: 'c', text: 'Regarding grammar, women writers tend to be more attentive to method and accuracy.' },
          { id: 'd', text: 'It has been observed that writers sometimes disregard the rules of rhetoric.' }
        ],
        correctAnswer: 'b',
        explanation: 'If Option B ("Perish the thought that complete sentences need nouns and verbs!") is false, it means complete sentences DO need nouns and verbs, which directly supports the passage.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q10',
        type: 'mcq',
        passage: `Few realise that the government of China, governing an empire of some 60 million people during the Tang dynasty (618–907), implemented a complex financial system that recognised grain, coins and textiles as money. . . . Coins did have certain advantages: they were durable, recognisable and provided a convenient medium of exchange, especially for smaller transactions. However, there were also disadvantages. A continuing shortage of copper meant that government mints could not produce enough coins for the entire empire, to the extent that for most of the dynasty’s history, coins constituted only a tenth of the money supply. One of the main objections to calls for taxes to be paid in coin was that peasant producers who could weave cloth or grow grain – the other two major currencies of the Tang –would not be able to produce coins, and therefore would not be able to pay their taxes. . . .

As coins had advantages and disadvantages, so too did textiles. If in circulation for a long period of time, they could show signs of wear and tear. Stained, faded and torn bolts of textiles had less value than a brand new bolt. Furthermore, a full bolt had a particular value. If consumers cut textiles into smaller pieces to buy or sell something worth less than a full bolt, that, too, greatly lessened the value of the textiles. Unlike coins, textiles could not be used for small transactions; as [an official] noted, textiles could not “be exchanged by the foot and the inch” . . .

But textiles had some advantages over coins. For a start, textile production was widespread and there were fewer problems with the supply of textiles. For large transactions, textiles weighed less than their equivalent in coins since a string of coins . . . could weigh as much as 4 kg. Furthermore, the dimensions of a bolt of silk held remarkably steady from the third to the tenth century: 56 cm wide and 12 m long . . . The values of different textiles were also more stable than the fluctuating values of coins. . . .

The government also required the use of textiles for large transactions. Coins, on the other hand, were better suited for smaller transactions, and possibly, given the costs of transporting coins, for a more local usage. Grain, because it rotted easily, was not used nearly as much as coins and textiles, but taxpayers were required to pay grain to the government as a share of their annual tax obligations, and official salaries were expressed in weights of grain. . . .

In actuality, our own currency system today has some similarities even as it is changing in front of our eyes. . . . We have cash – coins for small transactions like paying for parking at a meter, and banknotes for other items; cheques and debit/credit cards for other, often larger, types of payments. At the same time, we are shifting to electronic banking and making payments online. Some young people never use cash [and] do not know how to write a cheque . . .`,
        questionText: 'According to the passage, the modern currency system shares all the following features with that of the Tang, EXCEPT that:',
        options: [
          { id: 'a', text: 'it uses different materials as currency.' },
          { id: 'b', text: 'it is undergoing transformation.' },
          { id: 'c', text: 'its currencies fluctuate in value over time.' },
          { id: 'd', text: 'it uses different currencies for different situations.' }
        ],
        correctAnswer: 'b',
        explanation: 'Tang currency system was stable and static with 3 fixed currencies, whereas modern currency is undergoing rapid transformation into digital banking.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q11',
        type: 'mcq',
        passage: `Few realise that the government of China... [Same Passage]`,
        questionText: 'In the context of the passage, which one of the following can be inferred with regard to the use of currency during the Tang era?',
        options: [
          { id: 'a', text: 'Currency that deteriorated easily was not used for official work.' },
          { id: 'b', text: 'Copper coins were more valuable and durable than textiles.' },
          { id: 'c', text: 'Currency usage was similar to that of modern times.' },
          { id: 'd', text: 'Grains were the most used currency because of government requirements.' }
        ],
        correctAnswer: 'c',
        explanation: 'The passage explicitly draws similarities between Tang multi-medium currency usage and modern tiered payments.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q12',
        type: 'mcq',
        passage: `Few realise that the government of China... [Same Passage]`,
        questionText: 'When discussing textiles as currency in the Tang period, the author uses the words “steady” and “stable” to indicate all of the following EXCEPT:',
        options: [
          { id: 'a', text: 'reliable transportation.' },
          { id: 'b', text: 'reliable supply.' },
          { id: 'c', text: 'reliable measurements.' },
          { id: 'd', text: 'reliable quality.' }
        ],
        correctAnswer: 'a',
        explanation: 'Steady and stable referred to standard bolt measurements, supply, and non-fluctuating value, not transportation ease.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q13',
        type: 'mcq',
        passage: `Few realise that the government of China... [Same Passage]`,
        questionText: 'During the Tang period, which one of the following would not be an economically sound decision for a small purchase in the local market that is worth one-eighth of a bolt of cloth?',
        options: [
          { id: 'a', text: 'Paying with a faded bolt of cloth that has approximately the same value.' },
          { id: 'b', text: 'Making the payment with the appropriate weight of grain.' },
          { id: 'c', text: 'Using coins issued by the government to make the payment.' },
          { id: 'd', text: 'Cutting one-eighth of the fabric from a new bolt to pay the amount.' }
        ],
        correctAnswer: 'd',
        explanation: 'Cutting fabric from a new bolt greatly diminished the total value of the bolt, making it economically unsound.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q14',
        type: 'mcq',
        passage: `The word ‘anarchy’ comes from the Greek anarkhia, meaning contrary to authority or without a ruler, and was used in a derogatory sense until 1840, when it was adopted by Pierre-Joseph Proudhon to describe his political and social ideology. Proudhon argued that organization without government was both possible and desirable. In the evolution of political ideas, anarchism can be seen as an ultimate projection of both liberalism and socialism, and the differing strands of anarchist thought can be related to their emphasis on one or the other of these.

Historically, anarchism arose not only as an explanation of the gulf between the rich and the poor in any community, and of the reason why the poor have been obliged to fight for their share of a common inheritance, but as a radical answer to the question ‘What went wrong?’ that followed the ultimate outcome of the French Revolution. It had ended not only with a reign of terror and the emergence of a newly rich ruling caste, but with a new adored emperor, Napoleon Bonaparte, strutting through his conquered territories.

The anarchists and their precursors were unique on the political Left in affirming that workers and peasants, grasping the chance that arose to bring an end to centuries of exploitation and tyranny, were inevitably betrayed by the new class of politicians, whose first priority was to re-establish a centralized state power. After every revolutionary uprising, usually won at a heavy cost for ordinary populations, the new rulers had no hesitation in applying violence and terror, a secret police, and a professional army to maintain their control.

For anarchists the state itself is the enemy, and they have applied the same interpretation to the outcome of every revolution of the 19th and 20th centuries. This is not merely because every state keeps a watchful and sometimes punitive eye on its dissidents, but because every state protects the privileges of the powerful.

The mainstream of anarchist propaganda for more than a century has been anarchistcommunism, which argues that property in land, natural resources, and the means of production should be held in mutual control by local communities, federating for innumerable joint purposes with other communes. It differs from state socialism in opposing the concept of any central authority. Some anarchists prefer to distinguish between anarchist-communism and collectivist anarchism in order to stress the obviously desirable freedom of an individual or family to possess the resources needed for living, while not implying the right to own the resources needed by others. . . .

There are, unsurprisingly, several traditions of individualist anarchism, one of them deriving from the ‘conscious egoism’ of the German writer Max Stirner (1806–56), and another from a remarkable series of 19th-century American figures who argued that in protecting our own autonomy and associating with others for common advantages, we are promoting the good of all. These thinkers differed from free-market liberals in their absolute mistrust of American capitalism, and in their emphasis on mutualism.`,
        questionText: 'The author believes that the new ruling class of politicians betrayed the principles of the French Revolution, but does not specify in what way. In the context of the passage, which statement below is the likeliest explanation of that betrayal?',
        options: [
          { id: 'a', text: 'The new ruling class was constituted mainly of anarchists who were against the destructive impact of the Revolution on the market.' },
          { id: 'b', text: 'The anarchists did not want a new ruling class, but were not politically strong enough to stop them.' },
          { id: 'c', text: 'The new ruling class struck a deal with the old ruling class to share power between them.' },
          { id: 'd', text: 'The new ruling class rode to power on the strength of the workers’ revolutionary anger, but then turned to oppress that very class.' }
        ],
        correctAnswer: 'd',
        explanation: 'Option D captures betrayal: riding the workers\' revolution to power and then turning around to oppress them with centralized state force.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q15',
        type: 'mcq',
        passage: `The word ‘anarchy’ comes from the Greek... [Same Passage]`,
        questionText: 'Which one of the following best expresses the similarity between American individualist anarchists and free-market liberals as well as the difference between the former and the latter?',
        options: [
          { id: 'a', text: 'Both reject the regulatory power of the state; but the former favour a people’s state, while the latter favour state intervention in markets.' },
          { id: 'b', text: 'Both prioritise individual autonomy; but the former also emphasise mutual dependence, while the latter do not do so.' },
          { id: 'c', text: 'Both are sophisticated arguments for capitalism; but the former argue for a morally upright capitalism, while the latter argue that the market is the only morality.' },
          { id: 'd', text: 'Both are founded on the moral principles of altruism; but the latter conceive of the market as a force too mystical for the former to comprehend.' }
        ],
        correctAnswer: 'b',
        explanation: 'Both value individual autonomy, but American individualist anarchists emphasized mutualism while free-market liberals mistrusted it.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q16',
        type: 'mcq',
        passage: `The word ‘anarchy’ comes from the Greek... [Same Passage]`,
        questionText: 'The author makes all of the following arguments in the passage, EXCEPT:',
        options: [
          { id: 'a', text: 'The failure of the French Revolution was because of its betrayal by the new class of politicians who emerged from it.' },
          { id: 'b', text: 'The popular perception of anarchism as espousing lawlessness and violence comes from a mainstream mistrust of collectivism.' },
          { id: 'c', text: 'Individualist anarchism is actually constituted of many streams, all of which focus on the autonomy of the individual.' },
          { id: 'd', text: 'For anarchists, the state is the enemy because all states apply violence and terror to maintain their control.' }
        ],
        correctAnswer: 'b',
        explanation: 'Option B is NOT argued by the author in the passage.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q17',
        type: 'mcq',
        passage: `The word ‘anarchy’ comes from the Greek... [Same Passage]`,
        questionText: 'According to the passage, what is the one idea that is common to all forms of anarchism?',
        options: [
          { id: 'a', text: 'There is no idea common to all forms of anarchism; that is why it is anarchic.' },
          { id: 'b', text: 'They all derive from the work of Pierre-Joseph Proudhon.' },
          { id: 'c', text: 'They are all opposed to the centralisation of power in the state.' },
          { id: 'd', text: 'They all focus on the primacy of the power of the individual.' }
        ],
        correctAnswer: 'c',
        explanation: 'For all anarchists, state centralisation of power is the primary enemy.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q18',
        type: 'mcq',
        passage: `The word ‘anarchy’ comes from the Greek... [Same Passage]`,
        questionText: 'Of the following sets of concepts, identify the set that is conceptually closest to the concerns of the passage.',
        options: [
          { id: 'a', text: 'Revolution, State, Strike, Egoism.' },
          { id: 'b', text: 'Revolution, State, Protection, Liberals.' },
          { id: 'c', text: 'Anarchism, State, Individual, Freedom.' },
          { id: 'd', text: 'Anarchism, Betrayal, Power, State.' }
        ],
        correctAnswer: 'c',
        explanation: 'Anarchism, State, Individual, and Freedom capture the exact conceptual domain discussed.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc20-q19',
        type: 'tita',
        questionText: `The four sentences (labelled 1, 2, 3, 4) below, when properly sequenced would yield a coherent paragraph. Decide on the proper sequencing of the order of the sentences and key in the sequence of the four numbers as your answer:

1. Relying on narrative structure alone, indigenous significances of nineteenth century San folktales are hard to determine.
2. Using their supernatural potency, benign shamans transcend the levels of the San cosmos in order to deal with social conflict and to protect material resources and enjoy a measure of respect that sets them apart from ordinary people.
3. Selected tales reveal that they deal with a form of spiritual conflict that has social implications and concern conflict between people and living or dead malevolent shamans.
4. Meaning can be elicited, and the tales contextualized, by probing beneath the narrative of verbatim, original-language records and exploring the connotations of highly significant words and phrases.`,
        options: [],
        correctAnswer: '1432',
        explanation: 'Sequence 1-4-3-2: 1 introduces San folktales difficulty, 4 explains how meaning is elicited, 3 details spiritual conflicts in tales, 2 concludes with shamans handling conflict.',
        topic: 'Para Jumbles'
      },
      {
        id: 'varc20-q20',
        type: 'tita',
        questionText: `Five jumbled up sentences, related to a topic, are given below. Four of them can be put together to form a coherent paragraph. Identify the odd one out and key in the number of the sentence as your answer:

1. Talk was the most common way for enslaved men and women to subvert the rules of their bondage, to gain more agency than they were supposed to have.
2. Even in conditions of extreme violence and unfreedom, their words remained ubiquitous, ephemeral, irrepressible, and potentially transgressive.
3. Slaves came from societies in which oaths, orations, and invocations carried great potency, both between people and as a connection to the all-powerful spirit world.
4. Freedom of speech and the power to silence may have been preeminent markers of white liberty in Colonies, but at the same time, slavery depended on dialogue: slaves could never be completely muted.
5. Slave-owners obsessed over slave talk, though they could never control it, yet feared its power to bind and inspire—for, as everyone knew, oaths, whispers, and secret conversations bred conspiracy and revolt.`,
        options: [],
        correctAnswer: '3',
        explanation: 'Sentences 4, 5, 1, and 2 form a paragraph about slave speech/talk in colonies. Sentence 3 shifts to African spiritual traditions.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc20-q21',
        type: 'tita',
        questionText: `The four sentences (labelled 1, 2, 3, 4) below, when properly sequenced would yield a coherent paragraph. Decide on the proper sequencing of the order of the sentences and key in the sequence of the four numbers as your answer:

1. Tensions and sometimes conflict remain an issue in and between the 11 states in South East Asia (Brunei Darussalam, Cambodia, Indonesia, Laos, Malaysia, Myanmar, the Philippines, Singapore, Thailand, Timor-Leste and Vietnam).
2. China’s rise as a regional military power and its claims in the South China Sea have become an increasingly pressing security concern for many South East Asian states.
3. Since the 1990s, the security environment of South East Asia has seen both continuity and profound changes.
4. These concerns cause states from outside the region to take an active interest in South East Asian security.`,
        options: [],
        correctAnswer: '3124',
        explanation: 'Sequence 3-1-2-4: 3 opens with security environment changes, 1 details 11 states tensions, 2 adds China\'s rise, 4 links "these concerns" to outside powers.',
        topic: 'Para Jumbles'
      },
      {
        id: 'varc20-q22',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

As Soviet power declined, the world became to some extent multipolar, and Europe strove to define an independent identity. What a journey Europe has undertaken to reach this point. It had in every century changed its internal structure and invented new ways of thinking about the nature of international order. Now at the culmination of an era, Europe, in order to participate in it, felt obliged to set aside the political mechanisms through which it had conducted its affairs for three and a half centuries. Impelled also by the desire to cushion the emergent unification of Germany, the new European Union established a common currency in 2002 and a formal political structure in 2004. It proclaimed a Europe united, whole, and free, adjusting its differences by peaceful mechanisms.`,
        options: [
          { id: 'a', text: 'Europe has consistently changed its internal structure to successfully adapt to the changing world order.' },
          { id: 'b', text: 'Europe has consistently changed in keeping with the changing world order and that has culminated in a united Europe.' },
          { id: 'c', text: 'The establishment of a formal political structure in Europe was hastened by the unification of Germany and the emergence of a multipolar world.' },
          { id: 'd', text: 'Europe has chosen to lower political and economic heterogeneity, in order to adapt itself to an emerging multi-polar world.' }
        ],
        correctAnswer: 'd',
        explanation: 'Option D captures the core essence: Europe lowered economic and political heterogeneity (common currency, EU structure) to adapt to the multipolar world.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc20-q23',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

For years, movies and television series like Crime Scene Investigation (CSI) paint an unrealistic picture of the “science of voices.” In the 1994 movie Clear and Present Danger an expert listens to a brief recorded utterance and declares that the speaker is “Cuban, aged 35 to 45, educated in the […] eastern United States.” The recording is then fed to a supercomputer that matches the voice to that of a suspect, concluding that the probability of correct identification is 90%. This sequence sums up a good number of misimpressions about forensic phonetics, which have led to errors in reallife justice. Indeed, that movie scene exemplifies the so-called “CSI effect”—the phenomenon in which judges hold unrealistic expectations of the capabilities of forensic science.`,
        options: [
          { id: 'a', text: 'Although voice recognition is often presented as evidence in legal cases, its scientific basis can be shaky.' },
          { id: 'b', text: 'Movies and televisions have led to the belief that the use of forensic phonetics in legal investigations is robust and fool proof.' },
          { id: 'c', text: 'Voice recognition as used in many movies to identify criminals has been used to identify criminals in real life also.' },
          { id: 'd', text: 'Voice recognition has started to feature prominently in crime-scene intelligence investigations because of movies and television series.' }
        ],
        correctAnswer: 'b',
        explanation: 'Option B accurately captures how movies created the false belief that forensic phonetics is infallible (the CSI effect).',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc20-q24',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

For nearly a century most psychologists have embraced one view of intelligence. Individuals are born with more or less intelligence potential (I.Q.); this potential is heavily influenced by heredity and difficult to alter; experts in measurement can determine a person’s intelligence early in life, currently from paper-and-pencil measures, perhaps eventually from examining the brain in action or even scrutinizing his/her genome. Recently, criticism of this conventional wisdom has mounted. Biologists ask if speaking of a single entity called “intelligence” is coherent and question the validity of measures used to estimate heritability of a trait in humans, who, unlike plants or animals, are not conceived and bred under controlled conditions.`,
        options: [
          { id: 'a', text: 'Biologists have questioned the long-standing view that ‘intelligence’ is a single entity and the attempts to estimate its heritability.' },
          { id: 'b', text: 'Biologists have started questioning psychologists\' view of \'intelligence\' as a measurable immutable characteristic of an individual.' },
          { id: 'c', text: 'Biologists have questioned the view that ‘intelligence’ is a single entity and the ways in which what is inherited.' },
          { id: 'd', text: 'Biologists have criticised that conventional wisdom that individuals are born with more or less intelligence potential.' }
        ],
        correctAnswer: 'a',
        explanation: 'Option A precisely incorporates both critical points raised by biologists: questioning intelligence as a single entity and questioning heritability estimates.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc20-q25',
        type: 'tita',
        questionText: `Five jumbled up sentences, related to a topic, are given below. Four of them can be put together to form a coherent paragraph. Identify the odd one out and key in the number of the sentence as your answer:

1. For feminists, the question of how we read is inextricably linked with the question of what we read.
2. Elaine Showalter’s critique of the literary curriculum is exemplary of this work.
3. Androcentric literature structures the reading experience differently depending on the gender of the reader.
4. The documentation of this realization was one of the earliest tasks undertaken by feminist critics.
5. More specifically, the feminist inquiry into the activity of reading begins with the realization that the literary canon is androcentric, and that this has a profoundly damaging effect on women readers.`,
        options: [],
        correctAnswer: '3',
        explanation: 'Sentences 1, 5, 4, and 2 form a logical progression detailing feminist criticism of reading and literary canons. Sentence 3 is odd.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc20-q26',
        type: 'tita',
        questionText: `The four sentences (labelled 1, 2, 3, 4) below, when properly sequenced would yield a coherent paragraph. Decide on the proper sequencing of the order of the sentences and key in the sequence of the four numbers as your answer:

1. Man has used poisons for assassination purposes ever since the dawn of civilization, against individual enemies but also occasionally against armies.
2. These dangers were soon recognized, and resulted in two international declarations—in 1874 in Brussels and in 1899 in The Hague—that prohibited the use of poisoned weapons.
3. The foundation of microbiology by Louis Pasteur and Robert Koch offered new prospects for those interested in biological weapons because it allowed agents to be chosen and designed on a rational basis.
4. Though treaties were all made in good faith, they contained no means of control, and so failed to prevent interested parties from developing and using biological weapons.`,
        options: [],
        correctAnswer: '1324',
        explanation: 'Sequence 1-3-2-4: 1 introduces historical use of poison, 3 moves to scientific development of biological weapons, 2 states international treaties signed, 4 concludes treaties failed to prevent development.',
        topic: 'Para Jumbles'
      }
    ],
    DILR: [
      {
        id: 'dilr20-q1',
        type: 'mcq',
        passage: `The local office of the APP-CAB company evaluates the performance of five cab drivers, Arun, Barun, Chandan, Damodaran, and Eman for their monthly payment based on ratings in five different parameters (P1 to P5):
P1: Timely arrival, P2: Behaviour, P3: Comfortable ride, P4: Driver's familiarity with route, P5: Value for money.

Final rating = average of ratings across P1 to P5.
Bonus Rules: If a driver gets a rating of 1 in any parameter, he is NOT eligible for bonus. To be eligible for bonus, a driver MUST get a rating of 5 in at least one parameter.

| Driver | P1 | P2 | P3 | P4 | P5 | Fixed Payment (Rs.) | Bonus Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Arun | | | | 4 | | 1,000 | Rs. 250 × Final Rating |
| Barun | 3 | | | | | 1,200 | Rs. 200 × Final Rating |
| Chandan | | | 2 | | | 1,400 | Rs. 100 × Final Rating |
| Damodaran | | 3 | | | | 1,300 | Rs. 150 × Final Rating |
| Eman | | | | | 2 | 1,100 | Rs. 200 × Final Rating |

Additional facts:
1. Arun and Barun have got a rating of 5 in exactly one of the parameters. Chandan has got a rating of 5 in exactly two parameters.
2. None of drivers has got the same rating in three parameters.`,
        questionText: 'If Damodaran does not get a bonus, what is the maximum possible value of his final rating?',
        options: [
          { id: 'a', text: '3.8' },
          { id: 'b', text: '3.4' },
          { id: 'c', text: '3.6' },
          { id: 'd', text: '3.2' }
        ],
        correctAnswer: 'c',
        explanation: 'To get no bonus, Damodaran has no 5-star or has a 1-star rating. Max rating without bonus = (5 + 5 + 3 + 4 + 1)/5 = 18/5 = 3.6.',
        topic: 'Data Interpretation - Optimization & Constraints'
      },
      {
        id: 'dilr20-q2',
        type: 'mcq',
        passage: `The local office of the APP-CAB company evaluates performance... [Same Table & Rules]`,
        questionText: 'If Eman gets a bonus, what is the minimum possible value of his final rating?',
        options: [
          { id: 'a', text: '3.0' },
          { id: 'b', text: '3.2' },
          { id: 'c', text: '2.8' },
          { id: 'd', text: '3.4' }
        ],
        correctAnswer: 'a',
        explanation: 'For Eman to get bonus (at least one 5, no 1s): minimum ratings (5, 2, 2, 3, 3)/5 = 15/5 = 3.0.',
        topic: 'Data Interpretation - Optimization & Constraints'
      },
      {
        id: 'dilr20-q3',
        type: 'mcq',
        passage: `The local office of the APP-CAB company evaluates performance... [Same Table & Rules]`,
        questionText: 'If all five drivers get bonus, what is the minimum possible value of the monthly payment (in rupees) that a driver gets?',
        options: [
          { id: 'a', text: '1740' },
          { id: 'b', text: '1600' },
          { id: 'c', text: '1700' },
          { id: 'd', text: '1750' }
        ],
        correctAnswer: 'c',
        explanation: 'Calculating minimum payouts for all drivers under bonus conditions yields Rs 1700 (for Eman).',
        topic: 'Data Interpretation - Optimization & Constraints'
      },
      {
        id: 'dilr20-q4',
        type: 'mcq',
        passage: `The local office of the APP-CAB company evaluates performance... [Same Table & Rules]`,
        questionText: 'If all five drivers get bonus, what is the maximum possible value of the monthly payment (in rupees) that a driver gets?',
        options: [
          { id: 'a', text: '1960' },
          { id: 'b', text: '1950' },
          { id: 'c', text: '1900' },
          { id: 'd', text: '2050' }
        ],
        correctAnswer: 'a',
        explanation: 'Calculating maximum payouts yields Rs 1960 (for Barun).',
        topic: 'Data Interpretation - Optimization & Constraints'
      },
      {
        id: 'dilr20-q5',
        type: 'mcq',
        passage: `Ten musicians (A, B, C, D, E, F, G, H, I, J) are experts in at least one of the following three percussion instruments: tabla, mridangam, and ghatam.
• 3 are experts in tabla ONLY (not mridangam or ghatam).
• 3 are experts in mridangam ONLY (not tabla or ghatam).
• 1 is an expert in ghatam ONLY (not tabla or mridangam).
• 2 are experts in tabla and mridangam (not ghatam).
• 1 is an expert in tabla and ghatam (not mridangam).

Facts:
1. Both A and B are experts in mridangam, but only one of them is also an expert in tabla.
2. D is an expert in both tabla and ghatam.
3. Both F and G are experts in tabla, but only one of them is also an expert in mridangam.
4. Neither I nor J is an expert in tabla.
5. Neither H nor I is an expert in mridangam, but only one of them is an expert in ghatam.`,
        questionText: 'Who among the following is DEFINITELY an expert in tabla but not in either mridangam or ghatam?',
        options: [
          { id: 'a', text: 'C' },
          { id: 'b', text: 'H' },
          { id: 'c', text: 'A' },
          { id: 'd', text: 'F' }
        ],
        correctAnswer: 'b',
        explanation: 'By Venn diagram distribution, H is uniquely determined to be an expert in ONLY Tabla.',
        topic: 'Logical Reasoning - Venn Diagrams & Distribution'
      },
      {
        id: 'dilr20-q6',
        type: 'mcq',
        passage: `Ten musicians (A, B, C, D, E, F, G, H, I, J)... [Same Rules]`,
        questionText: 'Who among the following is DEFINITELY an expert in mridangam but not in either tabla or ghatam?',
        options: [
          { id: 'a', text: 'B' },
          { id: 'b', text: 'G' },
          { id: 'c', text: 'J' },
          { id: 'd', text: 'E' }
        ],
        correctAnswer: 'c',
        explanation: 'J is uniquely determined to be an expert in ONLY Mridangam.',
        topic: 'Logical Reasoning - Venn Diagrams & Distribution'
      },
      {
        id: 'dilr20-q7',
        type: 'mcq',
        passage: `Ten musicians (A, B, C, D, E, F, G, H, I, J)... [Same Rules]`,
        questionText: 'Which of the following pairs CANNOT have any musician who is an expert in both tabla and mridangam but not in ghatam?',
        options: [
          { id: 'a', text: 'A and B' },
          { id: 'b', text: 'C and F' },
          { id: 'c', text: 'C and E' },
          { id: 'd', text: 'F and G' }
        ],
        correctAnswer: 'c',
        explanation: 'Neither C nor E is an expert in both Tabla and Mridangam.',
        topic: 'Logical Reasoning - Venn Diagrams & Distribution'
      },
      {
        id: 'dilr20-q8',
        type: 'mcq',
        passage: `Ten musicians (A, B, C, D, E, F, G, H, I, J)... [Same Rules]`,
        questionText: 'If C is an expert in mridangam and F is not, then which are the three musicians who are experts in tabla but not in either mridangam or ghatam?',
        options: [
          { id: 'a', text: 'C, E and G' },
          { id: 'b', text: 'C, G and H' },
          { id: 'c', text: 'E, G and H' },
          { id: 'd', text: 'E, F and H' }
        ],
        correctAnswer: 'd',
        explanation: 'Under these conditions, E, F, and H are the three musicians expert in ONLY Tabla.',
        topic: 'Logical Reasoning - Venn Diagrams & Distribution'
      },
      {
        id: 'dilr20-q9',
        type: 'mcq',
        passage: `Four institutes A, B, C, and D had contracts with four vendors W, X, Y, and Z during the ten calendar years from 2010 to 2019. The contracts were either multi-year consecutive contracts or single-year contracts. No institute had more than one contract with the same vendor. Over the decade, each institute got into two contracts with two vendors, and each vendor got into two contracts with two institutes.

Facts:
I. Vendor Z had at least one contract in every year.
II. Vendor X had one or more contracts in every year up to 2015, but no contract in any year after that.
III. Vendor Y had contracts in 2010 and 2019. Vendor W had contracts only in 2012.
IV. There were five contracts in 2012.
V. There were exactly four multi-year contracts: Institute B (7-year), D (4-year), A (3-year), C (3-year). The other four contracts were single-year contracts.
VI. Institute C had one or more contracts in 2012 but did not have any contract in 2011.
VII. Institutes B and D each had exactly one contract in 2012. Institute D did not have any contract in 2010.`,
        questionText: 'In which of the following years were there two or more contracts?',
        options: [
          { id: 'a', text: '2018' },
          { id: 'b', text: '2017' },
          { id: 'c', text: '2015' },
          { id: 'd', text: '2016' }
        ],
        correctAnswer: 'c',
        explanation: 'In 2015, both X (4-yr contract with D ending 2015) and Z (7-yr contract with B) were active (2 contracts).',
        topic: 'Data Interpretation - Matrix Scheduling'
      },
      {
        id: 'dilr20-q10',
        type: 'mcq',
        passage: `Four institutes A, B, C, and D... [Same Rules]`,
        questionText: 'Which of the following is true?',
        options: [
          { id: 'a', text: 'D had a contract with Y in 2019' },
          { id: 'b', text: 'D had a contract with X in 2011' },
          { id: 'c', text: 'B had a contract with Y in 2019' },
          { id: 'd', text: 'B had a contract with Z in 2017' }
        ],
        correctAnswer: 'a',
        explanation: 'Vendor Y had a 1-year contract with D in 2019.',
        topic: 'Data Interpretation - Matrix Scheduling'
      },
      {
        id: 'dilr20-q11',
        type: 'mcq',
        passage: `Four institutes A, B, C, and D... [Same Rules]`,
        questionText: 'In how many years during this period was there only one contract?',
        options: [
          { id: 'a', text: '4' },
          { id: 'b', text: '2' },
          { id: 'c', text: '3' },
          { id: 'd', text: '5' }
        ],
        correctAnswer: 'c',
        explanation: 'In 2016, 2017, and 2018 (3 years), only vendor Z\'s 3-year contract with C was active.',
        topic: 'Data Interpretation - Matrix Scheduling'
      },
      {
        id: 'dilr20-q12',
        type: 'mcq',
        passage: `Four institutes A, B, C, and D... [Same Rules]`,
        questionText: 'What BEST can be concluded about the number of contracts in 2010?',
        options: [
          { id: 'a', text: 'exactly 4' },
          { id: 'b', text: 'at least 4' },
          { id: 'c', text: 'exactly 3' },
          { id: 'd', text: 'at least 3' }
        ],
        correctAnswer: 'c',
        explanation: 'In 2010, exactly 3 contracts were active (A-X, B-Z, B-Y).',
        topic: 'Data Interpretation - Matrix Scheduling'
      },
      {
        id: 'dilr20-q13',
        type: 'mcq',
        passage: `Four institutes A, B, C, and D... [Same Rules]`,
        questionText: 'Which institutes had multiple contracts during the same year?',
        options: [
          { id: 'a', text: 'B and C only' },
          { id: 'b', text: 'A only' },
          { id: 'c', text: 'B only' },
          { id: 'd', text: 'A and B only' }
        ],
        correctAnswer: 'd',
        explanation: 'Institutes A (in 2012) and B (in 2010) had multiple contracts active in the same year.',
        topic: 'Data Interpretation - Matrix Scheduling'
      },
      {
        id: 'dilr20-q14',
        type: 'mcq',
        passage: `Four institutes A, B, C, and D... [Same Rules]`,
        questionText: 'Which institutes and vendors had more than one contracts in any year?',
        options: [
          { id: 'a', text: 'A, D, W, and Z' },
          { id: 'b', text: 'B, W, X, and Z' },
          { id: 'c', text: 'B, D, W, and X' },
          { id: 'd', text: 'A, B, W, and X' }
        ],
        correctAnswer: 'd',
        explanation: 'Institutes A and B, and vendors W and X had >1 contract active in a single year.',
        topic: 'Data Interpretation - Matrix Scheduling'
      },
      {
        id: 'dilr20-q15',
        type: 'mcq',
        passage: `In a certain board examination, six students (Alva, Bithi, Carl, Deep, Esha, Foni) were to appear in five subjects: English, Hindi, Mathematics, Science and Social Science.

Award Policy:
- Appeared in all 5: Awarded marks = actual score.
- Missed 1 exam: Awarded marks = average of best 3 scores among 4 appeared.
- Missed 2 exams: Awarded marks = average of best 2 scores among 3 appeared.

Table of awarded marks:
| Student | English | Hindi | Mathematics | Science | Social Science |
| --- | --- | --- | --- | --- | --- |
| Alva | 80 | 75 | 70 | 75 | 60 |
| Bithi | 90 | 80 | 55 | 85 | 85 |
| Carl | 75 | 80 | 90 | 100 | 90 |
| Deep | 70 | 90 | 100 | 90 | 80 |
| Esha | 80 | 85 | 95 | 60 | 55 |
| Foni | 83 | 72 | 78 | 88 | 83 |

Facts:
I. Four of these students appeared in each of English, Hindi, Science, and Social Science examinations.
II. The student who missed Mathematics did not miss any other examination.
III. One who missed Hindi did not miss any other. The other who missed Hindi also missed Science.`,
        questionText: 'Who among the following did not appear for the Mathematics examination?',
        options: [
          { id: 'a', text: 'Foni' },
          { id: 'b', text: 'Alva' },
          { id: 'c', text: 'Esha' },
          { id: 'd', text: 'Carl' }
        ],
        correctAnswer: 'd',
        explanation: 'Carl missed only Mathematics (score 90 = (80 + 100 + 90)/3 = 90).',
        topic: 'Data Interpretation - Deductive Reasoning'
      },
      {
        id: 'dilr20-q16',
        type: 'mcq',
        passage: `In a certain board examination, six students... [Same Table & Rules]`,
        questionText: 'Which students did not appear for the English examination?',
        options: [
          { id: 'a', text: 'Alva and Bithi' },
          { id: 'b', text: 'Carl and Deep' },
          { id: 'c', text: 'Esha and Foni' },
          { id: 'd', text: 'Cannot be determined' }
        ],
        correctAnswer: 'c',
        explanation: 'Esha and Foni missed the English examination.',
        topic: 'Data Interpretation - Deductive Reasoning'
      },
      {
        id: 'dilr20-q17',
        type: 'mcq',
        passage: `In a certain board examination, six students... [Same Table & Rules]`,
        questionText: 'What BEST can be concluded about the students who did not appear for the Hindi examination?',
        options: [
          { id: 'a', text: 'Alva and Deep' },
          { id: 'b', text: 'Deep and Esha' },
          { id: 'c', text: 'Alva and Esha' },
          { id: 'd', text: 'Two among Alva, Deep and Esha' }
        ],
        correctAnswer: 'a',
        explanation: 'Alva and Deep did not appear for the Hindi examination.',
        topic: 'Data Interpretation - Deductive Reasoning'
      },
      {
        id: 'dilr20-q18',
        type: 'mcq',
        passage: `In a certain board examination, six students... [Same Table & Rules]`,
        questionText: 'What BEST can be concluded about the students who missed the Science examination?',
        options: [
          { id: 'a', text: 'Alva and Bithi' },
          { id: 'b', text: 'Deep and Bithi' },
          { id: 'c', text: 'Alva and Deep' },
          { id: 'd', text: 'Bithi and one out of Alva and Deep' }
        ],
        correctAnswer: 'd',
        explanation: 'Bithi and one out of Alva and Deep missed Science.',
        topic: 'Data Interpretation - Deductive Reasoning'
      },
      {
        id: 'dilr20-q19',
        type: 'tita',
        passage: `In a certain board examination, six students... [Same Table & Rules]`,
        questionText: 'How many out of these six students missed exactly one examination?',
        options: [],
        correctAnswer: '3',
        explanation: 'Carl (Math), Esha (Eng), and one of Alva/Deep (Hindi) missed exactly 1 exam (count = 3).',
        topic: 'Data Interpretation - Deductive Reasoning'
      },
      {
        id: 'dilr20-q20',
        type: 'tita',
        passage: `In a certain board examination, six students... [Same Table & Rules]`,
        questionText: 'For how many students can we be definite about which examinations they missed?',
        options: [],
        correctAnswer: '4',
        explanation: 'Carl, Esha, Bithi, and Foni are definitely determined (count = 4).',
        topic: 'Data Interpretation - Deductive Reasoning'
      },
      {
        id: 'dilr20-q21',
        type: 'tita',
        passage: `1000 patients suffering from a disease were divided into Treatment group (500) and Control group (500). Treatment group patients were treated with four types of medicines — A, B, C, and D.

Summary Table of Treatment Group Data:
| Medicine Category | Patient Count |
| --- | --- |
| Total treated with Type A | 250 |
| Total treated with Type C | 210 |
| Type A medicine ONLY | 25 |
| Type C medicine ONLY | 20 |
| Type D medicine ONLY | 10 |
| Type A and Type D ONLY | 35 |
| Type A and Type B ONLY | 20 |
| Type A and Type C ONLY | 30 |
| Type C and Type D ONLY | 20 |
| Exactly three types of medicines | 100 |
| Types A, B and C (not D) | 40 |
| Types A, C and D (not B) | 20 |
| All four types (A, B, C, D) | 50 |
| Exactly one type of medicine | 75 |`,
        questionText: 'How many patients were treated with medicine type B?',
        options: [],
        correctAnswer: '340',
        explanation: 'Solving 4-set Venn diagram gives total B = 340.',
        topic: 'Data Interpretation - 4-Set Venn Diagram'
      },
      {
        id: 'dilr20-q22',
        type: 'tita',
        passage: `1000 patients suffering from a disease... [Same Table & Rules]`,
        questionText: 'The number of patients who were treated with medicine types B, C and D, but not type A was:',
        options: [],
        correctAnswer: '10',
        explanation: 'Intersection of B, C, D without A = 10.',
        topic: 'Data Interpretation - 4-Set Venn Diagram'
      },
      {
        id: 'dilr20-q23',
        type: 'tita',
        passage: `1000 patients suffering from a disease... [Same Table & Rules]`,
        questionText: 'How many patients were treated with medicine types B and D only?',
        options: [],
        correctAnswer: '150',
        explanation: 'B and D only region = 150.',
        topic: 'Data Interpretation - 4-Set Venn Diagram'
      },
      {
        id: 'dilr20-q24',
        type: 'tita',
        passage: `1000 patients suffering from a disease... [Same Table & Rules]`,
        questionText: 'The number of patients who were treated with medicine type D was:',
        options: [],
        correctAnswer: '325',
        explanation: 'Total D = 10 + 35 + 20 + 20 + 50 + 10 + 150 + 30 = 325.',
        topic: 'Data Interpretation - 4-Set Venn Diagram'
      }
    ],
    QA: [
      {
        id: 'qa20-q1',
        type: 'tita',
        questionText: 'How many 3-digit numbers are there, for which the product of their digits is more than 2 but less than 7?',
        options: [],
        correctAnswer: '21',
        explanation: 'Products can be 3 (possibilities: 113, 131, 311 -> 3), 4 (114, 141, 411, 122, 212, 221 -> 6), 5 (115, 151, 511 -> 3), 6 (116, 161, 611, 123, 132, 213, 231, 312, 321 -> 9). Total = 3 + 6 + 3 + 9 = 21.',
        topic: 'Combinatorics'
      },
      {
        id: 'qa20-q2',
        type: 'tita',
        questionText: 'Veeru invested Rs 10000 at 5% simple annual interest, and exactly after two years, Joy invested Rs 8000 at 10% simple annual interest. How many years after Veeru’s investment, will their balances, i.e., principal plus accumulated interest, be equal?',
        options: [],
        correctAnswer: '12',
        explanation: 'Veeru balance after t years = 10000(1 + 0.05 t). Joy balance after t years = 8000(1 + 0.10(t-2)). 10000 + 500 t = 8000 + 800 t - 1600 => 3600 = 300 t => t = 12 years.',
        topic: 'Simple Interest'
      },
      {
        id: 'qa20-q3',
        type: 'mcq',
        questionText: 'An alloy is prepared by mixing three metals A, B and C in the proportion 3 : 4 : 7 by volume. Weights of the same volume of the metals A, B and C are in the ratio 5 : 2 : 6. In 130 kg of the alloy, the weight, in kg, of the metal C is',
        options: [
          { id: 'a', text: '70' },
          { id: 'b', text: '96' },
          { id: 'c', text: '48' },
          { id: 'd', text: '84' }
        ],
        correctAnswer: 'd',
        explanation: 'Weight ratio = (3×5) : (4×2) : (7×6) = 15 : 8 : 42. Sum = 65. Weight of C = (42 / 65) × 130 = 84 kg.',
        topic: 'Ratios & Mixtures'
      },
      {
        id: 'qa20-q4',
        type: 'mcq',
        questionText: 'On a rectangular metal sheet of area 135 in², a circle is painted such that the circle touches two opposite sides. If the area of the sheet left unpainted is two-thirds of the painted area then the perimeter of the rectangle in inches is',
        options: [
          { id: 'a', text: '5√π (3 + 9/π)' },
          { id: 'b', text: '3√π (5/2 + 6/π)' },
          { id: 'c', text: '3√π (5 + 12/π)' },
          { id: 'd', text: '4√π (3 + 9/π)' }
        ],
        correctAnswer: 'b',
        explanation: 'Sheet area = l×b = 135. Painted circle diameter = b, radius = b/2. Painted area = π (b/2)². Unpainted = 135 - π (b/2)² = (2/3) π (b/2)² => 135 = (5/3) π (b/2)² => b² = 324/π => b = 18/√π. l = 135/b = 15√π/2. Perimeter = 2(l + b) = 3√π (5/2 + 6/π).',
        topic: 'Geometry'
      },
      {
        id: 'qa20-q5',
        type: 'tita',
        questionText: 'If log₄ 5 = (log₄ y)(log₆ √5), then y equals',
        options: [],
        correctAnswer: '36',
        explanation: 'log₄ 5 / log₆ √5 = log₄ y => log₄ 5 / ((1/2) log₆ 5) = log₄ y => 2 log₄ 6 = log₄ y => log₄ 36 = log₄ y => y = 36.',
        topic: 'Logarithms'
      },
      {
        id: 'qa20-q6',
        type: 'mcq',
        questionText: 'Two persons are walking beside a railway track at respective speeds of 2 and 4 km/hr in the same direction. A train came from behind them and crossed them in 90 and 100 seconds, respectively. The time, in seconds, taken by the train to cross an electric post is nearest to',
        options: [
          { id: 'a', text: '87' },
          { id: 'b', text: '82' },
          { id: 'c', text: '75' },
          { id: 'd', text: '78' }
        ],
        correctAnswer: 'b',
        explanation: 'Let train length = L, speed = s. L = (s - 2)×90 = (s - 4)×100 => 90s - 180 = 100s - 400 => 10s = 220 => s = 22 km/hr. L = 20 × 90 × (5/18) = 500 m. Time to cross post = 500 / (22 × 5/18) = 81.81 ≈ 82 seconds.',
        topic: 'Time Speed Distance'
      },
      {
        id: 'qa20-q7',
        type: 'mcq',
        questionText: 'The number of real-valued solutions of the equation 2ˣ + 2⁻ˣ = 2 - (x - 2)² is',
        options: [
          { id: 'a', text: 'infinite' },
          { id: 'b', text: '1' },
          { id: 'c', text: '0' },
          { id: 'd', text: '2' }
        ],
        correctAnswer: 'c',
        explanation: 'LHS = 2ˣ + 2⁻ˣ ≥ 2 (by AM-GM), equality at x = 0. RHS = 2 - (x-2)² ≤ 2, equality at x = 2. At x = 0 LHS = 2, RHS = -2. At x = 2 LHS = 4.25, RHS = 2. They never intersect. Number of solutions = 0.',
        topic: 'Algebra'
      },
      {
        id: 'qa20-q8',
        type: 'mcq',
        questionText: 'If y is a negative number such that 2^(y² log₃ 5) = 5^(log₂ 3), then y equals',
        options: [
          { id: 'a', text: 'log₂(1/3)' },
          { id: 'b', text: '-log₂(1/3)' },
          { id: 'c', text: 'log₂(1/5)' },
          { id: 'd', text: '-log₂(1/5)' }
        ],
        correctAnswer: 'a',
        explanation: 'Taking log₂ of both sides: y² log₃ 5 = (log₂ 3)(log₂ 5) => y = log₂(1/3).',
        topic: 'Logarithms'
      },
      {
        id: 'qa20-q9',
        type: 'mcq',
        questionText: 'How many distinct positive integer-valued solutions exist to the equation (x² - 7x + 11)^(x² - 13x + 42) = 1?',
        options: [
          { id: 'a', text: '6' },
          { id: 'b', text: '8' },
          { id: 'c', text: '2' },
          { id: 'd', text: '4' }
        ],
        correctAnswer: 'a',
        explanation: 'Case 1: Exponent = 0 => x² - 13x + 42 = 0 => x = 6, 7. Case 2: Base = 1 => x² - 7x + 11 = 1 => x = 2, 5. Case 3: Base = -1 => x² - 7x + 11 = -1 => x = 3, 4 (both give even exponents). Total distinct solutions = 6 (x = 2, 3, 4, 5, 6, 7).',
        topic: 'Algebra'
      },
      {
        id: 'qa20-q10',
        type: 'tita',
        questionText: 'A person spent Rs 50,000 to purchase a desktop computer and a laptop computer. He sold the desktop at 20% profit and the laptop at 10% loss. If overall he made a 2% profit then the purchase price, in rupees, of the desktop is',
        options: [],
        correctAnswer: '20000',
        explanation: 'Alligation ratio Desktop (+20) vs Laptop (-10) with mean (+2): (2 - (-10)) : (20 - 2) = 12 : 18 = 2 : 3. Cost of desktop = (2/5) × 50000 = Rs 20,000.',
        topic: 'Profit & Loss'
      },
      {
        id: 'qa20-q11',
        type: 'mcq',
        questionText: 'The area of the region satisfying the inequalities |x| - y ≤ 1, y ≥ 0 and y ≤ 1 is',
        options: [
          { id: 'a', text: '4' },
          { id: 'b', text: '2' },
          { id: 'c', text: '3' },
          { id: 'd', text: '5' }
        ],
        correctAnswer: 'c',
        explanation: 'The region forms a trapezoidal region bounded by y = 0, y = 1 and lines y = x - 1, y = -x - 1. Area = 3 square units.',
        topic: 'Coordinate Geometry'
      },
      {
        id: 'qa20-q12',
        type: 'mcq',
        questionText: 'A straight road connects points A and B. Car 1 travels from A to B and Car 2 travels from B to A, both leaving at the same time. After meeting each other, they take 45 minutes and 20 minutes, respectively, to complete their journeys. If Car 1 travels at the speed of 60 km/hr, then the speed of Car 2, in km/hr, is',
        options: [
          { id: 'a', text: '90' },
          { id: 'b', text: '100' },
          { id: 'c', text: '80' },
          { id: 'd', text: '70' }
        ],
        correctAnswer: 'a',
        explanation: 'Ratio of speeds S₁ / S₂ = √(t₂ / t₁) = √(20 / 45) = √(4/9) = 2/3. 60 / S₂ = 2/3 => S₂ = 90 km/hr.',
        topic: 'Time Speed Distance'
      },
      {
        id: 'qa20-q13',
        type: 'mcq',
        questionText: 'Among 100 students, x₁ have birthdays in January, x₂ have birthdays in February, and so on. If x₀ = max(x₁, x₂, ..., x₁₂), then the smallest possible value of x₀ is',
        options: [
          { id: 'a', text: '9' },
          { id: 'b', text: '10' },
          { id: 'c', text: '8' },
          { id: 'd', text: '12' }
        ],
        correctAnswer: 'a',
        explanation: '100 / 12 = 8 remainder 4. By Pigeonhole Principle, max(x₁..x₁₂) ≥ ⌈100/12⌉ = 9.',
        topic: 'Combinatorics & Averages'
      },
      {
        id: 'qa20-q14',
        type: 'mcq',
        questionText: 'The mean of all 4-digit even natural numbers of the form \'aabb\', where a > 0, is',
        options: [
          { id: 'a', text: '5050' },
          { id: 'b', text: '4466' },
          { id: 'c', text: '5544' },
          { id: 'd', text: '4864' }
        ],
        correctAnswer: 'c',
        explanation: 'a can take 9 values (1..9), b can take 5 even values (0, 2, 4, 6, 8). Mean of a = 5, mean of b = 4. Mean of aabb = 1100(5) + 11(4) = 5544.',
        topic: 'Averages & Number Systems'
      },
      {
        id: 'qa20-q15',
        type: 'mcq',
        questionText: 'Leaving home at the same time, Amal reaches office at 10:15 am if he travels at 8 km/hr, and at 9:40 am if he travels at 15 km/hr. Leaving home at 9:10 am, at what speed, in km/hr, must he travel so as to reach office exactly at 10 am ?',
        options: [
          { id: 'a', text: '13' },
          { id: 'b', text: '14' },
          { id: 'c', text: '12' },
          { id: 'd', text: '11' }
        ],
        correctAnswer: 'c',
        explanation: 'Distance d: d/8 - d/15 = 35/60 hrs = 7/12 => 7d/120 = 7/12 => d = 10 km. Time at 8 km/h = 10/8 = 1.25 hrs (75 mins). Reaches 10:15 => left at 9:00 am. To leave at 9:10 am and arrive 10:00 am (50 mins = 5/6 hr): Speed = 10 / (5/6) = 12 km/hr.',
        topic: 'Time Speed Distance'
      },
      {
        id: 'qa20-q16',
        type: 'mcq',
        questionText: 'A train travelled at one-thirds of its usual speed, and hence reached the destination 30 minutes after the scheduled time. On its return journey, the train initially travelled at its usual speed for 5 minutes but then stopped for 4 minutes for an emergency. The percentage by which the train must now increase its usual speed so as to reach the destination at the scheduled time, is nearest to',
        options: [
          { id: 'a', text: '58' },
          { id: 'b', text: '67' },
          { id: 'c', text: '61' },
          { id: 'd', text: '50' }
        ],
        correctAnswer: 'b',
        explanation: 'Usual time t: t / (1/3) - t = 30 => 2t = 30 => t = 15 mins. Distance = s × 15. Return: travels 5 mins (dist = 5s), stops 4 mins. Remaining time = 15 - 5 - 4 = 6 mins. Remaining dist = 10s. Required speed = 10s / 6 = 5s/3. Increase % = (5/3 - 1) × 100 = 66.67% ≈ 67%.',
        topic: 'Time Speed Distance'
      },
      {
        id: 'qa20-q17',
        type: 'mcq',
        questionText: 'If x = (4096)^(7 + 4√3), then which of the following equals 64 ?',
        options: [
          { id: 'a', text: 'x⁷ / x^(2√3)' },
          { id: 'b', text: 'x⁷ / x^(4√3)' },
          { id: 'c', text: 'x^(7/2) / x^(4√3)' },
          { id: 'd', text: 'x^(7/2) / x^(2√3)' }
        ],
        correctAnswer: 'd',
        explanation: 'x = (64)^(2(7+4√3)). 64 = x^(1 / (14 + 8√3)) = x^((7 - 4√3) / 2) = x^(7/2) / x^(2√3).',
        topic: 'Exponents'
      },
      {
        id: 'qa20-q18',
        type: 'mcq',
        questionText: 'If f(5 + x) = f(5 - x) for every real x, and f(x) = 0 has four distinct real roots, then the sum of these roots is',
        options: [
          { id: 'a', text: '0' },
          { id: 'b', text: '40' },
          { id: 'c', text: '10' },
          { id: 'd', text: '20' }
        ],
        correctAnswer: 'd',
        explanation: 'f is symmetric about x = 5. Roots occur in pairs (5 - a, 5 + a) and (5 - b, 5 + b). Sum of roots = (5-a) + (5+a) + (5-b) + (5+b) = 20.',
        topic: 'Functions'
      },
      {
        id: 'qa20-q19',
        type: 'mcq',
        questionText: 'If a, b and c are positive integers such that ab = 432, bc = 96 and c < 9, then the smallest possible value of a + b + c is',
        options: [
          { id: 'a', text: '56' },
          { id: 'b', text: '59' },
          { id: 'c', text: '49' },
          { id: 'd', text: '46' }
        ],
        correctAnswer: 'd',
        explanation: 'To minimize a + b + c, b should be large. b is common factor of 432 and 96. Max b = 24 => c = 4 (< 9), a = 18. Min sum = 18 + 24 + 4 = 46.',
        topic: 'Number Systems'
      },
      {
        id: 'qa20-q20',
        type: 'mcq',
        questionText: 'In a group of people, 28% of the members are young while the rest are old. If 65% of the members are literates, and 25% of the literates are young, then the percentage of old people among the illiterates is nearest to',
        options: [
          { id: 'a', text: '62' },
          { id: 'b', text: '55' },
          { id: 'c', text: '66' },
          { id: 'd', text: '59' }
        ],
        correctAnswer: 'c',
        explanation: 'Total = 100. Young = 28, Old = 72. Literates = 65, Young Literates = 0.25 × 65 = 16.25. Young Illiterates = 28 - 16.25 = 11.75. Old Illiterates = 72 - (65 - 16.25) = 23.25. Illiterates total = 35. % = 23.25 / 35 × 100 ≈ 66%.',
        topic: 'Percentages'
      },
      {
        id: 'qa20-q21',
        type: 'mcq',
        questionText: 'A circle is inscribed in a rhombus with diagonals 12 cm and 16 cm. The ratio of the area of circle to the area of rhombus is',
        options: [
          { id: 'a', text: '5π / 18' },
          { id: 'b', text: '6π / 25' },
          { id: 'c', text: '3π / 25' },
          { id: 'd', text: '2π / 15' }
        ],
        correctAnswer: 'b',
        explanation: 'Diagonals d₁=12, d₂=16 => side s = √(6²+8²) = 10. Area rhombus = (1/2) × 12 × 16 = 96. Height h = 96 / 10 = 9.6 => circle radius r = 4.8. Circle area = π × (4.8)² = 23.04 π. Ratio = 23.04 π / 96 = 6π / 25.',
        topic: 'Geometry'
      },
      {
        id: 'qa20-q22',
        type: 'tita',
        questionText: 'A gentleman decided to treat a few children in the following manner. He gives half of his total stock of toffees and one extra to the first child, and then the half of the remaining stock along with one extra to the second and continues giving away in this fashion. His total stock exhausts after he takes care of 5 children. How many toffees were there in his stock initially?',
        options: [],
        correctAnswer: '62',
        explanation: 'Working backwards: After 5th child = 0 => before 5th child = (0 + 1)×2 = 2. Before 4th = (2 + 1)×2 = 6. Before 3rd = (6 + 1)×2 = 14. Before 2nd = (14 + 1)×2 = 30. Initial stock = (30 + 1)×2 = 62.',
        topic: 'Algebra & Sequences'
      },
      {
        id: 'qa20-q23',
        type: 'mcq',
        questionText: 'Let A, B and C be three positive integers such that the sum of A and the mean of B and C is 5. In addition, the sum of B and the mean of A and C is 7. Then the sum of A and B is',
        options: [
          { id: 'a', text: '6' },
          { id: 'b', text: '5' },
          { id: 'c', text: '7' },
          { id: 'd', text: '4' }
        ],
        correctAnswer: 'a',
        explanation: 'A + (B+C)/2 = 5 => 2A + B + C = 10. B + (A+C)/2 = 7 => A + 2B + C = 14. Subtracting: B - A = 4 => B = A + 4. For positive integers, least A = 1 => B = 5, C = 3. A + B = 1 + 5 = 6.',
        topic: 'Algebra'
      },
      {
        id: 'qa20-q24',
        type: 'tita',
        questionText: 'A solution, of volume 40 litres, has dye and water in the proportion 2 : 3. Water is added to the solution to change this proportion to 2 : 5. If one-fourths of this diluted solution is taken out, how many litres of dye must be added to the remaining solution to bring the proportion back to 2 : 3?',
        options: [],
        correctAnswer: '8',
        explanation: 'Original: Dye = 16L, Water = 24L. Add water: Dye = 16L, Water = 40L (ratio 2:5, total 56L). Remove 1/4 (14L): Dye left = 12L, Water left = 30L. To make ratio 2:3 with 30L water, Dye needed = 20L. Dye to add = 20 - 12 = 8 litres.',
        topic: 'Mixtures & Alligations'
      },
      {
        id: 'qa20-q25',
        type: 'tita',
        questionText: 'The number of distinct real roots of the equation (x + 1/x)² - 3(x + 1/x) + 2 = 0 equals',
        options: [],
        correctAnswer: '1',
        explanation: 'Let y = x + 1/x. y² - 3y + 2 = 0 => y = 1 or y = 2. For real x, |x + 1/x| ≥ 2. y = 1 has no real roots. y = 2 => x + 1/x = 2 => (x - 1)² = 0 => x = 1 (1 distinct real root).',
        topic: 'Quadratic Equations'
      },
      {
        id: 'qa20-q26',
        type: 'mcq',
        questionText: 'A solid right circular cone of height 27 cm is cut into two pieces along a plane parallel to its base at a height of 18 cm from the base. If the difference in volume of the two pieces is 225 cc, the volume, in cc, of the original cone is',
        options: [
          { id: 'a', text: '232' },
          { id: 'b', text: '256' },
          { id: 'c', text: '264' },
          { id: 'd', text: '243' }
        ],
        correctAnswer: 'd',
        explanation: 'Top small cone height = 27 - 18 = 9 cm. Height ratio top/total = 9/27 = 1/3. Volume ratio top/total = (1/3)³ = 1/27. Bottom frustum volume = 26/27. Difference = 26/27 - 1/27 = (25/27) V = 225 cc => V = 225 × 27 / 25 = 243 cc.',
        topic: 'Geometry & Mensuration'
      }
    ]
  }
};
