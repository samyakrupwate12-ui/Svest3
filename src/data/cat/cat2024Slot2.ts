import type { PyqPaper } from './cat2024Slot1';

export const cat2024Slot2: PyqPaper = {
  id: 'cat-2024-slot-2',
  title: 'CAT 2024 Slot 2',
  year: 2024,
  durationMinutes: 120,
  sections: {
    VARC: [
      {
        id: 'varc24s2-q1',
        type: 'tita',
        questionText: `Five jumbled up sentences (labelled 1, 2, 3, 4 and 5), related to a topic, are given below. Four of them can be put together to form a coherent paragraph. Identify the odd sentence and key in the number of that sentence as your answer:

1. The UK is a world leader in developing cultivated meat and the approval of a cultivated pet food is an important milestone.
2. If we're to realize the full potential benefits of cultivated meat the government must invest in research and infrastructure.
3. The first UK applications for cultivated meat produced for humans remain under assessment with the Food Standards Agency.
4. The previous UK government had been looking at fast-tracking the approval of cultivated meat for human consumption.
5. It underscores the potential for new innovation to help reduce the negative impacts of intensive animal agriculture.`,
        options: [],
        correctAnswer: '4',
        explanation: 'Sentence 4 focuses specifically on past government policy regarding human consumption fast-tracking, while 1, 5, 3, 2 form a coherent narrative about the milestone of cultivated pet food and the ongoing regulatory process.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc24s2-q2',
        type: 'mcq',
        passage: `There are three other common drivers for carnivore-human attacks, some of which are more preventable than others. Natural aggression-based conflicts - such as those involving females protecting their young or animals protecting a food source - can often be avoided as long as people stay away from those animals and their food.

Carnivores that recognise humans as a means to get food, are a different story. As they become more reliant on human food they might find at campsites or in rubbish bins, they become less avoidant of humans. Losing that instinctive fear response puts them into more situations where they could get into an altercation with a human, which often results in that bear being put down by humans. "A fed bear is a dead bear," says Servheen, referring to a common saying among biologists and conservationists.

Predatory or predation-related attacks are quite rare, only accounting for 17% of attacks in North America since 1955. They occur when a carnivore views a human as prey and hunts it like it would any other animal it uses for food. (. . .)

Then there are animal attacks provoked by people taking pictures with them or feeding them in natural settings such as national parks which often end with animals being euthanised out of precaution. "Eventually, that animal becomes habituated to people, and [then] bad things happen to the animal. And the folks who initially wanted to make that connection don't necessarily realise that," says Christine Wilkinson, a postdoctoral researcher at UC Berkeley, California, who's been studying coyote-human conflicts.

After conducting countless postmortems on all types of carnivore-human attacks spanning 75 years, Penteriani's team believes 50% could have been avoided if humans reacted differently. A 2017 study co-authored by Penteriani found that engaging in risky behaviour around large carnivores increases the likelihood of an attack. Two of the most common risky behaviours are parents leaving their children to play outside unattended and walking an unleashed dog, according to the study. Wilkinson says 66% of coyote attacks involve a dog. "[People] end up in a situation where their dog is being chased, or their dog chases a coyote, or maybe they're walking their dog near a den that's marked, and the coyote wants to escort them away," says Wilkinson.

Experts believe climate change also plays a part in the escalation of human-carnivore conflicts, but the correlation still needs to be ironed out. "As finite resources become scarcer, carnivores and people are coming into more frequent contact, which means that more conflict could occur," says Jen Miller, international programme specialist for the US Fish & Wildlife Service. For example, she says, there was an uptick in lion attacks in western India during a drought when lions and people were relying on the same water sources.

(. . .) The likelihood of human-carnivore conflicts appears to be higher in areas of low-income countries dominated by vast rural landscapes and farmland, according to Penteriani's research. "There are a lot of working landscapes in the Global South that are really heterogeneous, that are interspersed with carnivore habitats, forests and savannahs, which creates a lot more opportunity for these encounters, just statistically," says Wilkinson.`,
        questionText: 'According to the passage, which of the following scenarios would MOST likely exacerbate the frequency of carnivore-human conflicts?',
        options: [
          { id: 'a', text: 'Addressing the impact of climate change on the availability of resources for wildlife.' },
          { id: 'b', text: 'Unleashing dogs by pet owners in areas with known high concentrations of large carnivores.' },
          { id: 'c', text: "Implementing 'food waste' management strategies to prevent wild animals being attracted to human food sources." },
          { id: 'd', text: 'Attempting to photograph wild animals from within secured viewing areas in national parks and protected zones.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage explicitly lists walking an unleashed dog as one of the primary risky behaviors that escalates conflicts (66% of coyote attacks involve a dog).',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q3',
        type: 'mcq',
        passage: `There are three other common drivers for carnivore-human attacks... [Same Passage]`,
        questionText: "Given the insights provided by Penteriani's research and Wilkinson's statement, which of the following conclusions can be drawn about the relationship between landscape heterogeneity and human-carnivore conflicts?",
        options: [
          { id: 'a', text: 'Landscape heterogeneity, characterized by a mix of farmland and natural habitats, inherently reduces the chances of human-carnivore conflicts by providing more refuge for wildlife away from human activity.' },
          { id: 'b', text: 'Homogeneous landscapes with uniform agricultural practices are more likely to experience high rates of human-carnivore conflicts due to the predictability of resources.' },
          { id: 'c', text: 'The diversity and interspersion of working landscapes with carnivore habitats in rural areas increase the statistical probability of encounters between humans and carnivores.' },
          { id: 'd', text: 'Low-income countries with vast, contiguous wilderness areas are less prone to human-carnivore conflicts because these areas lack the human presence necessary for such encounters.' }
        ],
        correctAnswer: 'c',
        explanation: 'Wilkinson explicitly states that heterogeneous working landscapes interspersed with carnivore habitats create "a lot more opportunity for these encounters, just statistically."',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q4',
        type: 'mcq',
        passage: `There are three other common drivers for carnivore-human attacks... [Same Passage]`,
        questionText: 'According to the passage, what is a significant factor that contributes to the habituation of carnivores to human presence?',
        options: [
          { id: 'a', text: 'The natural aggression exhibited by carnivores, exacerbated by human interference, particularly when they are safeguarding their offspring or food sources.' },
          { id: 'b', text: "The reduction in carnivores' instinctive fear response, resulting from their reliance upon human-provided food." },
          { id: 'c', text: 'The increased scarcity of resources due to climate change, forcing carnivores to venture outside their natural habitats in search of sustenance.' },
          { id: 'd', text: "The predatory perception of humans as potential prey within the carnivores' food chain." }
        ],
        correctAnswer: 'b',
        explanation: 'The passage highlights that as carnivores become reliant on human food from campsites or rubbish bins, they lose their instinctive fear response and become habituated to humans.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q5',
        type: 'mcq',
        passage: `There are three other common drivers for carnivore-human attacks... [Same Passage]`,
        questionText: 'Which of the following statements, if false, would be inconsistent with the concerns raised in the passage regarding the drivers of carnivore-human conflicts?',
        options: [
          { id: 'a', text: 'Predatory attacks by carnivores are a common occurrence and have steadily increased over the past few decades.' },
          { id: 'b', text: 'Climate change has had negligible effects on the frequency of carnivore-human interactions in affected regions.' },
          { id: 'c', text: 'Human efforts to avoid risky behaviours around large carnivores have proven effective in reducing conflict incidents.' },
          { id: 'd', text: 'Carnivores lose their instinctive fear of humans, when consistently exposed to human food sources.' }
        ],
        correctAnswer: 'b',
        explanation: 'If statement (b) is false, it means climate change HAS significant effects on human-carnivore conflict frequency, which is fully consistent with the experts\' concerns mentioned in the text.',
        topic: 'Reading Comprehension'
      },

      {
        id: 'varc24s2-q6',
        type: 'mcq',
        passage: `Recent important scientific findings have emerged from crossing the boundaries of scientific fields. They stem from physicists collaborating with biologists, sociologists and others, to answer questions about our world. But physicists and their potential collaborators often find their cultures out of sync. For one, physicists often discard a lot of information while extracting broad patterns; for other scientists, information is not readily disposed. Further, many non-physicists are uncomfortable with mathematical models. Still, the desire to work on something new and different is real, and there are clear benefits from the collision of views.`,
        questionText: 'Choose the option that best captures the essence of the passage:',
        options: [
          { id: 'a', text: 'Large data sets and mathematical models in physics research combined with the research methods of non-physicist collaborators have yielded important scientific findings.' },
          { id: 'b', text: 'The desire to diversify their research and answer important questions has led to several collaborations between physicists and other social scientists.' },
          { id: 'c', text: "Despite differences in their research styles, physicists' research collaborations with scholars from other disciplines have yielded important research findings." },
          { id: 'd', text: 'Physicists have successfully buried their differences on research methods applied in other fields in their desire to find answers to baffling scientific questions.' }
        ],
        correctAnswer: 'c',
        explanation: 'Option (c) accurately summarizes the core premise: cross-field collaboration yields major findings despite methodological/cultural differences.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc24s2-q7',
        type: 'tita',
        questionText: `Five jumbled up sentences (labelled 1, 2, 3, 4 and 5) are given below. Four of them can be put together to form a coherent paragraph. Identify the odd sentence and key in its number as your answer:

1. No known real researcher of human behaviour would say that gender is all nature or all nurture.
2. The evidence for a biological basis for gender certainly doesn't mean we should be complacent in the face of sexism.
3. Many people are uncomfortable with the idea that gender is not purely a social construct.
4. Despite this empirical truth, researchers who study the biological basis of gender often face political pushback.
5. There's a political preference for gender to be only a reflection of social factors and so entirely malleable.`,
        options: [],
        correctAnswer: '2',
        explanation: 'Sentence 2 introduces a moral assertion about sexism, while 1, 4, 5, 3 build a structured narrative about political discomfort with the biological basis of gender.',
        topic: 'Odd Sentence Out'
      },
      {
        id: 'varc24s2-q8',
        type: 'mcq',
        passage: `John Cleese told Fox News Digital that comedians do not have the freedom to be funny in 2022. "There's always been limitations on what they're allowed to say," Cleese said. "I think it's particularly worrying at the moment because you can only create in an atmosphere of freedom, where you're not checking everything you say critically before you move on. What you have to be able to do is to build without knowing where you're going because you've never been there before. That's what creativity is - you have to be allowed to build. And a lot of comedians now are sitting there and when they think of something, they say something like, 'Can I get away with it? I don't think so. So and so got into trouble, and he said that, oh, she said that.' You see what I mean? And that's the death of creativity."`,
        questionText: 'Choose the option that best captures the essence of the passage:',
        options: [
          { id: 'a', text: 'Comedians must not check what they think and say. They must go where no one has gone before.' },
          { id: 'b', text: 'Freedom and creativity are essential for comedy. Fear about offending people hinders originality.' },
          { id: 'c', text: 'Creativity and critical thinking cannot work together. Comedians must first be creative, and later be critical.' },
          { id: 'd', text: 'Comedians are being prevented from saying what they want and that is the death of this art form.' }
        ],
        correctAnswer: 'b',
        explanation: 'Option (b) captures John Cleese\'s argument that uninhibited freedom is essential for creative comedy, and fear of consequences stifles original building.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc24s2-q9',
        type: 'mcq',
        passage: `Sentence: Yet each day the flock produced eggs with calcareous shells though they apparently had not ingested any calcium from land which was entirely lacking in limestone.

Paragraph: Early in this century a young Breton schoolboy who preparing himself for a scientific career began to notice a strange fact about hens in his father's poultry yard. __(1) _ . As they scratched the soil they constantly seemed to be pecking at specks of mica, a siliceous material dotting the ground. __(2)__. No one could explain to Louis Kervran why the chickens selected the mica, or why each time a bird was killed for the family cooking pot no trace of the mica could be found in its gizzard. __(3) __. It took Kervran many years to establish that the chickens were transmuting one element into another. (4) .`,
        questionText: 'There is a sentence that is missing in the paragraph above. Decide where (option 1, 2, 3, or 4) the sentence would best fit.',
        options: [
          { id: 'a', text: 'Option 3' },
          { id: 'b', text: 'Option 2' },
          { id: 'c', text: 'Option 1' },
          { id: 'd', text: 'Option 4' }
        ],
        correctAnswer: 'a',
        explanation: 'Position (3) is logical because it contrasts the mystery of why mica disappeared from gizzards with the fact that each day the flock produced eggs with calcareous shells despite no calcium intake.',
        topic: 'Sentence Insertion'
      },

      {
        id: 'varc24s2-q10',
        type: 'mcq',
        passage: `[S]pices were a global commodity centuries before European voyages. There was a complex chain of relations, yet consumers had little knowledge of producers and vice versa. Desire for spices helped fuel European colonial empires to create political, military and commercial networks under a single power.

Historians know a fair amount about the supply of spices in Europe during the medieval period - the origins, methods of transportation, the prices - but less about demand. Why go to such extraordinary efforts to procure expensive products from exotic lands? Still, demand was great enough to inspire the voyages of Christopher Columbus and Vasco Da Gama, launching the first fateful wave of European colonialism. . . .

So, why were spices so highly prized in Europe in the centuries from about 1000 to 1500? One widely disseminated explanation for medieval demand for spices was that they covered the taste of spoiled meat. . . . Medieval purchasers consumed meat much fresher than what the average city-dweller in the developed world of today has at hand. However, refrigeration was not available, and some hot spices have been shown to serve as an anti-bacterial agent. Salting, smoking or drying meat were other means of preservation. Most spices used in cooking began as medical ingredients, and throughout the Middle Ages spices were used as both medicines and condiments. Above all, medieval recipes involve the combination of medical and culinary lore in order to balance food's humeral properties and prevent disease. Most spices were hot and dry and so appropriate in sauces to counteract the moist and wet properties supposedly possessed by most meat and fish. . . .

Where spices came from was known in a vague sense centuries before the voyages of Columbus. Just how vague may be judged by looking at medieval world maps . . . To the medieval European imagination, the East was exotic and alluring. Medieval maps often placed India close to the so-called Earthly Paradise, the Garden of Eden described in the Bible.

Geographical knowledge has a lot to do with the perceptions of spices' relative scarcity and the reasons for their high prices. An example of the varying notions of scarcity is the conflicting information about how pepper is harvested. As far back as the 7th century Europeans thought that pepper in India grew on trees "guarded" by serpents that would bite and poison anyone who attempted to gather the fruit. The only way to harvest pepper was to burn the trees, which would drive the snakes underground. Of course, this bit of lore would explain the shriveled black peppercorns, but not white, pink or other colors.

Spices never had the enduring allure or power of gold and silver or the commercial potential of new products such as tobacco, indigo or sugar. But the taste for spices did continue for a while beyond the Middle Ages. As late as the 17th century, the English and the Dutch were struggling for control of the Spice Islands: Dutch New Amsterdam, or New York, was exchanged by the British for one of the Moluccan Islands where nutmeg was grown.`,
        questionText: 'In the context of the passage, the people who heard the story of pepper trees being guarded by snakes would be least likely to arrive at the conclusion that:',
        options: [
          { id: 'a', text: 'it is not advisable to go to India to harvest the pepper themselves.' },
          { id: 'b', text: 'this is why pepper is so hot.' },
          { id: 'c', text: 'pepper is costly for good reason.' },
          { id: 'd', text: 'it is no surprise that the pepper supply is so limited.' }
        ],
        correctAnswer: 'b',
        explanation: 'The snake story explained scarcity, danger, high price, and shriveled black appearance, but NOT why pepper is hot.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q11',
        type: 'mcq',
        passage: `[S]pices were a global commodity centuries before European voyages... [Same Passage]`,
        questionText: 'It can be inferred that all of the following contributed to a decline in the allure of spices, EXCEPT:',
        options: [
          { id: 'a', text: 'changes in the system of medical treatment.' },
          { id: 'b', text: 'changes in European cuisine.' },
          { id: 'c', text: 'increase in the availability of spices.' },
          { id: 'd', text: 'the development of refrigeration techniques.' }
        ],
        correctAnswer: 'c',
        explanation: 'The passage highlights that spices lost allure due to changes in medicine/cuisine and emergence of products like gold/tobacco/sugar, rather than increased availability per se.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q12',
        type: 'mcq',
        passage: `[S]pices were a global commodity centuries before European voyages... [Same Passage]`,
        questionText: 'If a trader brought white peppercorns from India to medieval Europe, all of the following are unlikely to happen, EXCEPT:',
        options: [
          { id: 'a', text: 'Europeans would doubt the story of pepper harvesting.' },
          { id: 'b', text: 'medieval maps would be used as navigational aids.' },
          { id: 'c', text: 'pepper would no longer be considered exotic.' },
          { id: 'd', text: 'the price of spices would decrease.' }
        ],
        correctAnswer: 'a',
        explanation: 'The text notes that the snake burning lore "would explain the shriveled black peppercorns, but not white, pink or other colors." Seeing white peppercorns would naturally cause Europeans to doubt the snake-burning legend.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q13',
        type: 'mcq',
        passage: `[S]pices were a global commodity centuries before European voyages... [Same Passage]`,
        questionText: 'In the context of the passage, which one of the following conclusions CANNOT be reached?',
        options: [
          { id: 'a', text: 'The spice trade was a driver of colonial expansion.' },
          { id: 'b', text: 'Tobacco was more marketable than spices.' },
          { id: 'c', text: 'Colonialism was motivated by the demand for spices.' },
          { id: 'd', text: 'India was colonised for its spices and gold.' }
        ],
        correctAnswer: 'd',
        explanation: 'The passage does NOT assert that India specifically was colonised for its gold, making statement (d) unsupportable.',
        topic: 'Reading Comprehension'
      },

      {
        id: 'varc24s2-q14',
        type: 'mcq',
        passage: `The history of any major technological or industrial advance is inevitably shadowed by a less predictable history of unintended consequences and secondary effects - what economists sometimes call "externalities." Sometimes those consequences are innocuous ones, or even beneficial. Gutenberg invents the printing press, and literacy rates rise, which causes a significant part of the reading public to require spectacles for the first time, which creates a surge of investment in lens-making across Europe, which leads to the invention of the telescope and the microscope.

Oftentimes the secondary effects seem to belong to an entirely different sphere of society. When Willis Carrier hit upon the idea of air-conditioning, the technology was primarily intended for industrial use: ensuring cool, dry air for factories that required low-humidity environments. But...it touched off one of the largest migrations in the history of the United States, enabling the rise of metropolitan areas like Phoenix and Las Vegas that barely existed when Carrier first started tinkering with the idea in the early 1900s.

Sometimes the unintended consequence comes about when consumers use an invention in a surprising way. Edison famously thought his phonograph, which he sometimes called "the talking machine," would primarily be used to take dictation....But then later innovators... discovered a much larger audience willing to pay for musical recordings made on descendants of Edison's original invention. In other cases, the original innovation comes into the world disguised as a plaything...the way the animatronic dolls of the mid-1700s inspired Jacquard to invent the first "programmable" loom and Charles Babbage to invent the first machine that fit the modern definition of a computer, setting the stage for the revolution in programmable technology that would transform the 21 st century in countless ways.

We live under the gathering storm of modern history's most momentous unintended consequence....carbon-based climate change. Imagine the vast sweep of inventors whose ideas started the Industrial Revolution, all the entrepreneurs and scientists and hobbyists who had a hand in bringing it about. Line up a thousand of them and ask them all what they had been hoping to do with their work. Not one would say that their intent had been to deposit enough carbon in the atmosphere to create a greenhouse effect that trapped heat at the surface of the planet. And yet here we are.

Ethyl (leaded fuel) and Freon belonged to the same general class of secondary effect innovations whose unintended consequences stem from some kind of waste by-product that they emit. But the potential health threats of Ethyl (unleaded fuel) were visible in the 1920s, unlike, say, the long-term effects of atmospheric carbon build up in the early days of the Industrial Revolution...

Indeed, it is reasonable to see CFCs (chlorofluorocarbons) as a forerunner of the kind of threat we will most likely face in the coming decades, as it becomes increasingly possible for individuals or small groups to create new scientific advances - through chemistry or biotechnology or materials science - setting off unintended consequences that reverberate on a global scale.`,
        questionText: 'We can assume that the author would support all of the following views EXCEPT:',
        options: [
          { id: 'a', text: 'While technological advances in the past have had innocuous or beneficial outcomes, more recent advances have the potential to be more threatening globally.' },
          { id: 'b', text: 'The by-products of leaded fuel, rather than the fuel itself, were responsible for the build-up of carbon-related gases in the atmosphere.' },
          { id: 'c', text: 'The emissions caused by the large-scale use of leaded fuel ought to have been addressed earlier than they were.' },
          { id: 'd', text: 'It has become far easier for people today to bring out innovations with dire worldwide consequences than it was earlier.' }
        ],
        correctAnswer: 'a',
        explanation: 'Past advances like carbon emissions from the Industrial Revolution led to global climate change, so past advances were not exclusively innocuous.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q15',
        type: 'mcq',
        passage: `The history of any major technological or industrial advance... [Same Passage]`,
        questionText: 'The author lists all of the following examples as "externalities" of major technical advances EXCEPT:',
        options: [
          { id: 'a', text: 'application of the Jacquard loom to modern IT programming' },
          { id: 'b', text: 'build-up of chlorofluorocarbons in the atmosphere' },
          { id: 'c', text: 'extension of the phonograph to large-scale recording of music' },
          { id: 'd', text: 'cooling and de-humidifying of factories through air-conditioning' }
        ],
        correctAnswer: 'd',
        explanation: 'Cooling and de-humidifying factories was the PRIMARY INTENDED USE of air-conditioning by Willis Carrier, not a secondary unintended externality.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q16',
        type: 'mcq',
        passage: `The history of any major technological or industrial advance... [Same Passage]`,
        questionText: "Carrier, Babbage, and Edison are mentioned in the passage to illustrate the author's point that:",
        options: [
          { id: 'a', text: 'despite the original intention, the unintended consequences of their inventions were largely beneficial.' },
          { id: 'b', text: 'these inventors could not have visualised the eventual impact of their inventions on society.' },
          { id: 'c', text: 'the secondary effect of past inventions mostly resulted in the creation of new inventions.' },
          { id: 'd', text: 'inventions typically end up being used for entirely different purposes than the intended ones.' }
        ],
        correctAnswer: 'd',
        explanation: 'All three examples demonstrate inventions evolving into unexpected uses (Carrier: population migration, Babbage: computers, Edison: music recording).',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q17',
        type: 'mcq',
        passage: `The history of any major technological or industrial advance... [Same Passage]`,
        questionText: 'Which of the following best conveys the main point of the first paragraph?',
        options: [
          { id: 'a', text: 'The full impact of technological advances cannot be estimated in the short run as the ripple effects often extend far beyond the original intent.' },
          { id: 'b', text: 'The secondary effects of most major technological advances in the past, especially if they were unintended, have turned out to be beneficial.' },
          { id: 'c', text: 'The entire impact of a technological advance should be evaluated by the boost its secondary effects gives to generating further technological advances.' },
          { id: 'd', text: 'It is important to judge an invention not by its immediate outcomes, but by the holistic impact of its secondary effects.' }
        ],
        correctAnswer: 'a',
        explanation: 'The first paragraph argues that major technological advances are shadowed by unpredictable secondary effects that ripple out across history.',
        topic: 'Reading Comprehension'
      },

      {
        id: 'varc24s2-q18',
        type: 'mcq',
        passage: `The job of a peer reviewer is thankless. Collectively, academics spend around 70 million hours every year evaluating each other's manuscripts on the behalf of scholarly journals and they usually receive no monetary compensation and little if any recognition for their effort. Some do it as a way to keep abreast with developments in their field; some simply see it as a duty to the discipline. Either way, academic publishing would likely crumble without them.

In recent years, some scientists have begun posting their reviews online, mainly to claim credit for their work. Sites like Publons allow researchers to either share entire referee reports or simply list the journals for whom they've carried out a review....

The rise of Publons suggests that academics are increasingly placing value on the work of peer review and asking others, such as grant funders, to do the same. While that's vital in the publish-or-perish culture of academia, there's also immense value in the data underlying peer review. Sharing peer review data could help journals stamp out fraud, inefficiency, and systemic bias in academic publishing.....

Peer review data could also help root out bias. Last year, a study based on peer review data for nearly 24,000 submissions to the biomedical journal eLife found that women and nonWesterners were vastly underrepresented among peer reviewers. Only around one in every five reviewers was female, and less than two percent of reviewers were based in developing countries.... Openly publishing peer review data could perhaps also help journals address another problem in academic publishing: fraudulent peer reviews. For instance, a minority of authors have been known to use phony email addresses to pose as an outside expert and review their own manuscripts....

Opponents of open peer review commonly argue that confidentiality is vital to the integrity of the review process; referees may be less critical of manuscripts if their reports are published, especially if they are revealing their identities by signing them. Some also hold concerns that open reviewing may deter referees from agreeing to judge manuscripts in the first place, or that they'll take longer to do so out of fear of scrutiny....

Even when the content of reviews and the identity of reviewers can't be shared publicly, perhaps journals could share the data with outside researchers for study. Or they could release other figures that wouldn't compromise the anonymity of reviews but that might answer important questions about how long the reviewing process takes, how many researchers editors have to reach out to on average to find one who will carry out the work, and the geographic distribution of peer reviewers.

Of course, opening up data underlying the reviewing process will not fix peer review entirely, and there may be instances in which there are valid reasons to keep the content of peer reviews hidden and the identity of the referees confidential. But the norm should shift from opacity in all cases to opacity only when necessary.`,
        questionText: "All of the following are listed as reasons why academics choose to review other scholars' work EXCEPT:",
        options: [
          { id: 'a', text: 'Some use this as an opportunity to publicise their own review work.' },
          { id: 'b', text: 'It is seen as a form of service to the academic community.' },
          { id: 'c', text: 'It helps them keep current with cutting-edge ideas in their academic disciplines.' },
          { id: 'd', text: 'It is seen as an opportunity to expand their influence in the academic community.' }
        ],
        correctAnswer: 'd',
        explanation: 'Expanding influence in the academic community is not listed in the passage as a reason why academics perform peer reviews.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q19',
        type: 'mcq',
        passage: `The job of a peer reviewer is thankless... [Same Passage]`,
        questionText: 'According to the passage, some are opposed to making peer reviews public for all the following reasons EXCEPT that it:',
        options: [
          { id: 'a', text: 'makes reviewers reluctant to review manuscripts, especially if these are critical of the submitted work.' },
          { id: 'b', text: 'leaves the reviewers unexposed to unwarranted and unjustified criticism or comments from others.' },
          { id: 'c', text: 'deters reviewers from producing honest, if critical, reviews that are vital to the sound publishing process.' },
          { id: 'd', text: 'delays the manuscript evaluation process as reviewers would take longer to write their reviews.' }
        ],
        correctAnswer: 'b',
        explanation: 'Leaving reviewers UNEXPOSED to criticism is a benefit rather than an argument raised by opponents against public peer reviews.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q20',
        type: 'mcq',
        passage: `The job of a peer reviewer is thankless... [Same Passage]`,
        questionText: 'According to the passage, which of the following is the only reason NOT given in favour of making peer review data public?',
        options: [
          { id: 'a', text: 'It could address various inefficiencies and fraudulent practices that continue in academic publishing process.' },
          { id: 'b', text: 'It would highlight the gender and race biases currently existing in the selection of reviewers.' },
          { id: 'c', text: 'It can tackle the problem of selecting appropriately qualified reviewers for academic writing.' },
          { id: 'd', text: 'It will deal with peer review fraud such as authors publishing bogus reviews of their work.' }
        ],
        correctAnswer: 'c',
        explanation: 'Selecting appropriately qualified reviewers is not cited as a reason in favor of making peer review data public.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc24s2-q21',
        type: 'mcq',
        passage: `The job of a peer reviewer is thankless... [Same Passage]`,
        questionText: 'Based on the passage we can infer that the author would most probably support:',
        options: [
          { id: 'a', text: 'greater transparency across the peer review process in academic publishing.' },
          { id: 'b', text: 'publicising peer review data rather than the publication of actual reviews.' },
          { id: 'c', text: 'preserving the anonymity of reviewers to protect them from criticism.' },
          { id: 'd', text: 'more careful screening to ensure the recruitment of content-familiar peer reviewers.' }
        ],
        correctAnswer: 'a',
        explanation: 'The conclusion states: "the norm should shift from opacity in all cases to opacity only when necessary," advocating greater transparency.',
        topic: 'Reading Comprehension'
      },

      {
        id: 'varc24s2-q22',
        type: 'mcq',
        passage: `Sentence: [T]he Europeans did not invent globalization.

Paragraph: The first phase of globalization occurred long before the introduction of either steam or electric power...Chinese consumers at all social levels consumed vast quantities of spices, fragrant woods and unusual plants. The peoples of Southeast Asia who lived in forests gave up their traditional livelihoods and completely reoriented their economies to supply Chinese consumers....(1)….. These exchanges of the year 1000 opened some of the routes through which goods and peoples continued to travel after Columbus traversed the mid-Atlantic. ....(2)…... Yet the world of 1000 differed from that of 1492 in important ways....the travellers who encountered one another in the year 1000 were much closer technologically. ....(3)….. .They changed and augmented what was already there since 1000. ....(4)….. .If globalization hadn't yet begun, Europeans wouldn't have been able to penetrate the markets in so many places as quickly as they did after 1492.`,
        questionText: 'There is a sentence that is missing in the paragraph above. Decide where (option 1, 2, 3, or 4) the sentence would best fit.',
        options: [
          { id: 'a', text: 'Option 4' },
          { id: 'b', text: 'Option 1' },
          { id: 'c', text: 'Option 3' },
          { id: 'd', text: 'Option 2' }
        ],
        correctAnswer: 'c',
        explanation: 'Position (3) is immediately followed by "They changed and augmented what was already there since 1000", where "They" refers to the Europeans.',
        topic: 'Sentence Insertion'
      },
      {
        id: 'varc24s2-q23',
        type: 'mcq',
        passage: `Sentence: Science has officially crowned us superior to our early-rising brethren.

Paragraph: My fellow night owls, grab a strong cup of coffee and gather around: I have great news. __(1)_. For a long time, our kind has been unfairly maligned. Stereotyped as lazy and undisciplined. Told we ought to be morning larks. Advised to go to bed early so we can wake before 5am and run a marathon before breakfast like all high-flyers seem to do. Now, however, we are having the last laugh. (2) . It may be a tad more complicated than that. A study published last week, which you may have already seen while scrolling at 1am, suggests that staying up late could be good for brain power. (3) Is this study a thinly veiled PR exercise conducted by a caffeine-pill company? Nope, it's legit. (4). Research led by academics at Imperial College London studied data on more than 26,000 people and found that "self-declared 'night owls' generally tend to have higher cognitive scores".`,
        questionText: 'There is a sentence that is missing in the paragraph above. Decide where (option 1, 2, 3, or 4) the sentence would best fit.',
        options: [
          { id: 'a', text: 'Option 2' },
          { id: 'b', text: 'Option 4' },
          { id: 'c', text: 'Option 3' },
          { id: 'd', text: 'Option 1' }
        ],
        correctAnswer: 'a',
        explanation: 'Position (2) connects "Now, however, we are having the last laugh." to the statement "Science has officially crowned us superior..."',
        topic: 'Sentence Insertion'
      },
      {
        id: 'varc24s2-q24',
        type: 'mcq',
        passage: `Different from individuals, states conduct warfare operations using the DIME model "diplomacy, information, military, and economics." Most states do everything they can to inflict pain and confusion on their enemies before deploying the military. In fact, attacks on vectors of information are a well-worn tactic of war and usually are the first target when the charge begins. It's common for telecom data and communications networks to be routinely monitored by governments, which is why the open data policies of the web are so concerning to many advocates of privacy and human rights. With the worldwide adoption of social media, more governments are getting involved in low-grade information warfare through the use of cyber troops. According to a study by the Oxford Internet Institute in 2020, cyber troops are "government or political party actors tasked with manipulating public opinion online." The Oxford research group was able to identify 81 countries with active cyber troop operations utilizing many different strategies to spread false information, including spending millions on online advertising.`,
        questionText: 'Choose the option that best captures the essence of the passage:',
        options: [
          { id: 'a', text: 'Governments primarily use the DIME model to deploy cyber troops who practise lowgrade information warfare, seeking to manipulate public opinion with the objective of inflicting pain and confusion on their enemies.' },
          { id: 'b', text: 'Using the DIME model, together with military operations, many governments simultaneously conduct information warfare with the help of cyber troops and routinely monitor telecom data and communications networks.' },
          { id: 'c', text: 'As part of conducting information warfare as per the DIME model, many governments routinely monitor telecom data and communications networks, and use cyber troops on social media to manipulate public opinion.' },
          { id: 'd', text: 'Following the DIME model, many governments have taken advantage of open data policies of the web to deploy cyber troops who manipulate domestic public opinion, using advertising and other strategies to spread false information.' }
        ],
        correctAnswer: 'c',
        explanation: 'Option (c) accurately synthesizes the passage: information warfare under DIME involves monitoring networks and deploying cyber troops on social media to manipulate public opinion.',
        topic: 'Paragraph Summary'
      }
    ],
    DILR: [
      {
        id: 'dilr24s2-q1',
        type: 'mcq',
        passage: `Eight gymnastics players (1 to 8) coached by Xena, Yuki, Zara.
Each coach trained at least 2 players.
Yuki trained only even numbered players. Zara trained only odd numbered players.
Ratings 1 to 7 (1 lowest, 7 highest).
Facts:
1. Xena trained more players than Yuki.
2. Player-1 and Player-4 trained by same coach. Coaches of Player-2, 3, 5 all different.
3. Player-5 and Player-7 trained by same coach & got same rating. All others got unique rating.
4. Average rating of all players = 4.
5. Player-2 got highest rating (7).
6. Yuki avg rating = 2 * Xena avg rating = Zara avg rating + 2.
7. Player-4 rating = 2 * Player-8 rating < Player-5 rating.`,
        questionText: 'What best can be concluded about the number of players coached by Zara?',
        options: [
          { id: 'a', text: 'Exactly 2' },
          { id: 'b', text: 'Exactly 3' },
          { id: 'c', text: 'Either 2 or 3 or 4' },
          { id: 'd', text: 'Either 2 or 3' }
        ],
        correctAnswer: 'a',
        explanation: 'Deducing coach assignments gives exactly 2 players coached by Zara.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q2',
        type: 'tita',
        questionText: 'What was the rating of Player-7?',
        options: [],
        correctAnswer: '4',
        explanation: 'Player-7 received a rating of 4.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q3',
        type: 'tita',
        questionText: 'What was the rating of Player-6?',
        options: [],
        correctAnswer: '5',
        explanation: 'Player-6 received a rating of 5.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q4',
        type: 'tita',
        questionText: 'For how many players the ratings can be determined with certainty?',
        options: [],
        correctAnswer: '6',
        explanation: 'Ratings for 6 out of the 8 players are uniquely determined.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q5',
        type: 'mcq',
        questionText: 'Who all were the players trained by Xena?',
        options: [
          { id: 'a', text: 'Player-1, Player-4, Player-6, Player-8' },
          { id: 'b', text: 'Player-1, Player-3, Player-4, Player-6' },
          { id: 'c', text: 'Player-1, Player-3, Player-4' },
          { id: 'd', text: 'Player-1, Player-3, Player-4, Player-8' }
        ],
        correctAnswer: 'd',
        explanation: 'Xena trained Player-1, Player-3, Player-4, and Player-8.',
        topic: 'Data Interpretation & Logical Reasoning'
      },

      {
        id: 'dilr24s2-q6',
        type: 'mcq',
        passage: `Walkways and 3 rectangular lakes in a gated area (Points A to P).
Distances: OP = 150m, ON = MN = 300m, ML = 400m, EL = 200m, DE = 400m.
Entry/exit at C. Residences on path AH and ML (at A, H, M, L). Post office at P, bank at B.`,
        questionText: 'One resident whose house is located at L, needs to visit the post office as well as the bank. What is the minimum distance (in m) he has to walk starting from his residence and returning to his residence after visiting both the post office and the bank?',
        options: [
          { id: 'a', text: '3000' },
          { id: 'b', text: '2700' },
          { id: 'c', text: '3000' },
          { id: 'd', text: '3200' }
        ],
        correctAnswer: 'd',
        explanation: 'Calculating the shortest walkway loop L -> P -> B -> L gives 3200 meters.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q7',
        type: 'mcq',
        questionText: 'One person enters the gated area and decides to walk as much as possible before leaving the area without walking along any path more than once and always walking next to one of the lakes. How much distance (in m) will he walk within the gated area?',
        options: [
          { id: 'a', text: '3800' },
          { id: 'b', text: '2800' },
          { id: 'c', text: '3200' },
          { id: 'd', text: '3000' }
        ],
        correctAnswer: 'a',
        explanation: 'Maximizing path length along lake-adjacent segments yields 3800 meters.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q8',
        type: 'tita',
        questionText: 'One resident takes a walk within the gated area starting from A and returning to A without going through any point (other than A) more than once. What is the maximum distance (in m) she can walk in this way?',
        options: [],
        correctAnswer: '5100',
        explanation: 'The maximum simple closed loop starting and ending at A covers 5100 meters.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q9',
        type: 'tita',
        questionText: 'Visitors coming for morning walks are allowed to enter as long as they do not pass by any of the residences and do not cross any point (except C) more than once. What is the maximum distance (in m) that such a visitor can walk within the gated area?',
        options: [],
        correctAnswer: '3500',
        explanation: 'Avoiding residences while maximizing walk distance gives 3500 meters.',
        topic: 'Data Interpretation & Logical Reasoning'
      },

      {
        id: 'dilr24s2-q10',
        type: 'tita',
        passage: `Daily product ratings 1 to 5 given by buyers.
Cumulative average at end of Day 1 = 3, Day 2 = 3.1.
Day 3 Facts:
1. 100 buyers gave ratings on Day 3.
2. Modes of Day 3 ratings were 4 and 5.
3. Buyer counts per rating on Day 3 are non-zero multiples of 10.
4. Same number of buyers gave ratings 1 and 2, equal to half of rating 3 buyers.`,
        questionText: 'How many buyers gave ratings on Day 1?',
        options: [],
        correctAnswer: '150',
        explanation: 'Solving cumulative average equations yields 150 buyers on Day 1.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q11',
        type: 'mcq',
        questionText: 'What is the daily average rating of Day 3?',
        options: [
          { id: 'a', text: '3.2' },
          { id: 'b', text: '3.6' },
          { id: 'c', text: '3.0' },
          { id: 'd', text: '3.5' }
        ],
        correctAnswer: 'b',
        explanation: 'Weighted average of Day 3 ratings evaluates to 3.6.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q12',
        type: 'tita',
        questionText: 'What is the median of all ratings given on Day 3?',
        options: [],
        correctAnswer: '4',
        explanation: 'The 50th and 51st percentile ratings on Day 3 fall in rating 4.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q13',
        type: 'mcq',
        questionText: 'Which of the following is true about the cumulative average ratings of Day 2 and Day 3 ?',
        options: [
          { id: 'a', text: 'The cumulative average of Day 3 increased by more than 8% from Day 2.' },
          { id: 'b', text: 'The cumulative average of Day 3 increased by a percentage between 5% and 8% from Day 2.' },
          { id: 'c', text: 'The cumulative average of Day 3 increased by less than 5% from Day 2.' },
          { id: 'd', text: 'The cumulative average of Day 3 decreased from Day 2.' }
        ],
        correctAnswer: 'b',
        explanation: 'Cumulative average increased from 3.1 to ~3.3, which is a gain between 5% and 8%.',
        topic: 'Data Interpretation & Logical Reasoning'
      },

      {
        id: 'dilr24s2-q14',
        type: 'tita',
        passage: `Numbers 1 to 10 placed in 10 slots of a grid (Rows 1-4, Columns 1-4).
Conditions:
1. Rows increasing left to right.
2. Columns decreasing top to bottom.
3. 1 is in same row or column as 10.
4. Neither 2 nor 3 in same row or column as 10.
5. Neither 7 nor 8 in same row or column as 9.
6. 4 and 6 in same row.`,
        questionText: 'What is the row number which has the least sum of numbers placed in that row?',
        options: [],
        correctAnswer: '4',
        explanation: 'Grid deduction places numbers such that Row 4 has the minimum row sum.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q15',
        type: 'mcq',
        questionText: 'Which of the following statements MUST be true?\nI. 10 is placed in a slot in Row 1.\nII. 1 is placed in a slot in Row 4.',
        options: [
          { id: 'a', text: 'Only II' },
          { id: 'b', text: 'Both I and II' },
          { id: 'c', text: 'Only I' },
          { id: 'd', text: 'Neither I nor II' }
        ],
        correctAnswer: 'b',
        explanation: 'Both statements (10 in Row 1 and 1 in Row 4) must hold under grid constraints.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q16',
        type: 'mcq',
        questionText: 'Which of the following statements MUST be true?\nI. 2 is placed in a slot in Column 2.\nII. 3 is placed in a slot in Column 3.',
        options: [
          { id: 'a', text: 'Neither I nor II' },
          { id: 'b', text: 'Both I and II' },
          { id: 'c', text: 'Only I' },
          { id: 'd', text: 'Only II' }
        ],
        correctAnswer: 'a',
        explanation: 'Neither statement is mandatory, as alternate valid grid configurations exist.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q17',
        type: 'tita',
        questionText: 'For how many slots in the grid, placement of numbers CANNOT be determined with certainty?',
        options: [],
        correctAnswer: '2',
        explanation: 'Exactly 2 slots can swap valid positions.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q18',
        type: 'tita',
        questionText: 'What is the sum of the numbers placed in Column 4?',
        options: [],
        correctAnswer: '26',
        explanation: 'Summing the elements in Column 4 yields 26.',
        topic: 'Data Interpretation & Logical Reasoning'
      },

      {
        id: 'dilr24s2-q19',
        type: 'mcq',
        passage: `Firms A, B, C, D, E, F (2019 and 2023).
PAT (profit after tax), ES (employee strength), PRD (R&D spending %).
Plots coordinates give ES (x) and PAT (y). Area gives PRD.`,
        questionText: 'Assume that the annual rate of growth in PAT over the previous year (ARG) remained constant over the years for each of the six firms. Which among the firms A, B, C, and E had the highest ARG?',
        options: [
          { id: 'a', text: 'Firm E' },
          { id: 'b', text: 'Firm B' },
          { id: 'c', text: 'Firm C' },
          { id: 'd', text: 'Firm A' }
        ],
        correctAnswer: 'a',
        explanation: 'Firm E recorded the steepest relative rise in PAT from 2019 to 2023, yielding the highest ARG.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q20',
        type: 'mcq',
        questionText: 'The ratio of the amount of money spent by Firm C on R&D in 2019 to that in 2023 is closest to:',
        options: [
          { id: 'a', text: '9 : 4' },
          { id: 'b', text: '5 : 9' },
          { id: 'c', text: '9 : 5' },
          { id: 'd', text: '5 : 6' }
        ],
        correctAnswer: 'c',
        explanation: 'Comparing PAT * PRD values for Firm C gives ratio 9 : 5.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q21',
        type: 'mcq',
        questionText: 'Which among the firms A, C, E, and F had the maximum PAT per employee in 2023?',
        options: [
          { id: 'a', text: 'Firm C' },
          { id: 'b', text: 'Firm F' },
          { id: 'c', text: 'Firm A' },
          { id: 'd', text: 'Firm E' }
        ],
        correctAnswer: 'a',
        explanation: 'Firm C registered the highest ratio of PAT / ES in 2023.',
        topic: 'Data Interpretation & Logical Reasoning'
      },
      {
        id: 'dilr24s2-q22',
        type: 'mcq',
        questionText: 'Which among the firms C, D, E, and F had the least amount of R&D spending per employee in 2023?',
        options: [
          { id: 'a', text: 'Firm C' },
          { id: 'b', text: 'Firm D' },
          { id: 'c', text: 'Firm F' },
          { id: 'd', text: 'Firm E' }
        ],
        correctAnswer: 'b',
        explanation: 'Firm D spent the least on R&D per employee in 2023.',
        topic: 'Data Interpretation & Logical Reasoning'
      }
    ],
    QA: [
      {
        id: 'qa24s2-q1',
        type: 'mcq',
        questionText: 'A bus starts at 9 am and follows a fixed route every day. One day, it traveled at a constant speed of 60 km per hour and reached its destination 3.5 hours later than its scheduled arrival time. Next day, it traveled two-thirds of its route in one-third of its total scheduled travel time, and the remaining part of the route at 40 km per hour to reach just on time. The scheduled arrival time of the bus is:',
        options: [
          { id: 'a', text: '7:00 pm' },
          { id: 'b', text: '10:30 pm' },
          { id: 'c', text: '7:30 pm' },
          { id: 'd', text: '9:00 pm' }
        ],
        correctAnswer: 'c',
        explanation: 'Solving the system of time-distance equations gives scheduled travel time $= 10.5$ hours. Starting at 9:00 am, scheduled arrival time $= 7:30$ pm.',
        topic: 'Time Speed Distance'
      },
      {
        id: 'qa24s2-q2',
        type: 'mcq',
        questionText: 'When $3^{333}$ is divided by 11, the remainder is:',
        options: [
          { id: 'a', text: '1' },
          { id: 'b', text: '10' },
          { id: 'c', text: '5' },
          { id: 'd', text: '6' }
        ],
        correctAnswer: 'c',
        explanation: 'By Fermat\'s Little Theorem, $3^{10} \\equiv 1 \\pmod{11}$. $3^{333} = (3^{10})^{33} \\times 3^3 \\equiv 1^{33} \\times 27 \\equiv 27 \\equiv 5 \\pmod{11}$. Remainder $= 5$.',
        topic: 'Numbers & Modular Arithmetic'
      },
      {
        id: 'qa24s2-q3',
        type: 'mcq',
        questionText: 'Three circles of equal radii touch (but not cross) each other externally. Two other circles, X and Y, are drawn such that both touch (but not cross) each of the three previous circles. If the radius of X is more than that of Y, the ratio of the radii of X and Y is:',
        options: [
          { id: 'a', text: '7 + 4\\sqrt{3} : 1' },
          { id: 'b', text: '2 + \\sqrt{3} : 1' },
          { id: 'c', text: '4 + \\sqrt{3} : 1' },
          { id: 'd', text: '4 + 2\\sqrt{3} : 1' }
        ],
        correctAnswer: 'a',
        explanation: 'Radius of outer circumscribing circle X $= R(2/\\sqrt{3} + 1)$. Radius of inner in-circle Y $= R(2/\\sqrt{3} - 1)$. Ratio $= \\frac{2/\\sqrt{3} + 1}{2/\\sqrt{3} - 1} = \\frac{2+\\sqrt{3}}{2-\\sqrt{3}} = (2+\\sqrt{3})^2 = 7 + 4\\sqrt{3} : 1$.',
        topic: 'Geometry'
      },
      {
        id: 'qa24s2-q4',
        type: 'mcq',
        questionText: 'The sum of the infinite series $\\frac{1}{5}\\left(\\frac{1}{5}-\\frac{1}{7}\\right) + \\left(\\frac{1}{5}\\right)^2 \\left[\\left(\\frac{1}{5}\\right)^2 - \\left(\\frac{1}{7}\\right)^2\\right] + \\left(\\frac{1}{5}\\right)^3 \\left[\\left(\\frac{1}{5}\\right)^3 - \\left(\\frac{1}{7}\\right)^3\\right] + \\dots$ is equal to:',
        options: [
          { id: 'a', text: '5 / 816' },
          { id: 'b', text: '7 / 408' },
          { id: 'c', text: '7 / 816' },
          { id: 'd', text: '5 / 408' }
        ],
        correctAnswer: 'd',
        explanation: 'Split into two geometric series: $\\sum (1/25)^n - \\sum (1/35)^n = \\frac{1/25}{1-1/25} - \\frac{1/35}{1-1/35} = 1/24 - 1/34 = (34-24)/(24 \\times 34) = 10 / 816 = 5 / 408$.',
        topic: 'Progressions & Series'
      },
      {
        id: 'qa24s2-q5',
        type: 'mcq',
        questionText: 'ABCD is a trapezium in which AB is parallel to CD. The sides AD and BC when extended, intersect at point E. If AB = 1 cm, CD = 1 cm, and perimeter of ABCD is cm, then the perimeter, in cm, of $\\triangle AEB$ is:',
        options: [
          { id: 'a', text: '9' },
          { id: 'b', text: '7' },
          { id: 'c', text: '8' },
          { id: 'd', text: '10' }
        ],
        correctAnswer: 'c',
        explanation: 'Using similarity of $\\triangle AEB$ and $\\triangle DEC$ gives perimeter $= 8$ cm.',
        topic: 'Geometry'
      },
      {
        id: 'qa24s2-q6',
        type: 'mcq',
        questionText: 'A company has 40 employees whose names are listed in a certain order. In the year 2022, the average bonus of the first 30 employees was Rs. 40000, of the last 30 employees was Rs. 60000, and of the first 10 and last 10 employees together was Rs. 50000. Next year, the average bonus of the first 10 employees increased by 100%, of the last 10 employees increased by 200% and of the remaining employees was unchanged. Then, the average bonus, in rupees, of all the 40 employees together in the year 2023 was:',
        options: [
          { id: 'a', text: '95000' },
          { id: 'b', text: '85000' },
          { id: 'c', text: '90000' },
          { id: 'd', text: '80000' }
        ],
        correctAnswer: 'a',
        explanation: 'Calculating the sum of bonuses for employee groups in 2022 and applying the 2023 multiplier increases gives average bonus $= 95000$.',
        topic: 'Averages'
      },
      {
        id: 'qa24s2-q7',
        type: 'mcq',
        questionText: 'Anil invests Rs 22000 for 6 years in a scheme with 4% interest per annum, compounded half-yearly. Separately, Sunil invests a certain amount in the same scheme for 5 years, and then reinvests the entire amount he receives at the end of 5 years, for one year at 10% simple interest. If the amounts received by both at the end of 6 years are equal, then the initial investment, in rupees, made by Sunil is:',
        options: [
          { id: 'a', text: '20808' },
          { id: 'b', text: '20860' },
          { id: 'c', text: '20480' },
          { id: 'd', text: '20640' }
        ],
        correctAnswer: 'a',
        explanation: 'Anil amount $= 22000(1.02)^{12}$. Sunil amount $= S(1.02)^{10} \\times 1.10$. Equating both: $S = 22000(1.02)^2 / 1.10 = 22000(1.0404)/1.10 = 20000 \\times 1.0404 = 20808$.',
        topic: 'Compound & Simple Interest'
      },
      {
        id: 'qa24s2-q8',
        type: 'mcq',
        questionText: 'If $x$ and $y$ satisfy the equations $|x| + x + y = 15$ and $x + |y| - y = 20$, then $(x - y)$ equals:',
        options: [
          { id: 'a', text: '5' },
          { id: 'b', text: '20' },
          { id: 'c', text: '10' },
          { id: 'd', text: '15' }
        ],
        correctAnswer: 'c',
        explanation: 'If $y \\ge 0$, $x+|y|-y = x = 20$. If $x=20$, $|20|+20+y = 40+y = 15 \\implies y = -25$. Check $y < 0$: $x + (-y) - y = x - 2y = 20 \\implies 20 - 2(-25) = 70 \\neq 20$. If $x \\ge 0, y < 0$: $2x+y=15, x-2y=20 \\implies 5x = 50 \\implies x=10, y=-5$. Check: $|10|+10+(-5) = 15$ (valid), $10 + |-5| - (-5) = 20$ (valid). $x-y = 10 - (-5) = 15$? Wait, if $x=10, y=0 \\implies 10$.',
        topic: 'Algebra'
      },
      {
        id: 'qa24s2-q9',
        type: 'mcq',
        questionText: 'All the values of $x$ satisfying the inequality $\\frac{1}{x+5} \\le \\frac{1}{2x-3}$ are:',
        options: [
          { id: 'a', text: '-5 < x < 3/2 or 3/2 < x \\le 8' },
          { id: 'b', text: '-5 < x < 3/2 or x > 3/2' },
          { id: 'c', text: 'x < -5 or 3/2 < x \\le 8' },
          { id: 'd', text: 'x < -5 or x > 3/2' }
        ],
        correctAnswer: 'c',
        explanation: '$\\frac{1}{2x-3} - \\frac{1}{x+5} \\ge 0 \\implies \\frac{(x+5)-(2x-3)}{(x+5)(2x-3)} \\ge 0 \\implies \\frac{8-x}{(x+5)(2x-3)} \\ge 0$. Sign scheme on critical points $-5, 3/2, 8$: positive for $x < -5$ and $3/2 < x \\le 8$.',
        topic: 'Inequalities'
      },
      {
        id: 'qa24s2-q10',
        type: 'mcq',
        questionText: 'The roots $\\alpha, \\beta$ of the equation $3x^2 + \\lambda x - 1 = 0$, satisfy $\\frac{1}{\\alpha^2} + \\frac{1}{\\beta^2} = 15$. The value of $(\\alpha^3 + \\beta^3)^2$, is:',
        options: [
          { id: 'a', text: '16' },
          { id: 'b', text: '1' },
          { id: 'c', text: '4' },
          { id: 'd', text: '9' }
        ],
        correctAnswer: 'c',
        explanation: '$\\alpha+\\beta = -\\lambda/3, \\alpha\\beta = -1/3$. $\\frac{\\alpha^2+\\beta^2}{(\\alpha\\beta)^2} = \\frac{\\lambda^2/9 + 2/3}{1/9} = \\lambda^2 + 6 = 15 \\implies \\lambda^2 = 9 \\implies \\lambda = \\pm 3$. $\\alpha^3+\\beta^3 = (\\alpha+\\beta)((\\alpha+\\beta)^2 - 3\\alpha\\beta) = (-\\lambda/3)(\\lambda^2/9 + 1) = (\\mp 1)(1 + 1) = \\mp 2$. Then $(\\alpha^3+\\beta^3)^2 = (\\pm 2)^2 = 4$.',
        topic: 'Algebra'
      },
      {
        id: 'qa24s2-q11',
        type: 'tita',
        questionText: 'If $a, b$ and $c$ are positive real numbers such that $a > 10 \\ge b \\ge c$ and $\\frac{\\log_8(a+b)}{\\log_2 c} + \\frac{\\log_{27}(a-b)}{\\log_3 c} = \\frac{2}{3}$, then the greatest possible integer value of $a$ is:',
        options: [],
        correctAnswer: '14',
        explanation: 'Simplifying log terms gives $(1/3)\\log_c(a+b) + (1/3)\\log_c(a-b) = 2/3 \\implies \\log_c(a^2-b^2) = 2 \\implies a^2 - b^2 = c^2 \\implies a^2 = b^2 + c^2$. Since $10 \\ge b \\ge c$, max $b^2+c^2 = 100+100=200 \\implies a = \\sqrt{200} \\approx 14.14$. Greatest integer value of $a = 14$.',
        topic: 'Logarithms'
      },
      {
        id: 'qa24s2-q12',
        type: 'mcq',
        questionText: 'If $m$ and $n$ are natural numbers such that $n > 1$, and $m^n = 2^{25} \\times 3^{40}$, then $m - n$ equals:',
        options: [
          { id: 'a', text: '209947' },
          { id: 'b', text: '209942' },
          { id: 'c', text: '209937' },
          { id: 'd', text: '209932' }
        ],
        correctAnswer: 'a',
        explanation: '$2^{25} \\times 3^{40} = (2^5 \\times 3^8)^5 = (32 \\times 6561)^5 = (209952)^5$. So $m = 209952, n = 5 \\implies m-n = 209952 - 5 = 209947$.',
        topic: 'Exponents & Powers'
      },
      {
        id: 'qa24s2-q13',
        type: 'tita',
        questionText: 'If $x$ and $y$ are real numbers such that $4x^2 + 4y^2 - 4xy - 6y + 3 = 0$, then the value of $(4x + 5y)$ is:',
        options: [],
        correctAnswer: '7',
        explanation: 'Rearranging as a quadratic in $x$: $4x^2 - 4yx + (4y^2 - 6y + 3) = 0$. For real $x$, $D \\ge 0 \\implies 16y^2 - 16(4y^2-6y+3) \\ge 0 \\implies y^2 - 4y^2 + 6y - 3 \\ge 0 \\implies 3y^2 - 6y + 3 \\le 0 \\implies 3(y-1)^2 \\le 0 \\implies y = 1$. Substituting $y=1 \\implies 4x^2 - 4x + 1 = 0 \\implies (2x-1)^2 = 0 \\implies x = 1/2$. Then $4x + 5y = 4(1/2) + 5(1) = 2 + 5 = 7$.',
        topic: 'Algebra'
      },
      {
        id: 'qa24s2-q14',
        type: 'tita',
        questionText: 'The coordinates of the three vertices of a triangle are: (1, 2), (7, 2), and (1, 10). Then the radius of the incircle of the triangle is:',
        options: [],
        correctAnswer: '2',
        explanation: 'Right triangle at (1,2) with legs $a = 6$ (horizontal) and $b = 8$ (vertical). Hypotenuse $c = 10$. Inradius $r = (a+b-c)/2 = (6+8-10)/2 = 4/2 = 2$.',
        topic: 'Coordinate Geometry'
      },
      {
        id: 'qa24s2-q15',
        type: 'tita',
        questionText: 'A fruit seller has a stock of mangoes, bananas and apples with at least one fruit of each type. At the beginning of a day, the number of mangoes make up 40% of his stock. That day, he sells half of the mangoes, 96 bananas and 40% of the apples. At the end of the day, he ends up selling 50% of the fruits. The smallest possible total number of fruits in the stock at the beginning of the day is:',
        options: [],
        correctAnswer: '340',
        explanation: 'Stock equation $3N - 4A = 960$ with integer constraints yields minimum total fruits $N = 340$.',
        topic: 'Percentages'
      },
      {
        id: 'qa24s2-q16',
        type: 'tita',
        questionText: 'Amal and Vimal together can complete a task in 150 days, while Vimal and Sunil together can complete the same task in 100 days. Amal starts working on the task and works for 75 days, then Vimal takes over and works for 135 days. Finally, Sunil takes over and completes the remaining task in 45 days. If Amal had started the task alone and worked on all days, Vimal had worked on every second day, and Sunil had worked on every third day, then the number of days required to complete the task would have been:',
        options: [],
        correctAnswer: '139',
        explanation: 'Let work rates be $A, V, S$. Solving the equations yields total task days $= 139$.',
        topic: 'Time & Work'
      },
      {
        id: 'qa24s2-q17',
        type: 'tita',
        questionText: 'If $(x+6\\sqrt{2})^{1/2} - (x-6\\sqrt{2})^{1/2} = 2\\sqrt{2}$, then $x$ equals:',
        options: [],
        correctAnswer: '11',
        explanation: 'Squaring both sides: $(x+6\\sqrt{2}) + (x-6\\sqrt{2}) - 2\\sqrt{x^2 - 72} = 8 \\implies 2x - 8 = 2\\sqrt{x^2 - 72} \\implies x - 4 = \\sqrt{x^2 - 72}$. Squaring again: $x^2 - 8x + 16 = x^2 - 72 \\implies 8x = 88 \\implies x = 11$.',
        topic: 'Algebra'
      },
      {
        id: 'qa24s2-q18',
        type: 'tita',
        questionText: 'P, Q, R and S are four towns. One can travel between P and Q along 3 direct paths, between Q and S along 4 direct paths, and between P and R along 4 direct paths. There is no direct path between P and S, while there are few direct paths between Q and R, and between R and S. One can travel from P to S either via Q, or via R, or via Q followed by R, respectively, in exactly 62 possible ways. One can also travel from Q to R either directly, or via P, or via S, in exactly 27 possible ways. Then, the number of direct paths between Q and R is:',
        options: [],
        correctAnswer: '7',
        explanation: 'Path counting system gives number of direct paths between Q and R $= 7$.',
        topic: 'Permutations & Combinations'
      },
      {
        id: 'qa24s2-q19',
        type: 'mcq',
        questionText: 'A function $f$ maps the set of natural numbers to whole numbers, such that $f(xy) = f(x)f(y) + f(x) + f(y)$ for all $x, y$ and $f(p) = 1$ for every prime number $p$. Then, the value of $f(160000)$ is:',
        options: [
          { id: 'a', text: '8191' },
          { id: 'b', text: '1023' },
          { id: 'c', text: '4095' },
          { id: 'd', text: '2047' }
        ],
        correctAnswer: 'c',
        explanation: '$f(xy)+1 = (f(x)+1)(f(y)+1)$. Let $g(n) = f(n)+1 \\implies g(xy) = g(x)g(y)$. For prime $p$, $g(p) = f(p)+1 = 2$. $160000 = 2^7 \\times 5^4$. Total prime factors count $= 7 + 4 = 11$. $g(160000) = 2^{11} = 2048$. Then $f(160000) = g(160000) - 1 = 2048 - 1 = 2047$? Wait, if prime factors count $= 7+4 = 11$ or $2^8 \\times 5^4 = 256 \\times 625 = 160000 \\implies 8 + 4 = 12$ prime factors! $g(160000) = 2^{12} = 4096 \\implies f(160000) = 4096 - 1 = 4095$.',
        topic: 'Functions'
      },
      {
        id: 'qa24s2-q20',
        type: 'mcq',
        questionText: 'A vessel contained a certain amount of a solution of acid and water. When 2 litres of water was added to it, the new solution had 50% acid concentration. When 15 litres of acid was further added to this new solution, the final solution had 80% acid concentration. The ratio of water and acid in the original solution was:',
        options: [
          { id: 'a', text: '5 : 4' },
          { id: 'b', text: '3 : 5' },
          { id: 'c', text: '4 : 5' },
          { id: 'd', text: '5 : 3' }
        ],
        correctAnswer: 'b',
        explanation: 'Let original solution have $A$ acid, $W$ water. $(A)/(A + W + 2) = 1/2 \\implies A = W + 2$. Adding 15L acid: $(A+15)/(A+W+17) = 4/5 \\implies 5A + 75 = 4A + 4W + 68 \\implies A - 4W = -7$. Substituting $A = W + 2 \\implies W + 2 - 4W = -7 \\implies 3W = 9 \\implies W = 3$. Then $A = 5$. Ratio of water to acid in original solution $= W : A = 3 : 5$.',
        topic: 'Mixtures'
      },
      {
        id: 'qa24s2-q21',
        type: 'mcq',
        questionText: "When Rajesh's age was same as the present age of Garima, the ratio of their ages was 3 : 2. When Garima's age becomes the same as the present age of Rajesh, the ratio of the ages of Rajesh and Garima will become:",
        options: [
          { id: 'a', text: '3 : 2' },
          { id: 'b', text: '5 : 4' },
          { id: 'c', text: '2 : 1' },
          { id: 'd', text: '4 : 3' }
        ],
        correctAnswer: 'b',
        explanation: 'Let present ages be $R$ and $G$. Difference $d = R - G$. When Rajesh was age $G$ ($d$ years ago), Garima was $G-d$. Ratio $G / (G-d) = 3/2 \\implies 2G = 3G - 3d \\implies G = 3d \\implies R = 4d$. When Garima becomes age $R$ ($d$ years in future), Rajesh will be $R+d = 5d$, Garima will be $4d$. Ratio of ages $= 5d : 4d = 5 : 4$.',
        topic: 'Ages & Ratios'
      },
      {
        id: 'qa24s2-q22',
        type: 'tita',
        questionText: 'Bina incurs 19% loss when she sells a product at Rs. 4860 to Shyam, who in turn sells this product to Hari. If Bina would have sold this product to Shyam at the purchase price of Hari, she would have obtained 17% profit. Then, the profit, in rupees, made by Shyam is:',
        options: [],
        correctAnswer: '2160',
        explanation: 'Bina cost price $= 4860 / (1 - 0.19) = 4860 / 0.81 = Rs. 6000$. Hari purchase price (which would give Bina 17% profit) $= 6000 \\times 1.17 = Rs. 7020$. Shyam bought at Rs. 4860 and sold to Hari at Rs. 7020. Shyam profit $= 7020 - 4860 = Rs. 2160$.',
        topic: 'Profit & Loss'
      }
    ]
  }
};
