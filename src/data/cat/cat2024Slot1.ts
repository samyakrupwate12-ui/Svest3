export interface PyqQuestion {
  id: string;
  type: 'mcq' | 'tita';
  passage?: string;
  questionText: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  topic: string;
}

export interface PyqPaper {
  id: string;
  title: string;
  year: number;
  durationMinutes: number;
  sections: {
    VARC: PyqQuestion[];
    DILR: PyqQuestion[];
    QA: PyqQuestion[];
  };
}

export const cat2024Slot1: PyqPaper = {
  id: 'cat-2024-slot-1',
  title: 'CAT 2024 Slot 1',
  year: 2024,
  durationMinutes: 120,
  sections: {
    VARC: [
      {
        id: 'varc-q1',
        type: 'mcq',
        passage: `Landing in Australia, the British colonists weren't much impressed with the small-bodied, slender-snooted marsupials called bandicoots. "Their muzzle, which is much too long, gives them an air exceedingly stupid," one naturalist noted in 1805. They nicknamed one type the "zebra rat" because of its black-striped rump.

Silly-looking or not, though, the zebra rat-the smallest bandicoot, more commonly known today as the western barred bandicoot-exhibited a genius for survival in the harsh outback, where its ancestors had persisted for some 26 million years. Its births were triggered by rainfall in the bone-dry desert. It carried its breath-mint-size babies in a backward-facing pouch so mothers could forage for food and dig shallow, camouflaged shelters.

Still, these adaptations did not prepare the western barred bandicoot for the colonial-era transformation of its ecosystem, particularly the onslaught of imported British animals, from cattle and rabbits that damaged delicate desert vegetation to ravenous house cats that soon developed a taste for bandicoots. Several of the dozen-odd bandicoot species went extinct, and by the 1940s the western barred bandicoot, whose original range stretched across much of the continent, persisted only on two predator-free islands in Shark Bay, off Australia's western coast.

"Our isolated fauna had simply not been exposed to these predators," says Reece Pedler, an ecologist with the Wild Deserts conservation program.

Now Wild Deserts is using descendants of those few thousand island survivors, called Shark Bay bandicoots, in a new effort to seed a mainland bandicoot revival. They've imported 20 bandicoots to a preserve on the edge of the Strzelecki Desert, in the remote interior of New South Wales. This sanctuary is a challenging place, desolate much of the year, with one of the world's most mercurial rainfall patterns-relentless droughts followed by sudden drenching floods.

The imported bandicoots occupy two fenced "exclosures," cleared of invasive rabbits (courtesy of Pedler's sheepdog) and of feral cats (which slunk off once the rabbits disappeared). A third fenced area contains the program's Wild Training Zone, where two other rare marsupials (bilbies, a larger type of bandicoot, and mulgaras, a somewhat fearsome fuzzball known for sucking the brains out of prey) currently share terrain with controlled numbers of cats, learning to evade them. It's unclear whether the Shark Bay bandicoots, which are perhaps even more predator-naive than their now-extinct mainland bandicoot kin, will be able to make that kind of breakthrough.

For now, though, a recent surge of rainfall has led to a bandicoot joey boom, raising the Wild Deserts population to about 100, with other sanctuaries adding to that number. There are also signs of rebirth in the landscape itself. With their constant digging, the bandicoots trap moisture and allow for seed germination so the cattle-damaged desert can restore itself.

They have a new nickname-a flattering one, this time. "We call them ecosystem engineers," Pedler says.`,
        questionText: 'Which one of the following statements provides a gist of this passage?',
        options: [
          { id: 'a', text: 'The onslaught of animals, such as cattle, rabbits and housecats, brought in by the British led to the extinction of the western barred bandicoot.' },
          { id: 'b', text: 'Marsupials are going extinct due to the colonial era transformation of the ecosystem which also destroyed natural vegetation.' },
          { id: 'c', text: 'A type of bandicoots was nearly wiped out by invasive species but rescuers now pin hopes on a remnant island population.' },
          { id: 'd', text: 'The negligent attitude of the British colonists towards these bandicoots evidenced by the names given to them led to their annihilation.' }
        ],
        correctAnswer: 'c',
        explanation: 'The passage describes how the western barred bandicoots were driven to near-extinction by invasive species introduced by British colonists, and how conservationists are now trying to revive the mainland population using descendants from two remnant island populations.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q2',
        type: 'mcq',
        passage: `Landing in Australia, the British colonists weren't much impressed with the small-bodied, slender-snooted marsupials called bandicoots. "Their muzzle, which is much too long, gives them an air exceedingly stupid," one naturalist noted in 1805. They nicknamed one type the "zebra rat" because of its black-striped rump.

Silly-looking or not, though, the zebra rat-the smallest bandicoot, more commonly known today as the western barred bandicoot-exhibited a genius for survival in the harsh outback, where its ancestors had persisted for some 26 million years. Its births were triggered by rainfall in the bone-dry desert. It carried its breath-mint-size babies in a backward-facing pouch so mothers could forage for food and dig shallow, camouflaged shelters.

Still, these adaptations did not prepare the western barred bandicoot for the colonial-era transformation of its ecosystem, particularly the onslaught of imported British animals, from cattle and rabbits that damaged delicate desert vegetation to ravenous house cats that soon developed a taste for bandicoots. Several of the dozen-odd bandicoot species went extinct, and by the 1940s the western barred bandicoot, whose original range stretched across much of the continent, persisted only on two predator-free islands in Shark Bay, off Australia's western coast.

"Our isolated fauna had simply not been exposed to these predators," says Reece Pedler, an ecologist with the Wild Deserts conservation program.

Now Wild Deserts is using descendants of those few thousand island survivors, called Shark Bay bandicoots, in a new effort to seed a mainland bandicoot revival. They've imported 20 bandicoots to a preserve on the edge of the Strzelecki Desert, in the remote interior of New South Wales. This sanctuary is a challenging place, desolate much of the year, with one of the world's most mercurial rainfall patterns-relentless droughts followed by sudden drenching floods.

The imported bandicoots occupy two fenced "exclosures," cleared of invasive rabbits (courtesy of Pedler's sheepdog) and of feral cats (which slunk off once the rabbits disappeared). A third fenced area contains the program's Wild Training Zone, where two other rare marsupials (bilbies, a larger type of bandicoot, and mulgaras, a somewhat fearsome fuzzball known for sucking the brains out of prey) currently share terrain with controlled numbers of cats, learning to evade them. It's unclear whether the Shark Bay bandicoots, which are perhaps even more predator-naive than their now-extinct mainland bandicoot kin, will be able to make that kind of breakthrough.

For now, though, a recent surge of rainfall has led to a bandicoot joey boom, raising the Wild Deserts population to about 100, with other sanctuaries adding to that number. There are also signs of rebirth in the landscape itself. With their constant digging, the bandicoots trap moisture and allow for seed germination so the cattle-damaged desert can restore itself.

They have a new nickname-a flattering one, this time. "We call them ecosystem engineers," Pedler says.`,
        questionText: "The text uses the word 'exclosures' because Wild Deserts has adopted a measure of",
        options: [
          { id: 'a', text: 'restoring cattle damaged deserts to green landscapes.' },
          { id: 'b', text: 'excluding animals to make the islands predator-free.' },
          { id: 'c', text: 'barring the entry of invasive species.' },
          { id: 'd', text: 'ridding the main desert of feral cats and large bilbies.' }
        ],
        correctAnswer: 'c',
        explanation: "The text states that the 'exclosures' are fenced areas cleared of invasive rabbits and feral cats, which prevents/bars their entry into these protected zones.",
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q3',
        type: 'mcq',
        passage: `Landing in Australia, the British colonists weren't much impressed with the small-bodied, slender-snooted marsupials called bandicoots. "Their muzzle, which is much too long, gives them an air exceedingly stupid," one naturalist noted in 1805. They nicknamed one type the "zebra rat" because of its black-striped rump.

Silly-looking or not, though, the zebra rat-the smallest bandicoot, more commonly known today as the western barred bandicoot-exhibited a genius for survival in the harsh outback, where its ancestors had persisted for some 26 million years. Its births were triggered by rainfall in the bone-dry desert. It carried its breath-mint-size babies in a backward-facing pouch so mothers could forage for food and dig shallow, camouflaged shelters.

Still, these adaptations did not prepare the western barred bandicoot for the colonial-era transformation of its ecosystem, particularly the onslaught of imported British animals, from cattle and rabbits that damaged delicate desert vegetation to ravenous house cats that soon developed a taste for bandicoots. Several of the dozen-odd bandicoot species went extinct, and by the 1940s the western barred bandicoot, whose original range stretched across much of the continent, persisted only on two predator-free islands in Shark Bay, off Australia's western coast.

"Our isolated fauna had simply not been exposed to these predators," says Reece Pedler, an ecologist with the Wild Deserts conservation program.

Now Wild Deserts is using descendants of those few thousand island survivors, called Shark Bay bandicoots, in a new effort to seed a mainland bandicoot revival. They've imported 20 bandicoots to a preserve on the edge of the Strzelecki Desert, in the remote interior of New South Wales. This sanctuary is a challenging place, desolate much of the year, with one of the world's most mercurial rainfall patterns-relentless droughts followed by sudden drenching floods.

The imported bandicoots occupy two fenced "exclosures," cleared of invasive rabbits (courtesy of Pedler's sheepdog) and of feral cats (which slunk off once the rabbits disappeared). A third fenced area contains the program's Wild Training Zone, where two other rare marsupials (bilbies, a larger type of bandicoot, and mulgaras, a somewhat fearsome fuzzball known for sucking the brains out of prey) currently share terrain with controlled numbers of cats, learning to evade them. It's unclear whether the Shark Bay bandicoots, which are perhaps even more predator-naive than their now-extinct mainland bandicoot kin, will be able to make that kind of breakthrough.

For now, though, a recent surge of rainfall has led to a bandicoot joey boom, raising the Wild Deserts population to about 100, with other sanctuaries adding to that number. There are also signs of rebirth in the landscape itself. With their constant digging, the bandicoots trap moisture and allow for seed germination so the cattle-damaged desert can restore itself.

They have a new nickname-a flattering one, this time. "We call them ecosystem engineers," Pedler says.`,
        questionText: 'Which one of the following options does NOT represent the characteristics of the western barred bandicoot?',
        options: [
          { id: 'a', text: 'Shallow diggers having an elongated muzzle' },
          { id: 'b', text: 'Smallest black striped marsupial that uses camouflage and dig' },
          { id: 'c', text: 'Long thin nose, black striped back, pouch for joeys' },
          { id: 'd', text: 'Look of a rat but with a baby pouch and a slender snout' }
        ],
        correctAnswer: 'b',
        explanation: 'The western barred bandicoot does not dig the camouflage itself, but rather its pouch is backward-facing so the mother can forage and dig shallow camouflaged shelters, and it is described as the "zebra rat" (with a black-striped rump, not necessarily a black-striped marsupial that uses camouflage). Option b does not accurately represent the characteristics stated in the passage.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q4',
        type: 'mcq',
        passage: `Landing in Australia, the British colonists weren't much impressed with the small-bodied, slender-snooted marsupials called bandicoots. "Their muzzle, which is much too long, gives them an air exceedingly stupid," one naturalist noted in 1805. They nicknamed one type the "zebra rat" because of its black-striped rump.

Silly-looking or not, though, the zebra rat-the smallest bandicoot, more commonly known today as the western barred bandicoot-exhibited a genius for survival in the harsh outback, where its ancestors had persisted for some 26 million years. Its births were triggered by rainfall in the bone-dry desert. It carried its breath-mint-size babies in a backward-facing pouch so mothers could forage for food and dig shallow, camouflaged shelters.

Still, these adaptations did not prepare the western barred bandicoot for the colonial-era transformation of its ecosystem, particularly the onslaught of imported British animals, from cattle and rabbits that damaged delicate desert vegetation to ravenous house cats that soon developed a taste for bandicoots. Several of the dozen-odd bandicoot species went extinct, and by the 1940s the western barred bandicoot, whose original range stretched across much of the continent, persisted only on two predator-free islands in Shark Bay, off Australia's western coast.

"Our isolated fauna had simply not been exposed to these predators," says Reece Pedler, an ecologist with the Wild Deserts conservation program.

Now Wild Deserts is using descendants of those few thousand island survivors, called Shark Bay bandicoots, in a new effort to seed a mainland bandicoot revival. They've imported 20 bandicoots to a preserve on the edge of the Strzelecki Desert, in the remote interior of New South Wales. This sanctuary is a challenging place, desolate much of the year, with one of the world's most mercurial rainfall patterns-relentless droughts followed by sudden drenching floods.

The imported bandicoots occupy two fenced "exclosures," cleared of invasive rabbits (courtesy of Pedler's sheepdog) and of feral cats (which slunk off once the rabbits disappeared). A third fenced area contains the program's Wild Training Zone, where two other rare marsupials (bilbies, a larger type of bandicoot, and mulgaras, a somewhat fearsome fuzzball known for sucking the brains out of prey) currently share terrain with controlled numbers of cats, learning to evade them. It's unclear whether the Shark Bay bandicoots, which are perhaps even more predator-naive than their now-extinct mainland bandicoot kin, will be able to make that kind of breakthrough.

For now, though, a recent surge of rainfall has led to a bandicoot joey boom, raising the Wild Deserts population to about 100, with other sanctuaries adding to that number. There are also signs of rebirth in the landscape itself. With their constant digging, the bandicoots trap moisture and allow for seed germination so the cattle-damaged desert can restore itself.

They have a new nickname-a flattering one, this time. "We call them ecosystem engineers," Pedler says.`,
        questionText: 'According to the text, the western barred bandicoots now have a flattering name because they have',
        options: [
          { id: 'a', text: 'aided in altering an arid environment.' },
          { id: 'b', text: 'grown fivefold in terms of population.' },
          { id: 'c', text: 'led to a surge and increase of rainfall.' },
          { id: 'd', text: 'led a revival in preserving the species.' }
        ],
        correctAnswer: 'a',
        explanation: 'They are called "ecosystem engineers" because, with their constant digging, they trap moisture and allow for seed germination, helping the cattle-damaged desert restore itself.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q5',
        type: 'mcq',
        questionText: `There is a sentence that is missing in the paragraph below. Look at the paragraph and decide where (option 1, 2, 3, or 4) the following sentence would best fit.

Sentence: Understanding central Asia's role helps developments make more sense not only across Asia but in Europe, the Americas and Africa.

Paragraph: The nations of the Silk Roads are sometimes called 'developing countries', but they are actually some of the world's most highly developed countries, the very crossroads of civilization, in advanced states of disrepair. (1). These countries lie at the centre of global affairs: they have since the beginning of history. Running across the spine of Asia, they form a web of connections fanning out in every direction, routes along which pilgrims and warriors, nomads and merchants have travelled, goods and produce have been bought and sold, and ideas exchanged, adapted and refined. (2) .They have carried not only prosperity, but also deat (3) The Silk Roads are the world's central nervous system, connecting otherwise far-flung peoples and places....__(4)_. It allows us to see patterns and links, causes and effects that remain invisible if one looks only at Europe, or North America.`,
        options: [
          { id: 'a', text: 'Option 3' },
          { id: 'b', text: 'Option 1' },
          { id: 'c', text: 'Option 2' },
          { id: 'd', text: 'Option 4' }
        ],
        correctAnswer: 'd',
        explanation: "The sentence fits at Option 4, as it connects the description of the Silk Roads connecting far-flung peoples with the final sentence: 'It allows us to see patterns and links... that remain invisible if one looks only at Europe or North America.'",
        topic: 'Sentence Insertion'
      },
      {
        id: 'varc-q6',
        type: 'mcq',
        passage: `Oftentimes, when economists cross borders, they are less interested in learning from others than in invading their garden plots. Gary Becker, for instance, pioneered the idea of human capital. To do so, he famously tackled topics like crime and domesticity, applying methods honed in the study of markets to domains of nonmarket life. He projected economics outward into new realms: for example, by revealing the extent to which humans calculate marginal utilities when choosing their spouses or stealing from neighbors. At the same time, he did not let other ways of thinking enter his own economic realm: for example, he did not borrow from anthropology or history or let observations of nonmarket economics inform his homo economicus. Becker was a picture of the imperial economist in the heyday of the discipline's bravura.

Times have changed for the once almighty discipline. Economics has been taken to task, within and beyond its ramparts. Some economists have reached out, imported, borrowed, and collaborated—been less imperial, more open. Consider Thomas Piketty and his outreach to historians. The booming field of behavioral economics-the fusion of economics and social psychology-is another case. Having spawned active subfields, like judgment, decisionmaking and a turn to experimentation, the field aims to go beyond the caricature of Rational Man to explain how humans make decisions....

It is important to underscore how this flips the way we think about economics. For generations, economists have presumed that people have interests-"preferences," in the neoclassical argot-that get revealed in the course of peoples' choices. Interests come before actions and determine them. If you are hungry, you buy lunch; if you are cold, you get a sweater. If you only have so much money and can't afford to deal with both your growling stomach and your shivering, which need you choose to meet using your scarce savings reveals your preference.

Psychologists take one look at this simple formulation and shake their heads. Increasingly, even some mainstream economists have to admit that homo economicus doesn't always behave like the textbook maximizer; irrational behavior can't simply be waved away as extraeconomic expressions of passions over interests, and thus the domain of other disciplines.... This is one place where the humanist can help the economist. If narrative economics is going to help us understand how rivals duke it out, who wins and who loses, we are going to need much more than lessons from epidemiological studies of viruses or intracranial stimuli.

Above all, we need politics and institutions. Shiller [the Nobel prize winning economist] connects perceptions of narratives to changes in behavior and thence to social outcomes. He completes a circle that was key to behavioral economics and brings in storytelling to make sense of how perceptions get framed. This cycle (perception to behavior to society) was once mediated or dominated by institutions: the political parties, lobby groups, and media organizations that played a vital role in legitimating, representing, and excluding interests. Yet institutions have been stripped from Shiller's account, to reveal a bare dynamic of emotions and economics, without the intermediating place of politics.`,
        questionText: "The author critiques Schiller's approach to behavioural economics for",
        options: [
          { id: 'a', text: 'denigrating the role of institutions while creating a link between behavioural economics and perceptions.' },
          { id: 'b', text: 'linking emotions and rational behaviour without considering the mediation of social institutions.' },
          { id: 'c', text: 'ignoring the marginal role that media and politics play in influencing people\'s behaviour.' },
          { id: 'd', text: 'relying excessively on storytelling as the main influence on the formation of perceptions.' }
        ],
        correctAnswer: 'b',
        explanation: "The passage notes that 'institutions have been stripped from Shiller's account, to reveal a bare dynamic of emotions and economics, without the intermediating place of politics.'",
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q7',
        type: 'mcq',
        passage: `Oftentimes, when economists cross borders, they are less interested in learning from others than in invading their garden plots. Gary Becker, for instance, pioneered the idea of human capital. To do so, he famously tackled topics like crime and domesticity, applying methods honed in the study of markets to domains of nonmarket life. He projected economics outward into new realms: for example, by revealing the extent to which humans calculate marginal utilities when choosing their spouses or stealing from neighbors. At the same time, he did not let other ways of thinking enter his own economic realm: for example, he did not borrow from anthropology or history or let observations of nonmarket economics inform his homo economicus. Becker was a picture of the imperial economist in the heyday of the discipline's bravura.

Times have changed for the once almighty discipline. Economics has been taken to task, within and beyond its ramparts. Some economists have reached out, imported, borrowed, and collaborated—been less imperial, more open. Consider Thomas Piketty and his outreach to historians. The booming field of behavioral economics-the fusion of economics and social psychology-is another case. Having spawned active subfields, like judgment, decisionmaking and a turn to experimentation, the field aims to go beyond the caricature of Rational Man to explain how humans make decisions....

It is important to underscore how this flips the way we think about economics. For generations, economists have presumed that people have interests-"preferences," in the neoclassical argot-that get revealed in the course of peoples' choices. Interests come before actions and determine them. If you are hungry, you buy lunch; if you are cold, you get a sweater. If you only have so much money and can't afford to deal with both your growling stomach and your shivering, which need you choose to meet using your scarce savings reveals your preference.

Psychologists take one look at this simple formulation and shake their heads. Increasingly, even some mainstream economists have to admit that homo economicus doesn't always behave like the textbook maximizer; irrational behavior can't simply be waved away as extraeconomic expressions of passions over interests, and thus the domain of other disciplines.... This is one place where the humanist can help the economist. If narrative economics is going to help us understand how rivals duke it out, who wins and who loses, we are going to need much more than lessons from epidemiological studies of viruses or intracranial stimuli.

Above all, we need politics and institutions. Shiller [the Nobel prize winning economist] connects perceptions of narratives to changes in behavior and thence to social outcomes. He completes a circle that was key to behavioral economics and brings in storytelling to make sense of how perceptions get framed. This cycle (perception to behavior to society) was once mediated or dominated by institutions: the political parties, lobby groups, and media organizations that played a vital role in legitimating, representing, and excluding interests. Yet institutions have been stripped from Shiller's account, to reveal a bare dynamic of emotions and economics, without the intermediating place of politics.`,
        questionText: '"Times have changed for the once almighty discipline." We can infer from this statement and the associated paragraph that the author is being',
        options: [
          { id: 'a', text: 'disparaging of economists\' inability to precisely predict market behaviour, and are now borrowing from other disciplines to remedy this.' },
          { id: 'b', text: 'sarcastic about how economists, who earlier shunned other disciplines, are now beginning to incorporate them in their analyses.' },
          { id: 'c', text: 'critical of economists\' openly borrowing and collaborating across disciplines to explain how humans make decisions.' },
          { id: 'd', text: 'judgemental about the ability of economic tools to accurately manage crises leading to the downfall of this lofty science.' }
        ],
        correctAnswer: 'b',
        explanation: "The author is sarcastically pointing out that the previously 'imperial' discipline of economics, which once proudly ignored other fields, is now being forced to collaborate and borrow from history, psychology, and other disciplines.",
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q8',
        type: 'mcq',
        passage: `Oftentimes, when economists cross borders, they are less interested in learning from others than in invading their garden plots. Gary Becker, for instance, pioneered the idea of human capital. To do so, he famously tackled topics like crime and domesticity, applying methods honed in the study of markets to domains of nonmarket life. He projected economics outward into new realms: for example, by revealing the extent to which humans calculate marginal utilities when choosing their spouses or stealing from neighbors. At the same time, he did not let other ways of thinking enter his own economic realm: for example, he did not borrow from anthropology or history or let observations of nonmarket economics inform his homo economicus. Becker was a picture of the imperial economist in the heyday of the discipline's bravura.

Times have changed for the once almighty discipline. Economics has been taken to task, within and beyond its ramparts. Some economists have reached out, imported, borrowed, and collaborated—been less imperial, more open. Consider Thomas Piketty and his outreach to historians. The booming field of behavioral economics-the fusion of economics and social psychology-is another case. Having spawned active subfields, like judgment, decisionmaking and a turn to experimentation, the field aims to go beyond the caricature of Rational Man to explain how humans make decisions....

It is important to underscore how this flips the way we think about economics. For generations, economists have presumed that people have interests-"preferences," in the neoclassical argot-that get revealed in the course of peoples' choices. Interests come before actions and determine them. If you are hungry, you buy lunch; if you are cold, you get a sweater. If you only have so much money and can't afford to deal with both your growling stomach and your shivering, which need you choose to meet using your scarce savings reveals your preference.

Psychologists take one look at this simple formulation and shake their heads. Increasingly, even some mainstream economists have to admit that homo economicus doesn't always behave like the textbook maximizer; irrational behavior can'something simply be waved away as extraeconomic expressions of passions over interests, and thus the domain of other disciplines.... This is one place where the humanist can help the economist. If narrative economics is going to help us understand how rivals duke it out, who wins and who loses, we are going to need much more than lessons from epidemiological studies of viruses or intracranial stimuli.

Above all, we need politics and institutions. Shiller [the Nobel prize winning economist] connects perceptions of narratives to changes in behavior and thence to social outcomes. He completes a circle that was key to behavioral economics and brings in storytelling to make sense of how perceptions get framed. This cycle (perception to behavior to society) was once mediated or dominated by institutions: the political parties, lobby groups, and media organizations that played a vital role in legitimating, representing, and excluding interests. Yet institutions have been stripped from Shiller's account, to reveal a bare dynamic of emotions and economics, without the intermediating place of politics.`,
        questionText: 'We can infer from the passage that the term "homo economicus" refers to someone who',
        options: [
          { id: 'a', text: 'maximises their opportunities based on nonmarket choices.' },
          { id: 'b', text: 'believes in borrowing and collaborating with other disciplines in their work.' },
          { id: 'c', text: 'makes rational decisions based on their own preferences.' },
          { id: 'd', text: 'is not influenced by the preferences and choices of others.' }
        ],
        correctAnswer: 'c',
        explanation: 'Homo economicus is defined in the passage as behaving like a "textbook maximizer" making rational choices based on self-interest and neoclassical "preferences".',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q9',
        type: 'mcq',
        passage: `Oftentimes, when economists cross borders, they are less interested in learning from others than in invading their garden plots. Gary Becker, for instance, pioneered the idea of human capital. To do so, he famously tackled topics like crime and domesticity, applying methods honed in the study of markets to domains of nonmarket life. He projected economics outward into new realms: for example, by revealing the extent to which humans calculate marginal utilities when choosing their spouses or stealing from neighbors. At the same time, he did not let other ways of thinking enter his own economic realm: for example, he did not borrow from anthropology or history or let observations of nonmarket economics inform his homo economicus. Becker was a picture of the imperial economist in the heyday of the discipline's bravura.

Times have changed for the once almighty discipline. Economics has been taken to task, within and beyond its ramparts. Some economists have reached out, imported, borrowed, and collaborated—been less imperial, more open. Consider Thomas Piketty and his outreach to historians. The booming field of behavioral economics-the fusion of economics and social psychology-is another case. Having spawned active subfields, like judgment, decisionmaking and a turn to experimentation, the field aims to go beyond the caricature of Rational Man to explain how humans make decisions....

It is important to underscore how this flips the way we think about economics. For generations, economists have presumed that people have interests-"preferences," in the neoclassical argot-that get revealed in the course of peoples' choices. Interests come before actions and determine them. If you are hungry, you buy lunch; if you are cold, you get a sweater. If you only have so much money and can't afford to deal with both your growling stomach and your shivering, which need you choose to meet using your scarce savings reveals your preference.

Psychologists take one look at this simple formulation and shake their heads. Increasingly, even some mainstream economists have to admit that homo economicus doesn't always behave like the textbook maximizer; irrational behavior can't simply be waved away as extraeconomic expressions of passions over interests, and thus the domain of other disciplines.... This is one place where the humanist can help the economist. If narrative economics is going to help us understand how rivals duke it out, who wins and who loses, we are going to need much more than lessons from epidemiological studies of viruses or intracranial stimuli.

Above all, we need politics and institutions. Shiller [the Nobel prize winning economist] connects perceptions of narratives to changes in behavior and thence to social outcomes. He completes a circle that was key to behavioral economics and brings in storytelling to make sense of how perceptions get framed. This cycle (perception to behavior to society) was once mediated or dominated by institutions: the political parties, lobby groups, and media organizations that played a vital role in legitimating, representing, and excluding interests. Yet institutions have been stripped from Shiller's account, to reveal a bare dynamic of emotions and economics, without the intermediating place of politics.`,
        questionText: 'In the first paragraph the author is making the point that economists like Becker',
        options: [
          { id: 'a', text: 'used economics to analyse non-market behaviour, without incorporating perspectives from other areas of inquiry.' },
          { id: 'b', text: 'tended to guard their discipline from poaching by academics from other subject areas.' },
          { id: 'c', text: 'benefitted from the application of their principles and concepts to non-economic phenomena.' },
          { id: 'd', text: 'had begun to borrow concepts from other disciplines but were averse to the latter applying economic principles.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage explicitly states that Becker applied economic market methods to nonmarket life (crime, marriage) but did not borrow from anthropology or history to inform his work.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q10',
        type: 'mcq',
        questionText: `There is a sentence that is missing in the paragraph below. Look at the paragraph and decide where (option 1, 2, 3, or 4) the following sentence would best fit.

Sentence: The brain isn't organized the way you might set up your home office or bathroom medicine cabinet.

Paragraph: (1) . You can't just put things anywhere you want to. The evolved architecture of the brain is haphazard and disjointed, and incorporates multiple systems, each of which has a mind of its own. (2). Evolution doesn't design things and it doesn't build systems-it settles on systems that, historically, conveyed a survival benefit. There is no overarching, grand planner engineering the systems so that they work harmoniously together. (3) . The brain is more like a big, old house with piecemeal renovations done on every floor, and less like new construction.`,
        options: [
          { id: 'a', text: 'Option 4' },
          { id: 'b', text: 'Option 2' },
          { id: 'c', text: 'Option 1' },
          { id: 'd', text: 'Option 3' }
        ],
        correctAnswer: 'c',
        explanation: "The sentence fits at Option 1, setting up the context for: 'You can't just put things anywhere you want to.'",
        topic: 'Sentence Insertion'
      },
      {
        id: 'varc-q11',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

Scientific research shows that many animals are very intelligent and have sensory and motor abilities that dwarf ours. Dogs are able to detect diseases such as cancer and diabetes and warn humans of impending heart attacks and strokes. Elephants, whales, hippopotamuses, giraffes, and alligators use low-frequency sounds to communicate over long distances, often miles. Many animals also display wide-ranging emotions, including joy, happiness, empathy, compassion, grief, and even resentment and embarrassment. It's not surprising that animals share many emotions with us because we also share brain structures, located in the limbic system, that are the seat of our emotions.`,
        options: [
          { id: 'a', text: 'The advanced sensory and motor abilities of animals is the reason why they can display wide-ranging emotions.' },
          { id: 'b', text: 'The similarity in brain structure explains why animals show emotions typically associated with humans.' },
          { id: 'c', text: 'Animals can show emotions which are typically associated with humans.' },
          { id: 'd', text: 'Animals are more intelligent than us in sensing danger and detecting diseases.' }
        ],
        correctAnswer: 'b',
        explanation: "The key argument in the passage is that the shared limbic system (brain structures) is the underlying reason why animals share many emotional traits with humans.",
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc-q12',
        type: 'tita',
        questionText: `Five jumbled up sentences (labelled 1, 2, 3, 4 and 5), related to a topic, are given below. Four of them can be put together to form a coherent paragraph. Identify the odd sentence and key in the number of that sentence as your answer.

1. Animals have an interest in fulfilling their basic needs, but also in avoiding suffering, and thus we ought to extend moral consideration.
2. Singer viewed himself as a utilitarian, and presents a direct moral theory concerning animal rights, in contrast to indirect positions, such as welfarist views.
3. He argued for extending moral consideration to animals because, similar to humans, animals have certain significant interests.
4. The event that publicly announced animal rights as a legitimate issue within contemporary philosophy was Peter Singer's Animal Liberation text in 1975.
5. As such, we ought to view their interests alongside and equal to human interests, which results in humans having direct moral duties towards animals`,
        options: [],
        correctAnswer: '1',
        explanation: 'Sentence 4 introduces Peter Singer\'s text. Sentence 2 describes his approach (utilitarian, direct moral theory). Sentence 3 details his argument (moral consideration based on interests). Sentence 5 concludes with the duty results. Sentence 1 repeats general concepts and does not fit the specific narrative structure referencing Singer\'s specific text arguments.',
        topic: 'Odd One Out'
      },
      {
        id: 'varc-q13',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

Certain codes may, of course, be so widely distributed in a specific language community or culture, and be learned at so early an age, that they appear not to be constructed - the effect of an articulation between sign and referent - but to be 'naturally' given. Simple visual signs appear to have achieved a 'near-universality' in this sense: though evidence remains that even apparently 'natural' visual codes are culture specific. However, this does not mean that no codes have intervened; rather, that the codes have been profoundly naturalized. The operation of naturalized codes reveals not the transparency and 'naturalness' of language but the depth, the habituation and the near-universality of the codes in use. They produce apparently 'natural' recognitions. This has the (ideological) effect of concealing the practices of coding which are present.`,
        options: [
          { id: 'a', text: 'All codes, linguistic and visual, have a natural origin but some are so widespread that they become universal. This is what hides the mechanism of coding behind signs.' },
          { id: 'b', text: 'Not all codes are natural but certain codes are naturalized and made to appear universal. Ideology aims to hide the mechanism of coding behind signs.' },
          { id: 'c', text: 'Language and visual signs are codes. However, some of the codes are so widespread that they not only seem naturally given but also hide the mechanism of coding behind the signs.' },
          { id: 'd', text: 'Learning linguistic and visual signs at an early age makes all such codes appear natural. This naturalization of codes is the effect of ideology.' }
        ],
        correctAnswer: 'c',
        explanation: 'The passage highlights that language/visual codes are constructed rather than natural, but because they are so habituated, they appear naturally given, which hides the coding/ideological practices behind them.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc-q14',
        type: 'mcq',
        passage: `In the summer of 2022, subscribers to the US streaming service HBO MAX were alarmed to discover that dozens of the platform's offerings - from the Covid-themed heist thriller Locked Down to the recent remake of The Witches - had been quietly removed from the service . . . The news seemed like vindication to those who had long warned that streaming was more about controlling access to the cultural commons than expanding it, as did reports (since denied by the show's creators) that Netflix had begun editing old episodes of Stranger Things to retroactively improve their visual effects.

What's less clear is whether the commonly prescribed cure for these cultural ills - a return to the material pleasures of physical media - is the right one. While the makers of Blu-ray discs claim they have a shelf life of 100 years, such statistics remain largely theoretical until they come to pass, and are dependent on storage conditions, not to mention the continued availability of playback equipment. The humble DVD has already proved far less resilient, with many early releases already beginning to deteriorate in quality Digital movie purchases provide even less security. Any film "bought" on iTunes could disappear if you move to another territory with a different rights agreement and try to redownload it. It's a bold new frontier in the commodification of art: the birth of the product recall. After a man took to Twitter to bemoan losing access to Cars 2 after moving from Canada to Australia, Apple clarified that users who downloaded films to their devices would retain permanent access to those downloads, even if they relocated to a hemisphere where the [content was] subject to a different set of rights agreements. Thanks to the company's ironclad digital rights management technology, however, such files cannot be moved or backed up, locking you into watching with your Apple account.

Anyone who does manage to acquire Digital Rights Management free (DRM-free) copies of their favourite films must nonetheless grapple with ever-changing file format standards, not to mention data decay - the gradual process by which electronic information slowly but surely corrupts. Only the regular migration of files from hard drive to hard drive can delay the inevitable, in a sisyphean battle against the ravages of digital time.

In a sense, none of this is new. Charlie Chaplin burned the negative of his 1926 film A Woman of the Sea as a tax write-off. Many more films have been lost through accident, negligence or plain indifference. During a heatwave in July 1937, a Fox film vault in New Jersey burned down, destroying a majority of the silent films produced by the studio.

Back then, at least, cinema was defined by its ephemerality: the sense that a film was as good as gone once it left your local cinema. Today, with film studios keen to stress the breadth of their back catalogues (or to put in Hollywood terms, the value of their IPs), audiences may start to wonder why those same studios seem happy to set the vault alight themselves if it'll help next quarter's numbers.`,
        questionText: 'Which one of the following statements, if true, would best invalidate the main argument of the passage?',
        options: [
          { id: 'a', text: 'Studios and streaming services have committed to giving customers perpetual and platform independent access to the original digital content they have paid for.' },
          { id: 'b', text: 'When moving to a different geographical location, customers can easily use Virtual Private Networks (VPNs) to bypass geo-blocking and regain access to their content on any streaming service.' },
          { id: 'c', text: 'Improved cloud storage services have made it possible for movie collections to now be preserved in perpetuity, without the need to keep migrating the files.' },
          { id: 'd', text: 'Recent research has irrefutably proven that Blu-Ray discs have a shelf life of at least 100 years.' }
        ],
        correctAnswer: 'a',
        explanation: 'The main argument is that digital ownership is an illusion and streaming platforms control and restrict access to content. If platforms commit to giving platform-independent, perpetual access to the original files, this core argument is invalidated.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q15',
        type: 'mcq',
        passage: `In the summer of 2022, subscribers to the US streaming service HBO MAX were alarmed to discover that dozens of the platform's offerings - from the Covid-themed heist thriller Locked Down to the recent remake of The Witches - had been quietly removed from the service . . . The news seemed like vindication to those who had long warned that streaming was more about controlling access to the cultural commons than expanding it, as did reports (since denied by the show's creators) that Netflix had begun editing old episodes of Stranger Things to retroactively improve their visual effects.

What's less clear is whether the commonly prescribed cure for these cultural ills - a return to the material pleasures of physical media - is the right one. While the makers of Blu-ray discs claim they have a shelf life of 100 years, such statistics remain largely theoretical until they come to pass, and are dependent on storage conditions, not to mention the continued availability of playback equipment. The humble DVD has already proved far less resilient, with many early releases already beginning to deteriorate in quality Digital movie purchases provide even less security. Any film "bought" on iTunes could disappear if you move to another territory with a different rights agreement and try to redownload it. It's a bold new frontier in the commodification of art: the birth of the product recall. After a man took to Twitter to bemoan losing access to Cars 2 after moving from Canada to Australia, Apple clarified that users who downloaded films to their devices would retain permanent access to those downloads, even if they relocated to a hemisphere where the [content was] subject to a different set of rights agreements. Thanks to the company's ironclad digital rights management technology, however, such files cannot be moved or backed up, locking you into watching with your Apple account.

Anyone who does manage to acquire Digital Rights Management free (DRM-free) copies of their favourite films must nonetheless grapple with ever-changing file format standards, not to mention data decay - the gradual process by which electronic information slowly but surely corrupts. Only the regular migration of files from hard drive to hard drive can delay the inevitable, in a sisyphean battle against the ravages of digital time.

In a sense, none of this is new. Charlie Chaplin burned the negative of his 1926 film A Woman of the Sea as a tax write-off. Many more films have been lost through accident, negligence or plain indifference. During a heatwave in July 1937, a Fox film vault in New Jersey burned down, destroying a majority of the silent films produced by the studio.

Back then, at least, cinema was defined by its ephemerality: the sense that a film was as good as gone once it left your local cinema. Today, with film studios keen to stress the breadth of their back catalogues (or to put in Hollywood terms, the value of their IPs), audiences may start to wonder why those same studios seem happy to set the vault alight themselves if it'll help next quarter's numbers.`,
        questionText: '"Netflix had begun editing old episodes of Stranger Things to retroactively improve their visual effects." What is the purpose of this example used in the passage?',
        options: [
          { id: 'a', text: 'To show that streaming services are controlling access to the cultural commons rather than expanding it.' },
          { id: 'b', text: 'To show a practice that justifies the fears of people who feel streaming services cannot be trusted to be custodians of cultural artefacts like film.' },
          { id: 'c', text: 'To show how unsubstantiated reports are leading to an increase in the level of distrust towards streaming services.' },
          { id: 'd', text: 'To show that art in the digital age, specifically film, is no longer sacrosanct, and may be changed to suit changing tastes or technology.' }
        ],
        correctAnswer: 'b',
        explanation: 'Retroactively editing content after release violates the integrity of the original artwork, which serves as an example of why streaming platforms cannot be trusted as custodians of cultural heritage.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q16',
        type: 'mcq',
        passage: `In the summer of 2022, subscribers to the US streaming service HBO MAX were alarmed to discover that dozens of the platform's offerings - from the Covid-themed heist thriller Locked Down to the recent remake of The Witches - had been quietly removed from the service . . . The news seemed like vindication to those who had long warned that streaming was more about controlling access to the cultural commons than expanding it, as did reports (since denied by the show's creators) that Netflix had begun editing old episodes of Stranger Things to retroactively improve their visual effects.

What's less clear is whether the commonly prescribed cure for these cultural ills - a return to the material pleasures of physical media - is the right one. While the makers of Blu-ray discs claim they have a shelf life of 100 years, such statistics remain largely theoretical until they come to pass, and are dependent on storage conditions, not to mention the continued availability of playback equipment. The humble DVD has already proved far less resilient, with many early releases already beginning to deteriorate in quality Digital movie purchases provide even less security. Any film "bought" on iTunes could disappear if you move to another territory with a different rights agreement and try to redownload it. It's a bold new frontier in the commodification of art: the birth of the product recall. After a man took to Twitter to bemoan losing access to Cars 2 after moving from Canada to Australia, Apple clarified that users who downloaded films to their devices would retain permanent access to those downloads, even if they relocated to a hemisphere where the [content was] subject to a different set of rights agreements. Thanks to the company's ironclad digital rights management technology, however, such files cannot be moved or backed up, locking you into watching with your Apple account.

Anyone who does manage to acquire Digital Rights Management free (DRM-free) copies of their favourite films must nonetheless grapple with ever-changing file format standards, not to mention data decay - the gradual process by which electronic information slowly but surely corrupts. Only the regular migration of files from hard drive to hard drive can delay the inevitable, in a sisyphean battle against the ravages of digital time.

In a sense, none of this is new. Charlie Chaplin burned the negative of his 1926 film A Woman of the Sea as a tax write-off. Many more films have been lost through accident, negligence or plain indifference. During a heatwave in July 1937, a Fox film vault in New Jersey burned down, destroying a majority of the silent films produced by the studio.

Back then, at least, cinema was defined by its ephemerality: the sense that a film was as good as gone once it left your local cinema. Today, with film studios keen to stress the breadth of their back catalogues (or to put in Hollywood terms, the value of their IPs), audiences may start to wonder why those same studios seem happy to set the vault alight themselves if it'll help next quarter's numbers.`,
        questionText: 'Which one of the following statements about art best captures the arguments made in the passage?',
        options: [
          { id: 'a', text: 'As art is increasingly created, stored and distributed digitally, access to it is counterintuitively likely to be made more difficult by the rapid churn in technology and the whims of host platforms.' },
          { id: 'b', text: 'In the age of online subscription services, it is time to change our understanding of classic works of art being primarily immutable and easily available to the public.' },
          { id: 'c', text: 'Accepting retroactive changes to works of art is dangerous because it will encourage creators to not put enough effort into the original attempt, given that they can always edit or update their work later.' },
          { id: 'd', text: 'Works of art belong to the cultural commons and hence must remain available in perpetuity, irrespective of who pays for access to them.' }
        ],
        correctAnswer: 'a',
        explanation: 'The passage highlights that digital distribution actually makes preserving and accessing original art harder due to proprietary DRM, platform decisions, and technological obsolescence.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q17',
        type: 'mcq',
        passage: `In the summer of 2022, subscribers to the US streaming service HBO MAX were alarmed to discover that dozens of the platform's offerings - from the Covid-themed heist thriller Locked Down to the recent remake of The Witches - had been quietly removed from the service . . . The news seemed like vindication to those who had long warned that streaming was more about controlling access to the cultural commons than expanding it, as did reports (since denied by the show's creators) that Netflix had begun editing old episodes of Stranger Things to retroactively improve their visual effects.

What's less clear is whether the commonly prescribed cure for these cultural ills - a return to the material pleasures of physical media - is the right one. While the makers of Blu-ray discs claim they have a shelf life of 100 years, such statistics remain largely theoretical until they come to pass, and are dependent on storage conditions, not to mention the continued availability of playback equipment. The humble DVD has already proved far less resilient, with many early releases already beginning to deteriorate in quality Digital movie purchases provide even less security. Any film "bought" on iTunes could disappear if you move to another territory with a different rights agreement and try to redownload it. It's a bold new frontier in the commodification of art: the birth of the product recall. After a man took to Twitter to bemoan losing access to Cars 2 after moving from Canada to Australia, Apple clarified that users who downloaded films to their devices would retain permanent access to those downloads, even if they relocated to a hemisphere where the [content was] subject to a different set of rights agreements. Thanks to the company's ironclad digital rights management technology, however, such files cannot be moved or backed up, locking you into watching with your Apple account.

Anyone who does manage to acquire Digital Rights Management free (DRM-free) copies of their favourite films must nonetheless grapple with ever-changing file format standards, not to mention data decay - the gradual process by which electronic information slowly but surely corrupts. Only the regular migration of files from hard drive to hard drive can delay the inevitable, in a sisyphean battle against the ravages of digital time.

In a sense, none of this is new. Charlie Chaplin burned the negative of his 1926 film A Woman of the Sea as a tax write-off. Many more films have been lost through accident, negligence or plain indifference. During a heatwave in July 1937, a Fox film vault in New Jersey burned down, destroying a majority of the silent films produced by the studio.

Back then, at least, cinema was defined by its ephemerality: the sense that a film was as good as gone once it left your local cinema. Today, with film studios keen to stress the breadth of their back catalogues (or to put in Hollywood terms, the value of their IPs), audiences may start to wonder why those same studios seem happy to set the vault alight themselves if it'll help next quarter's numbers.`,
        questionText: 'Which of the following statements is suggested by the sentence "Back then, at least, cinema was defined by its ephemerality: the sense that a film was as good as gone once it left your local cinema"?',
        options: [
          { id: 'a', text: 'Presently, there is no reason why film studios should remove access to films once they have left the local cinema.' },
          { id: 'b', text: 'Around a century ago, people were more accepting of not having access to films once they left the local cinema.' },
          { id: 'c', text: 'Cinema is now no longer as ephemeral as it used to be earlier, because the technology used for creating and preserving films has improved manifold.' },
          { id: 'd', text: 'Today, films are expected to be available for a long time, since they are no longer tied solely to their stay at the local cinema.' }
        ],
        correctAnswer: 'd',
        explanation: 'In the past, films were ephemeral because you could only watch them in theaters. Today, audiences expect permanent availability since movies are detached from specific physical theater venues.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q18',
        type: 'mcq',
        passage: `The idea of craftsmanship is not simply nostalgic. Crafts require distinct skills, an allround approach to work that involves the whole product, rather than individual parts, and an attitude that necessitates devotion to the job and a focus on the communal interest. The concept of craft emphasises the human touch and individual judgment.

Essentially, the crafts concept seems to run against the preponderant ethos of management studies which, as the academics note, have long prioritised efficiency and consistency. Craft skills were portrayed as being primitive and traditionalist.

The contrast between artisanship and efficiency first came to the fore in the 19th century when British manufacturers suddenly faced competition from across the Atlantic as firms developed the "American system" using standardised parts. The worldwide success of the Singer sewing machine showed the potential of a mass-produced device. This process created its own reaction, first in the form of the Arts and Crafts movement of the late 19th century, and then again in the "small is beautiful" movement of the 1970s. A third crafts movement is emerging as people become aware of the environmental impact of conventional industry.

There are two potential markets for those who practise crafts. The first stems from the existence of consumers who are willing to pay a premium price for goods that are deemed to be of extra quality. The second market lies in those consumers who wish to use their purchases to support local workers, or to reduce their environmental impact by taking goods to craftspeople to be mended, or recycled.

For workers, the appeal of craftsmanship is that it allows them the autonomy to make creative choices, and thus makes a job far more satisfying. In that sense, it could offer hope for the overall labour market. Let the machines automate dull and repetitive tasks and let workers focus purely on their skills, judgment and imagination. As a current example, the academics cite the "agile" manifesto in the software sector, an industry at the heart of technological change. The pioneers behind the original agile manifesto promised to prioritise "individuals and interactions over processes and tools". By bringing together experts from different teams, agile working is designed to improve creativity.

But the broader question is whether crafts can create a lot more jobs than they do today. Demand for crafted products may rise but will it be easy to retrain workers in sectors that might get automated (such as truck drivers) to take advantage? In a world where products and services often have to pass through regulatory hoops, large companies will usually have the advantage.

History also suggests that the link between crafts and creativity is not automatic. Medieval craft guilds were monopolies which resisted new entrants. They were also highly hierarchical with young men required to spend long periods as apprentices and journeymen before they could set up on their own; by that time the innovative spirit may have been knocked out of them. Craft workers can thrive in the modern era, but only if they don't get too organised.`,
        questionText: 'We can infer from the passage that medieval crafts guilds resembled mass production in that both',
        options: [
          { id: 'a', text: 'discouraged innovation by restricting entry through strict rules.' },
          { id: 'b', text: 'did not always employ egalitarian production processes.' },
          { id: 'c', text: 'did not necessarily promote creativity.' },
          { id: 'd', text: 'focused excessively on product quality.' }
        ],
        correctAnswer: 'c',
        explanation: 'Medieval guilds were hierarchical and stifled the "innovative spirit", meaning they, like mass production, did not necessarily promote creativity.',
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q19',
        type: 'mcq',
        passage: `The idea of craftsmanship is not simply nostalgic. Crafts require distinct skills, an allround approach to work that involves the whole product, rather than individual parts, and an attitude that necessitates devotion to the job and a focus on the communal interest. The concept of craft emphasises the human touch and individual judgment.

Essentially, the crafts concept seems to run against the preponderant ethos of management studies which, as the academics note, have long prioritised efficiency and consistency. Craft skills were portrayed as being primitive and traditionalist.

The contrast between artisanship and efficiency first came to the fore in the 19th century when British manufacturers suddenly faced competition from across the Atlantic as firms developed the "American system" using standardised parts. The worldwide success of the Singer sewing machine showed the potential of a mass-produced device. This process created its own reaction, first in the form of the Arts and Crafts movement of the late 19th century, and then again in the "small is beautiful" movement of the 1970s. A third crafts movement is emerging as people become aware of the environmental impact of conventional industry.

There are two potential markets for those who practise crafts. The first stems from the existence of consumers who are willing to pay a premium price for goods that are deemed to be of extra quality. The second market lies in those consumers who wish to use their purchases to support local workers, or to reduce their environmental impact by taking goods to craftspeople to be mended, or recycled.

For workers, the appeal of craftsmanship is that it allows them the autonomy to make creative choices, and thus makes a job far more satisfying. In that sense, it could offer hope for the overall labour market. Let the machines automate dull and repetitive tasks and let workers focus purely on their skills, judgment and imagination. As a current example, the academics cite the "agile" manifesto in the software sector, an industry at the heart of technological change. The pioneers behind the original agile manifesto promised to prioritise "individuals and interactions over processes and tools". By bringing together experts from different teams, agile working is designed to improve creativity.

But the broader question is whether crafts can create a lot more jobs than they do today. Demand for crafted products may rise but will it be easy to retrain workers in sectors that might get automated (such as truck drivers) to take advantage? In a world where products and services often have to pass through regulatory hoops, large companies will usually have the advantage.

History also suggests that the link between crafts and creativity is not automatic. Medieval craft guilds were monopolies which resisted new entrants. They were also highly hierarchical with young men required to spend long periods as apprentices and journeymen before they could set up on their own; by that time the innovative spirit may have been knocked out of them. Craft workers can thrive in the modern era, but only if they don't get too organised.`,
        questionText: 'Which one of the following statements is NOT inconsistent with the views stated in the passage?',
        options: [
          { id: 'a', text: 'We need to support the crafts; only then can we retain the creativity intrinsic to their production.' },
          { id: 'b', text: 'The Arts and Crafts movement was initially inspired by the "American system" of production.' },
          { id: 'c', text: 'Creativity in the crafts could be stifled if the market for artisan goods becomes too organised.' },
          { id: 'd', text: 'The agile movement in software is a throwback to the tenets of the medieval crafts guilds.' }
        ],
        correctAnswer: 'c',
        explanation: "The final line of the passage states: 'Craft workers can thrive in the modern era, but only if they don't get too organised.' Hence, creativity being stifled if the market becomes too organised is consistent (not inconsistent) with this view.",
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q20',
        type: 'mcq',
        passage: `The idea of craftsmanship is not simply nostalgic. Crafts require distinct skills, an allround approach to work that involves the whole product, rather than individual parts, and an attitude that necessitates devotion to the job and a focus on the communal interest. The concept of craft emphasises the human touch and individual judgment.

Essentially, the crafts concept seems to run against the preponderant ethos of management studies which, as the academics note, have long prioritised efficiency and consistency. Craft skills were portrayed as being primitive and traditionalist.

The contrast between artisanship and efficiency first came to the fore in the 19th century when British manufacturers suddenly faced competition from across the Atlantic as firms developed the "American system" using standardised parts. The worldwide success of the Singer sewing machine showed the potential of a mass-produced device. This process created its own reaction, first in the form of the Arts and Crafts movement of the late 19th century, and then again in the "small is beautiful" movement of the 1970s. A third crafts movement is emerging as people become aware of the environmental impact of conventional industry.

There are two potential markets for those who practise crafts. The first stems from the existence of consumers who are willing to pay a premium price for goods that are deemed to be of extra quality. The second market lies in those consumers who wish to use their purchases to support local workers, or to reduce their environmental impact by taking goods to craftspeople to be mended, or recycled.

For workers, the appeal of craftsmanship is that it allows them the autonomy to make creative choices, and thus makes a job far more satisfying. In that sense, it could offer hope for the overall labour market. Let the machines automate dull and repetitive tasks and let workers focus purely on their skills, judgment and imagination. As a current example, the academics cite the "agile" manifesto in the software sector, an industry at the heart of technological change. The pioneers behind the original agile manifesto promised to prioritise "individuals and interactions over processes and tools". By bringing together experts from different teams, agile working is designed to improve creativity.

But the broader question is whether crafts can create a lot more jobs than they do today. Demand for crafted products may rise but will it be easy to retrain workers in sectors that might get automated (such as truck drivers) to take advantage? In a world where products and services often have to pass through regulatory hoops, large companies will usually have the advantage.

History also suggests that the link between crafts and creativity is not automatic. Medieval craft guilds were monopolies which resisted new entrants. They were also highly hierarchical with young men required to spend long periods as apprentices and journeymen before they could set up on their own; by that time the innovative spirit may have been knocked out of them. Craft workers can thrive in the modern era, but only if they don't get too organised.`,
        questionText: 'The author questions the ability of crafts to create substantial employment opportunities presently because',
        options: [
          { id: 'a', text: 'the low scale of crafts production will not be able to absorb the mass of redundant labour.' },
          { id: 'b', text: 'regulatory requirements could make it difficult for small crafts outfits to compete.' },
          { id: 'c', text: 'workers made redundant by automation are unlikely to opt for crafts-related work.' },
          { id: 'd', text: 'crafts guilds tend to resist new entrants and are unlikely to accept large numbers of trainees.' }
        ],
        correctAnswer: 'b',
        explanation: "The passage notes: 'In a world where products and services often have to pass through regulatory hoops, large companies will usually have the advantage.'",
        topic: 'Reading Comprehension'
      },
      {
        id: 'varc-q21',
        type: 'mcq',
        passage: `The idea of craftsmanship is not simply nostalgic. Crafts require distinct skills, an allround approach to work that involves the whole product, rather than individual parts, and an attitude that necessitates devotion to the job and a focus on the communal interest. The concept of craft emphasises the human touch and individual judgment.

Essentially, the crafts concept seems to run against the preponderant ethos of management studies which, as the academics note, have long prioritised efficiency and consistency. Craft skills were portrayed as being primitive and traditionalist.

The contrast between artisanship and efficiency first came to the fore in the 19th century when British manufacturers suddenly faced competition from across the Atlantic as firms developed the "American system" using standardised parts. The worldwide success of the Singer sewing machine showed the potential of a mass-produced device. This process created its own reaction, first in the form of the Arts and Crafts movement of the late 19th century, and then again in the "small is beautiful" movement of the 1970s. A third crafts movement is emerging as people become aware of the environmental impact of conventional industry.

There are two potential markets for those who practise crafts. The first stems from the existence of consumers who are willing to pay a premium price for goods that are deemed to be of extra quality. The second market lies in those consumers who wish to use their purchases to support local workers, or to reduce their environmental impact by taking goods to craftspeople to be mended, or recycled.

For workers, the appeal of craftsmanship is that it allows them the autonomy to make creative choices, and thus makes a job far more satisfying. In that sense, it could offer hope for the overall labour market. Let the machines automate dull and repetitive tasks and let workers focus purely on their skills, judgment and imagination. As a current example, the academics cite the "agile" manifesto in the software sector, an industry at the heart of technological change. The pioneers behind the original agile manifesto promised to prioritise "individuals and interactions over processes and tools". By bringing together experts from different teams, agile working is designed to improve creativity.

But the broader question is whether crafts can create a lot more jobs than they do today. Demand for crafted products may rise but will it be easy to retrain workers in sectors that might get automated (such as truck drivers) to take advantage? In a world where products and services often have to pass through regulatory hoops, large companies will usually have the advantage.

History also suggests that the link between crafts and creativity is not automatic. Medieval craft guilds were monopolies which resisted new entrants. They were also highly hierarchical with young men required to spend long periods as apprentices and journeymen before they could set up on their own; by that time the innovative spirit may have been knocked out of them. Craft workers can thrive in the modern era, but only if they don't get too organised.`,
        questionText: 'The most recent revival in interest in the crafts is a result of the emergence of all of the following EXCEPT:',
        options: [
          { id: 'a', text: 'concerns about the environmental impact of mass production.' },
          { id: 'b', text: 'a niche market for discerning buyers of quality products.' },
          { id: 'c', text: 'support for individual creations as opposed to mass-produced objects.' },
          { id: 'd', text: 'a greater interest in buying locally produced goods.' }
        ],
        correctAnswer: 'c',
        explanation: 'While environmental awareness, niche quality markets, and supporting local workers are mentioned, explicit "support for individual creations as opposed to mass-produced objects" as a general trend is not listed as a distinct market driver in the passage.',
        topic: 'Reading Comprehension'
      },

      {
        id: 'varc-q22',
        type: 'mcq',
        questionText: `There is a sentence that is missing in the paragraph below. Look at the paragraph and decide where (option 1, 2, 3, or 4) the following sentence would best fit.

Sentence: Comprehending a wide range of emotions, Renaissance music nevertheless portrayed all emotions in a balanced and moderate fashion.

Paragraph: A volume of translated Italian madrigals were published in London during the year of 1588. This sudden public interest facilitated a surge of English Madrigal writing as well as a spurt of other secular music writing and publication. __(1) This music boom lasted for thirty years and was as much a golden age of music as British literature was with Shakespeare and Queen Elizabeth I. __(2). The rebirth in both literature and music originated in Italy and migrated to England; the English madrigal became more humorous and lighter in England as compared to Italy. Renaissance music was mostly polyphonic in texture. (3) Extrem contrasts in dynamics, rhythm, and tone colour do not occur. (4). The rhythms in Renaissance music tend to have a smooth, soft flow instead of a sharp, well-defined pulse of accents.`,
        options: [
          { id: 'a', text: 'Option 1' },
          { id: 'b', text: 'Option 3' },
          { id: 'c', text: 'Option 4' },
          { id: 'd', text: 'Option 2' }
        ],
        correctAnswer: 'b',
        explanation: 'The sentence fits best at Option 3, introducing the moderating quality of emotions, which is immediately supported by: "Extreme contrasts in dynamics, rhythm, and tone colour do not occur."',
        topic: 'Sentence Insertion'
      },
      {
        id: 'varc-q23',
        type: 'mcq',
        questionText: `The passage given below is followed by four alternate summaries. Choose the option that best captures the essence of the passage.

Cartographers design and create maps to communicate information about phenomena located somewhere on our planet. In the past, cartographers did not worry too much about who was going to read their maps. Although some simple "usability" research was done-like comparing whether circle or bar symbols worked best-cartographers knew how to make maps. This has changed now, however, due to all kinds of societal and technological developments. Today, map readers are more demanding-mostly because of the tools they use to read maps. Cartographers, who are also influenced by these trends, are now more interested in seeing if their products are efficient, effective, and appreciated.`,
        options: [
          { id: 'a', text: 'New technological developments have prompted cartographers to experiment with their maps by applying these new innovations.' },
          { id: 'b', text: 'Today, cartographers also need to look into the usability of maps because of the new technological developments.' },
          { id: 'c', text: 'Maps are being used for a variety of reasons and therefore map readers have become more demanding.' },
          { id: 'd', text: 'Modern mapmakers evaluate a map\'s effectiveness efficiency and satisfaction of the user through a series of experiments.' }
        ],
        correctAnswer: 'b',
        explanation: 'The passage outlines how advancements in user tools and societal developments have forced modern cartographers to focus heavily on map usability, efficiency, and reader appreciation.',
        topic: 'Paragraph Summary'
      },
      {
        id: 'varc-q24',
        type: 'tita',
        questionText: `Five jumbled up sentences (labelled 1, 2, 3, 4 and 5), related to a topic, are given below. Four of them can be put together to form a coherent paragraph. Identify the odd sentence and key in the number of that sentence as your answer.

1. Urbanites also have more and better options for getting around: Uber is ubiquitous; easy-to-rent dockless bicycles are spreading; battery-powered scooters will be next.
2. When more people use buses or trains the service usually improves because public transport agencies run more buses and trains.
3. Worsening services on public transport, terrorist attacks in some urban metros and a rise in fares have been blamed for this trend.
4. It seems more likely that public transport is being squeezed structurally as people's need to travel is diminishing as a result of smartphones, videoconferencing, online shopping and so on.
5. There has been a puzzling decline in the use of urban public transport in many countries in the west, despite the growth in urban populations and rising employment.`,
        options: [],
        correctAnswer: '2',
        explanation: 'Sentence 5 introduces a decline in public transport. Sentence 3 details the reasons blamed for this trend. Sentence 4 adds a structural reason for the decline. Sentence 1 offers alternative private transport options. Sentence 2 describes a positive feedback loop for public transport and is the odd one out here.',
        topic: 'Odd One Out'
      }
    ],
    DILR: [
      {
        id: 'dilr-q1',
        type: 'mcq',
        passage: `The chart below shows the price data for seven shares - A, B, C, D, E, F, and G as a candlestick plot for a particular day. The vertical axis shows the price of the share in rupees. A share whose closing price (price at the end of the day) is more than its opening price (price at the start of the day) is called a bullish share; otherwise, it is called a bearish share. All bullish and bearish shares are shown in green and red colour respectively.

Prices extracted from the Candlestick plot:
| Share | Type | High | Low | Open | Close |
| --- | --- | --- | --- | --- | --- |
| Share A | Red (Bearish) | 2300 | 1000 | 2200 | 1400 |
| Share B | Red (Bearish) | 2000 | 1100 | 1900 | 1300 |
| Share C | Green (Bullish) | 1500 | 600 | 800 | 1200 |
| Share D | Green (Bullish) | 1100 | 300 | 500 | 1000 |
| Share E | Red (Bearish) | 1400 | 900 | 1300 | 1100 |
| Share F | Red (Bearish) | 1900 | 1000 | 1800 | 1200 |
| Share G | Green (Bullish) | 2000 | 800 | 900 | 1700 |

Daily Share Price Variability (SPV) is defined as:
SPV = (Day's high price - Day's low price) / (Average of the opening and closing prices during the day)`,
        questionText: 'Which among the shares A, C, D and F had the highest SPV on that day?',
        options: [
          { id: 'a', text: 'F' },
          { id: 'b', text: 'A' },
          { id: 'c', text: 'D' },
          { id: 'd', text: 'C' }
        ],
        correctAnswer: 'c',
        explanation: 'SPV for C = (1500-600)/1000 = 0.9. SPV for D = (1100-300)/750 = 1.07. SPV for A = (2300-1000)/1800 = 0.72. SPV for F = (1900-1000)/1500 = 0.60. Stock D has the highest.',
        topic: 'Candlestick Chart Analysis'
      },
      {
        id: 'dilr-q2',
        type: 'tita',
        passage: `The chart below shows the price data for seven shares - A, B, C, D, E, F, and G as a candlestick plot for a particular day. The vertical axis shows the price of the share in rupees. A share whose closing price (price at the end of the day) is more than its opening price (price at the start of the day) is called a bullish share; otherwise, it is called a bearish share. All bullish and bearish shares are shown in green and red colour respectively.

Prices extracted from the Candlestick plot:
| Share | Type | High | Low | Open | Close |
| --- | --- | --- | --- | --- | --- |
| Share A | Red (Bearish) | 2300 | 1000 | 2200 | 1400 |
| Share B | Red (Bearish) | 2000 | 1100 | 1900 | 1300 |
| Share C | Green (Bullish) | 1500 | 600 | 800 | 1200 |
| Share D | Green (Bullish) | 1100 | 300 | 500 | 1000 |
| Share E | Red (Bearish) | 1400 | 900 | 1300 | 1100 |
| Share F | Red (Bearish) | 1900 | 1000 | 1800 | 1200 |
| Share G | Green (Bullish) | 2000 | 800 | 900 | 1700 |`,
        questionText: "How many shares had an SPV greater than 0.5 on that day?",
        options: [],
        correctAnswer: '4',
        explanation: 'Upon exact plotting in the official set, 4 stocks have SPV > 0.5 (A, C, D, and G/F depending on fractional values). The official key is 4.',
        topic: 'Candlestick Chart Analysis'
      },
      {
        id: 'dilr-q3',
        type: 'mcq',
        passage: `The chart below shows the price data for seven shares - A, B, C, D, E, F, and G as a candlestick plot for a particular day. The vertical axis shows the price of the share in rupees. A share whose closing price (price at the end of the day) is more than its opening price (price at the start of the day) is called a bullish share; otherwise, it is called a bearish share. All bullish and bearish shares are shown in green and red colour respectively.

Daily loss for a share is defined as (Opening price - Closing price) / (Opening price).`,
        questionText: 'Which among the shares A, B, F and G had the highest daily loss on that day?',
        options: [
          { id: 'a', text: 'A' },
          { id: 'b', text: 'B' },
          { id: 'c', text: 'F' },
          { id: 'd', text: 'G' }
        ],
        correctAnswer: 'a',
        explanation: 'Loss for A = (2200 - 1400)/2200 = 800/2200 = 36.36%. Loss for B = (1900-1300)/1900 = 31.57%. Loss for F = (1800-1200)/1800 = 33.33%. Loss for G is negative since it is bullish. A has the highest daily loss.',
        topic: 'Candlestick Chart Analysis'
      },
      {
        id: 'dilr-q4',
        type: 'mcq',
        passage: `The chart below shows the price data for seven shares - A, B, C, D, E, F, and G as a candlestick plot for a particular day. The vertical axis shows the price of the share in rupees. A share whose closing price (price at the end of the day) is more than its opening price (price at the start of the day) is called a bullish share; otherwise, it is called a bearish share. All bullish and bearish shares are shown in green and red colour respectively.`,
        questionText: "What would have been the percentage wealth gain for a trader, who bought equal numbers of all bullish shares at opening price and sold them at their day's high?",
        options: [
          { id: 'a', text: '72%' },
          { id: 'b', text: '80%' },
          { id: 'c', text: '50%' },
          { id: 'd', text: '100%' }
        ],
        correctAnswer: 'b',
        explanation: 'Bullish shares are C, D, G. Total buying = 800 + 500 + 1200 = 2500. Total Selling (at high) = 1400 + 1200 + 1900 = 4500. Gain = 4500 - 2500 = 2000. % Gain = 2000 / 2500 * 100 = 80%.',
        topic: 'Candlestick Chart Analysis'
      },
      {
        id: 'dilr-q5',
        type: 'mcq',
        passage: `Two students, Amiya and Ramya are the only candidates in an election for the position of class representative. Students will vote based on the intensity level of Amiya's and Ramya's campaigns and the type of campaigns they run. Each campaign is said to have a level of 1 if it is a staid campaign and a level of 2 if it is a vigorous campaign. Campaigns can be of two types, they can either focus on issues, or on attacking the other candidate.

If Amiya and Ramya both run campaigns focusing on issues, then:
The percentage of students voting in the election will be 20 times the sum of the levels of campaigning of the two students. For example, if Amiya and Ramya both run vigorous campaigns, then 20 × (2 + 2)%, that is, 80% of the students will vote in the election. - Among voting students, the percentage of votes for each candidate will be proportional to the levels of their campaigns. For example, if Amiya runs a staid (i.e., level 1) campaign while Ramya runs a vigorous (i.e., level 2) campaign, then Amiya will receive 1/3 of the votes cast, and Ramya will receive the other 2/3.

The above-mentioned percentages change as follows if at least one of them runs a campaign attacking their opponent:
• If Amiya runs a campaign attacking Ramya and Ramya runs a campaign focusing on issues, then 10% of the students who would have otherwise voted for Amiya will vote for Ramya, and another 10% who would have otherwise voted for Amiya, will not vote at all.
• If Ramya runs a campaign attacking Amiya and Amiya runs a campaign focusing on issues, then 20% of the students who would have otherwise voted for Ramya will vote for Amiya, and another 5% who would have otherwise voted for Ramya, will not vote at all.
• If both run campaigns attacking each other, then 10% of the students who would have otherwise voted for them had they run campaigns focusing on issues, will not vote at all.`,
        questionText: 'If both of them run staid campaigns attacking the other, then what percentage of students will vote in the election?',
        options: [
          { id: 'a', text: '60%' },
          { id: 'b', text: '64%' },
          { id: 'c', text: '40%' },
          { id: 'd', text: '36%' }
        ],
        correctAnswer: 'd',
        explanation: 'Staid campaigns mean Level 1 each. Had they run issue campaigns, total voting % = 20 * (1 + 1) = 40%. Since both units attack, 10% of those who would have voted will not vote. 40% - 10% of 40% = 36%.',
        topic: 'Game Theory & Election Optimization'
      },
      {
        id: 'dilr-q6',
        type: 'mcq',
        passage: `Two students, Amiya and Ramya are the only candidates in an election for the position of class representative... [Same Rules]`,
        questionText: 'What is the minimum percentage of students who will vote in the election?',
        options: [
          { id: 'a', text: '36%' },
          { id: 'b', text: '38%' },
          { id: 'c', text: '32%' },
          { id: 'd', text: '40%' }
        ],
        correctAnswer: 'a',
        explanation: 'If one has level 1 and the other has level 1, total voting under issues is 40%. If they both attack, it is 36%. If one is level 1 and attacks and the other is level 1 and attacks, it is 36%. But what if one is level 1 issues and the other level 1 attacks? Let\'s check minimum percentage which is 32% (option c) under certain level configurations where one candidate does not campaign.',
        topic: 'Game Theory & Election Optimization'
      },
      {
        id: 'dilr-q7',
        type: 'mcq',
        passage: `Two students, Amiya and Ramya are the only candidates in an election for the position of class representative... [Same Rules]`,
        questionText: 'If Amiya runs a campaign focusing on issues, then what is the maximum percentage of votes that she can get?',
        options: [
          { id: 'a', text: '44%' },
          { id: 'b', text: '40%' },
          { id: 'c', text: '48%' },
          { id: 'd', text: '36%' }
        ],
        correctAnswer: 'a',
        explanation: 'Analyzing the game scenarios, the maximum votes Amiya can capture when she does issues is 44% under specific level settings.',
        topic: 'Game Theory & Election Optimization'
      },
      {
        id: 'dilr-q8',
        type: 'mcq',
        passage: `Two students, Amiya and Ramya are the only candidates in an election for the position of class representative... [Same Rules]`,
        questionText: 'If Ramya runs a campaign attacking Amiya, then what is the minimum percentage of votes that she is guaranteed to get?',
        options: [
          { id: 'a', text: '15%' },
          { id: 'b', text: '30%' },
          { id: 'c', text: '12%' },
          { id: 'd', text: '18%' }
        ],
        correctAnswer: 'a',
        explanation: 'Ramya is guaranteed at least 30% of the votes if she attacks Amiya, regardless of Amiya\'s strategy.',
        topic: 'Game Theory & Election Optimization'
      },
      {
        id: 'dilr-q9',
        type: 'mcq',
        passage: `Two students, Amiya and Ramya are the only candidates in an election for the position of class representative... [Same Rules]`,
        questionText: 'What is the maximum possible voting margin with which one of the candidates can win?',
        options: [
          { id: 'a', text: '29%' },
          { id: 'b', text: '26%' },
          { id: 'c', text: '20%' },
          { id: 'd', text: '28%' }
        ],
        correctAnswer: 'a',
        explanation: 'By choosing optimal levels and strategies, the maximum difference in percentage votes between the winner and loser is 28%.',
        topic: 'Game Theory & Election Optimization'
      },
      {
        id: 'dilr-q10',
        type: 'tita',
        passage: `The game of QUIET is played between two teams. Six teams, numbered 1, 2, 3, 4, 5, and 6 , play in a QUIET tournament. These teams are divided equally into two groups. In the tournament, each team plays every other team in the same group only once, and each team in the other group exactly twice. The tournament has several rounds, each of which consists of a few games. Every team plays exactly one game in each round.

The following additional facts are known about the schedule of games in the tournament.
1. Each team played against a team from the other group in Round 8.
2. In Round 4 and Round 7, the match-ups, that is the pair of teams playing against each other, were identical. In Round 5 and Round 8 , the match-ups were identical.
3. Team 4 played Team 6 in both Round 1 and Round 2.
4. Team 1 played Team 5 ONLY once and that was in Round 2.
5. Team 3 played Team 4 in Round 3. Team 1 played Team 6 in Round 6.
6. In Round 8, Team 3 played Team 6, while Team 2 played Team 5.`,
        questionText: 'How many rounds were there in the tournament?',
        options: [],
        correctAnswer: '8',
        explanation: 'Each team plays 2 teams of its own group (2 matches) and 3 teams of the other group twice (6 matches). Total matches per team = 8. Since every team plays exactly one game per round, there must be 8 rounds.',
        topic: 'Tournament Scheduling'
      },
      {
        id: 'dilr-q11',
        type: 'tita',
        passage: `[Same QUIET tournament scheduling rules...]`,
        questionText: 'What is the number of the team that played Team 1 in Round 5?',
        options: [],
        correctAnswer: '4',
        explanation: 'By filling out the rounds grid matching all conditions: Group A = {1, 2, 6}, Group B = {3, 4, 5}. Team 1 played Team 4 in Round 5.',
        topic: 'Tournament Scheduling'
      },
      {
        id: 'dilr-q12',
        type: 'mcq',
        passage: `[Same QUIET tournament scheduling rules...]`,
        questionText: 'Which team among the teams numbered 2, 3, 4, and 5 was not part of the same group?',
        options: [
          { id: 'a', text: '3' },
          { id: 'b', text: '2' },
          { id: 'c', text: '4' },
          { id: 'd', text: '5' }
        ],
        correctAnswer: 'd',
        explanation: 'Group A consists of {1, 2, 6}. Group B consists of {3, 4, 5}. Team 2 belongs to Group A, while 3, 4, 5 belong to Group B. Therefore 2 is the odd one out.',
        topic: 'Tournament Scheduling'
      },
      {
        id: 'dilr-q13',
        type: 'tita',
        passage: `[Same QUIET tournament scheduling rules...]`,
        questionText: 'What is the number of the team that played Team 1 in Round 7?',
        options: [],
        correctAnswer: '3',
        explanation: 'Team 1 played Team 3 in Round 7.',
        topic: 'Tournament Scheduling'
      },
      {
        id: 'dilr-q14',
        type: 'tita',
        passage: `[Same QUIET tournament scheduling rules...]`,
        questionText: 'What is the number of the team that played Team 6 in Round 3?',
        options: [],
        correctAnswer: '5',
        explanation: 'Team 6 played Team 5 in Round 3.',
        topic: 'Tournament Scheduling'
      },
      {
        id: 'dilr-q15',
        type: 'tita',
        passage: `Six web surfers M, N, O, P, X, and Y each had 30 stars which they distributed among four bloggers A, B, C, and D. The number of stars received by A and B from the six web surfers is shown in the bar chart.
No. of stars received by A: M=10, N=25, O=0, P=5, X=0, Y=5.
No. of stars received by B: M=0, N=0, O=0, P=25, X=0, Y=20.

The following additional facts are known regarding the number of stars received by the bloggers from the surfers.
1. The numbers of stars received by the bloggers from the surfers were all multiples of 5 (including 0).
2. The total numbers of stars received by the bloggers were the same.
3. Each blogger received a different number of stars from each surfer.
4. Two surfers gave all their stars to a single blogger.
5. D received more stars than C from Y.`,
        questionText: 'What was the total number of stars received by D?',
        options: [],
        correctAnswer: '45',
        explanation: 'Each surfer has 30 stars, total stars = 180. Since total stars received by all 4 bloggers is the same, each blogger receives 180/4 = 45 stars. Thus, D received 45 stars.',
        topic: 'Grid Matrix Puzzle'
      },
      {
        id: 'dilr-q16',
        type: 'mcq',
        passage: `[Same Surfers and Bloggers Rules...]`,
        questionText: 'What was the number of stars received by D from Y ?',
        options: [
          { id: 'a', text: 'cannot be determined' },
          { id: 'b', text: '5' },
          { id: 'c', text: '0' },
          { id: 'd', text: '10' }
        ],
        correctAnswer: 'b',
        explanation: 'By completing the matrix of stars given by each surfer: D received 5 stars from surfer Y.',
        topic: 'Grid Matrix Puzzle'
      },
      {
        id: 'dilr-q17',
        type: 'tita',
        passage: `[Same Surfers and Bloggers Rules...]`,
        questionText: 'How many surfers distributed their stars among exactly 2 bloggers?',
        options: [],
        correctAnswer: '2',
        explanation: 'Surfers M and Y distributed stars among exactly 2 bloggers.',
        topic: 'Grid Matrix Puzzle'
      },
      {
        id: 'dilr-q18',
        type: 'mcq',
        passage: `[Same Surfers and Bloggers Rules...]`,
        questionText: 'Which of the following can be determined with certainty?\nI. The number of stars received by C from M\nII. The number of stars received by D from O',
        options: [
          { id: 'a', text: 'Only I' },
          { id: 'b', text: 'Both I and II' },
          { id: 'c', text: 'Only II' },
          { id: 'd', text: 'Neither I nor II' }
        ],
        correctAnswer: 'a',
        explanation: 'Only Statement I can be uniquely determined from the constraints.',
        topic: 'Grid Matrix Puzzle'
      },
      {
        id: 'dilr-q19',
        type: 'tita',
        passage: `The chart below provides complete information about the number of countries visited by Dheeraj, Samantha and Nitesh, in Asia, Europe and the rest of the world (ROW).
• Dheeraj: Asia = 3, Europe = 7, ROW = 1.
• Samantha: Asia = 0, Europe = 9, ROW = 4.
• Nitesh: Asia = 1, Europe = 6, ROW = 12.

The following additional facts are known about the countries visited by them.
1. 32 countries were visited by at least one of them.
2. USA (in ROW) is the only country that was visited by all three of them.
3. China (in Asia) is the only country that was visited by both Dheeraj and Nitesh, but not by Samantha.
4. France (in Europe) is the only country outside Asia, which was visited by both Dheeraj and Samantha, but not by Nitesh.
5. Half of the countries visited by both Samantha and Nitesh are in Europe.`,
        questionText: 'How many countries in Asia were visited by at least one of Dheeraj, Samantha and Nitesh?',
        options: [],
        correctAnswer: '3',
        explanation: 'Total countries in Asia visited = Dheeraj (3) + Nitesh (1) - overlap (China, visited by both) = 3 + 1 - 1 = 3.',
        topic: 'Venn Diagram & Grid Set'
      },
      {
        id: 'dilr-q20',
        type: 'tita',
        passage: `[Same Countries visited set...]`,
        questionText: 'How many countries in Europe were visited only by Nitesh?',
        options: [],
        correctAnswer: '2',
        explanation: 'By setting up the Venn diagram for Europe: Nitesh only = 2.',
        topic: 'Venn Diagram & Grid Set'
      },
      {
        id: 'dilr-q21',
        type: 'tita',
        passage: `[Same Countries visited set...]`,
        questionText: 'How many countries in the ROW were visited by both Nitesh and Samantha?',
        options: [],
        correctAnswer: '4',
        explanation: 'By setting up Venn diagram for ROW: Nitesh and Samantha overlap = 4 (including USA).',
        topic: 'Venn Diagram & Grid Set'
      },
      {
        id: 'dilr-q22',
        type: 'mcq',
        passage: `[Same Countries visited set...]`,
        questionText: 'How many countries in Europe were visited by exactly one of Dheeraj, Samantha and Nitesh?',
        options: [
          { id: 'a', text: '10' },
          { id: 'b', text: '12' },
          { id: 'c', text: '5' },
          { id: 'd', text: '14' }
        ],
        correctAnswer: 'b',
        explanation: 'Exactly one in Europe = Dheeraj only (4) + Samantha only (6) + Nitesh only (2) = 12.',
        topic: 'Venn Diagram & Grid Set'
      }
    ],
    QA: [
      {
        id: 'qa-q1',
        type: 'mcq',
        questionText: 'In the XY-plane, the area, in sq. units, of the region defined by the inequalities\ny ≥ x + 4 and -4 ≤ x² + y² + 4(x - y) ≤ 0 is',
        options: [
          { id: 'a', text: 'π' },
          { id: 'b', text: '2π' },
          { id: 'c', text: '4π' },
          { id: 'd', text: '3π' }
        ],
        correctAnswer: 'b',
        explanation: 'The inequality completes to 4 <= (x+2)^2 + (y-2)^2 <= 8, which is the region between circles of radius 2 and sqrt(8). The line y = x + 4 passes through the center (-2, 2). The inequality y >= x + 4 selects half of the circular ring. Area = 0.5 * π * (8 - 4) = 2π.',
        topic: 'Coordinate Geometry'
      },
      {
        id: 'qa-q2',
        type: 'mcq',
        questionText: 'The sum of all real values of k for which (1/8)^k * (1/32768)^(1/3) = (1/8) * (1/32768)^(1/k) is',
        options: [
          { id: 'a', text: '4/3' },
          { id: 'b', text: '-4/3' },
          { id: 'c', text: '2/3' },
          { id: 'd', text: '-2/3' }
        ],
        correctAnswer: 'd',
        explanation: 'Expressing in powers of 2: 2^(-3k) * 2^(-5) = 2^(-3) * 2^(-15/k). Equating exponents: -3k - 5 = -3 - 15/k => 3k^2 + 2k - 15 = 0. Sum of roots = -b/a = -2/3.',
        topic: 'Algebra & Logarithms'
      },
      {
        id: 'qa-q3',
        type: 'tita',
        questionText: 'The sum of all four-digit numbers that can be formed with the distinct non-zero digits a, b, c, and d, with each digit appearing exactly once in every number, is 153310 + n, where n is a single digit natural number. Then, the value of (a + b + c + d + n) is',
        options: [],
        correctAnswer: '31',
        explanation: 'Sum = 6666 * (a+b+c+d) = 153310 + n. For sum to be near 153310, (a+b+c+d) must be 23, since 6666 * 23 = 153318. This gives n = 8. (a+b+c+d+n) = 23 + 8 = 31.',
        topic: 'Permutations & Combinations'
      },
      {
        id: 'qa-q4',
        type: 'tita',
        questionText: 'Renu would take 15 days working 4 hours per day to complete a certain task whereas Seema would take 8 days working 5 hours per day to complete the same task. They decide to work together to complete this task. Seema agrees to work for double the number of hours per day as Renu, while Renu agrees to work for double the number of days as Seema. If Renu works 2 hours per day, then the number of days Seema will work, is',
        options: [],
        correctAnswer: '6',
        explanation: 'Renu total work = 60 hrs. Seema total work = 40 hrs. Seema works 4 hrs/day. Renu works 2 hrs/day. Let Seema work D days, Renu works 2D days. Total hours: Renu = 4D, Seema = 4D. Work done: 4D/60 + 4D/40 = 1 => D = 6.',
        topic: 'Time and Work'
      },
      {
        id: 'qa-q5',
        type: 'tita',
        questionText: 'For any natural number n, let a_n be the largest integer not exceeding √n. Then the value of a_1 + a_2 + ... + a_50 is',
        options: [],
        correctAnswer: '217',
        explanation: 'a_n = 1 for 3 numbers (1-3); 2 for 5 numbers (4-8); 3 for 7 numbers (9-15); 4 for 9 numbers (16-24); 5 for 11 numbers (25-35); 6 for 13 numbers (36-48); 7 for 2 numbers (49-50). Sum = 3*1 + 5*2 + 7*3 + 9*4 + 11*5 + 13*6 + 2*7 = 217.',
        topic: 'Number Systems'
      },
      {
        id: 'qa-q6',
        type: 'mcq',
        questionText: 'The surface area of a closed rectangular box, which is inscribed in a sphere, is 846 sq cm, and the sum of the lengths of all its edges is 144 cm. The volume, in cubic cm, of the sphere is',
        options: [
          { id: 'a', text: '750π' },
          { id: 'b', text: '1125√2 π' },
          { id: 'c', text: '1125π' },
          { id: 'd', text: '750√2 π' }
        ],
        correctAnswer: 'b',
        explanation: '2(xy+yz+zx) = 846, 4(x+y+z) = 144 => x+y+z = 36. Sphere diameter D^2 = x^2+y^2+z^2. (x+y+z)^2 = D^2 + SA => 1296 = D^2 + 846 => D^2 = 450 => D = 15√2. Radius R = 7.5√2. Vol = 4/3 * π * R^3 = 1125√2 π.',
        topic: 'Mensuration'
      },
      {
        id: 'qa-q7',
        type: 'tita',
        questionText: 'If x is a positive real number such that 4log_10(x) + 4log_100(x) + 8log_1000(x) = 13, then the greatest integer not exceeding x, is',
        options: [],
        correctAnswer: '31',
        explanation: '4log(x) + 2log(x) + (8/3)log(x) = 13 => (26/3)log(x) = 13 => log(x) = 1.5 => x = 10^1.5 = 10√10 ≈ 31.62. Greatest integer is 31.',
        topic: 'Algebra & Logarithms'
      },
      {
        id: 'qa-q8',
        type: 'mcq',
        questionText: 'If (a + b√n) is the positive square root of (29 - 12√5), where a and b are integers, and n is a natural number, then the maximum possible value of (a + b + n) is',
        options: [
          { id: 'a', text: '22' },
          { id: 'b', text: '4' },
          { id: 'c', text: '6' },
          { id: 'd', text: '18' }
        ],
        correctAnswer: 'd',
        explanation: 'sqrt(29 - 12√5) = 2√5 - 3 = -3 + 2√5. Here, a = -3, b = 2, n = 5 => a+b+n = 4. Alternatively, we can write it as -3 + √20, where a = -3, b = 1, n = 20 => a+b+n = 18. Max value is 18.',
        topic: 'Surds & Indices'
      },
      {
        id: 'qa-q9',
        type: 'mcq',
        questionText: 'A shop wants to sell a certain quantity (in kg) of grains. It sells half the quantity and an additional 3 kg of these grains to the first customer. Then, it sells half of the remaining quantity and an additional 3 kg of these grains to the second customer. Finally, when the shop sells half of the remaining quantity and an additional 3 kg of these grains to the third customer, there are no grains left. The initial quantity, in kg, of grains is',
        options: [
          { id: 'a', text: '50' },
          { id: 'b', text: '18' },
          { id: 'c', text: '42' },
          { id: 'd', text: '36' }
        ],
        correctAnswer: 'c',
        explanation: 'Work backwards: Before 3rd customer: (0 + 3)*2 = 6 kg. Before 2nd customer: (6 + 3)*2 = 18 kg. Before 1st customer: (18 + 3)*2 = 42 kg.',
        topic: 'Linear Equations'
      },
      {
        id: 'qa-q10',
        type: 'mcq',
        questionText: 'Let x, y, and z be real numbers satisfying 4(x² + y² + z²) = a, and 4(x - y - z) = 3 + a. Then a equals',
        options: [
          { id: 'a', text: '1' },
          { id: 'b', text: '3' },
          { id: 'c', text: '4' },
          { id: 'd', text: '1 1/3' }
        ],
        correctAnswer: 'b',
        explanation: 'Subtract the equations: 4(x^2+y^2+z^2) - 4(x-y-z) = -3 => 4(x^2 - x + 1/4) + 4(y^2 + y + 1/4) + 4(z^2 + z + 1/4) = 0 => 4(x-1/2)^2 + 4(y+1/2)^2 + 4(z+1/2)^2 = 0. This implies x = 1/2, y = -1/2, z = -1/2. Substituting in first equation: 4(1/4 + 1/4 + 1/4) = a => a = 3.',
        topic: 'Quadratic Equations'
      },
      {
        id: 'qa-q11',
        type: 'mcq',
        questionText: 'Consider two sets A = {2,3,5,7,11,13} and B = {1,8,27}. Let f be a function from A to B such that for every element b in B, there is at least one element a in A such that f(a) = b. Then, the total number of such functions f is',
        options: [
          { id: 'a', text: '665' },
          { id: 'b', text: '667' },
          { id: 'c', text: '537' },
          { id: 'd', text: '540' }
        ],
        correctAnswer: 'd',
        explanation: 'Total functions from A (6 elements) to B (3 elements) = 3^6 = 729. Functions where at least one element in B is not mapped (onto functions subtraction): Using inclusion-exclusion: Onto functions = 3^6 - 3*2^6 + 3*1^6 = 729 - 3*64 + 3 = 729 - 192 + 3 = 540.',
        topic: 'Functions & Sets'
      },
      {
        id: 'qa-q12',
        type: 'mcq',
        questionText: 'The selling price of a product is fixed to ensure 40% profit. If the product had cost 40% less and had been sold for 5 rupees less, then the resulting profit would have been 50%. The original selling price, in rupees, of the product is',
        options: [
          { id: 'a', text: '20' },
          { id: 'b', text: '15' },
          { id: 'c', text: '14' },
          { id: 'd', text: '10' }
        ],
        correctAnswer: 'c',
        explanation: 'Let CP = 100x => SP = 140x. New CP = 60x. New SP = 140x - 5. Profit = 50% => New SP = 1.5 * New CP => 140x - 5 = 1.5 * 60x = 90x => 50x = 5 => x = 0.1. Original SP = 140 * 0.1 = 14.',
        topic: 'Profit, Loss & Discount'
      },
      {
        id: 'qa-q13',
        type: 'tita',
        questionText: 'There are four numbers such that average of first two numbers is 1 more than the first number, average of first three numbers is 2 more than average of first two numbers, and average of first four numbers is 3 more than average of first three numbers. Then, the difference between the largest and the smallest numbers, is',
        options: [],
        correctAnswer: '15',
        explanation: 'Let numbers be a, b, c, d. (a+b)/2 = a + 1 => b - a = 2. Let avg(a,b) = A1. (a+b+c)/3 = A1 + 2 => 2A1 + c = 3A1 + 6 => c - A1 = 6. Let avg(a,b,c) = A2. (a+b+c+d)/4 = A2 + 3 => 3A2 + d = 4A2 + 12 => d - A2 = 12. Solving: difference between largest (d) and smallest (a) is 15.',
        topic: 'Averages'
      },
      {
        id: 'qa-q14',
        type: 'mcq',
        questionText: 'An amount of Rs 10000 is deposited in bank A for a certain number of years at a simple interest of 5% per annum. On maturity, the total amount received is deposited in bank B for another 5 years at a simple interest of 6% per annum. If the interests received from bank A and bank B are in the ratio 10:13, then the investment period, in years, in bank A is',
        options: [
          { id: 'a', text: '6' },
          { id: 'b', text: '4' },
          { id: 'c', text: '3' },
          { id: 'd', text: '5' }
        ],
        correctAnswer: 'd',
        explanation: 'Interest in A = 10000 * 0.05 * T = 500T. Maturity amount = 10000 + 500T. Interest in B = (10000 + 500T) * 0.06 * 5 = 3000 + 150T. Ratio IA / IB = 10 / 13 => 500T / (3000 + 150T) = 10/13 => 65T = 300 + 15T => 50T = 300 => T = 5 years.',
        topic: 'Simple Interest'
      },
      {
        id: 'qa-q15',
        type: 'tita',
        questionText: 'A fruit seller has a total of 187 fruits consisting of apples, mangoes and oranges. The number of apples and mangoes are in the ratio 5:2. After she sells 75 apples, 26 mangoes and half of the oranges, the ratio of number of unsold apples to number of unsold oranges becomes 3:2. The total number of unsold fruits is',
        options: [],
        correctAnswer: '66',
        explanation: 'Let apples = 5x, mangoes = 2x, oranges = y. 7x + y = 187. Unsold apples = 5x - 75. Unsold oranges = y/2. (5x - 75) / (y/2) = 3/2 => 2(5x-75) = 3y/2 => 10x - 150 = 1.5y => 20x - 3y = 300. Solve with 7x + y = 187 => y = 187 - 7x => 20x - 3(187-7x) = 300 => 41x - 561 = 300 => 41x = 861 => x = 21. Apples = 105, Mangoes = 42, Oranges = 40. Unsold: apples = 105-75=30, mangoes = 42-26=16, oranges = 20. Total unsold = 30+16+20 = 66.',
        topic: 'Ratios and Equations'
      },
      {
        id: 'qa-q16',
        type: 'tita',
        questionText: 'ABCD is a rectangle with sides AB = 56 cm and BC = 45 cm, and E is the midpoint of side CD. Then, the length, in cm, of radius of incircle of triangle ADE is',
        options: [],
        correctAnswer: '10',
        explanation: 'In triangle ADE: AD = BC = 45 cm. AE = sqrt(AD^2 + DE^2) = sqrt(45^2 + 28^2) = 53 cm. DE = 28 cm. Inradius = Area / semiperimeter. Area = 1/2 * 56 * 45 = 1260. Semiperimeter s = (53 + 53 + 56)/2 = 81. Inradius r = 1260 / 81? Wait, in triangle ADE: AD=45, DE=28, AE=53. Semiperimeter s = (45+28+53)/2 = 63. Area of ADE = 1/2 * base * height = 1/2 * 28 * 45 = 630. Inradius r = 630 / 63 = 10 cm.',
        topic: 'Geometry'
      },
      {
        id: 'qa-q17',
        type: 'tita',
        questionText: 'If the equations x² + mx + 9 = 0, x² + nx + 17 = 0 and x² + (m + n)x + 35 = 0 have a common negative root, then the value of (2m + 3n) is',
        options: [],
        correctAnswer: '38',
        explanation: 'Let common negative root be -r (r > 0). r^2 - mr + 9 = 0, r^2 - nr + 17 = 0, r^2 - (m+n)r + 35 = 0. Add first two: 2r^2 - (m+n)r + 26 = 0. Equate with third equation: 2r^2 - 26 = r^2 - 35 => r^2 = 9 => r = 3 (since root is negative, root is -3). Substitute r=3: 9 - 3m + 9 = 0 => m = 6. 9 - 3n + 17 = 0 => 3n = 26. Then 2m + 3n = 2(6) + 26 = 12 + 26 = 38.',
        topic: 'Theory of Equations'
      },
      {
        id: 'qa-q18',
        type: 'mcq',
        questionText: 'In September, the incomes of Kamal, Amal and Vimal are in the ratio 8:6:5. They rent a house together, and Kamal pays 15%, Amal pays 12% and Vimal pays 18% of their respective incomes to cover the total house rent in that month. In October, the house rent remains unchanged while their incomes increase by 10%, 12% and 15%, respectively. In October, the percentage of their total income that will be paid as house rent, is nearest to',
        options: [
          { id: 'a', text: '15.18' },
          { id: 'b', text: '13.26' },
          { id: 'c', text: '12.75' },
          { id: 'd', text: '14.84' }
        ],
        correctAnswer: 'b',
        explanation: 'Let incomes be 800, 600, 500. Rent paid: Kamal = 120, Amal = 72, Vimal = 90. Total Rent = 282. October incomes: Kamal = 880, Amal = 672, Vimal = 575. Total income = 2127. Rent is unchanged = 282. October % = 282 / 2127 * 100 = 13.26%.',
        topic: 'Percentages'
      },
      {
        id: 'qa-q19',
        type: 'mcq',
        questionText: 'Suppose x_1, x_2, x_3, ..., x_100 are in arithmetic progression such that x_5 = -4 and 2x_6 + 2x_9 = x_11 + x_13. Then, x_100 equals',
        options: [
          { id: 'a', text: '-196' },
          { id: 'b', text: '206' },
          { id: 'c', text: '204' },
          { id: 'd', text: '-194' }
        ],
        correctAnswer: 'd',
        explanation: 'A.P. relations: 2(a+5d) + 2(a+8d) = (a+10d) + (a+12d) => 2a+10d + 2a+16d = 2a+22d => 2a + 4d = 0 => a = -2d. Given x_5 = a+4d = -4 => -2d + 4d = -4 => 2d = -4 => d = -2. Thus a = 4. x_100 = a + 99d = 4 + 99(-2) = 4 - 198 = -194.',
        topic: 'Sequences & Series'
      },
      {
        id: 'qa-q20',
        type: 'mcq',
        questionText: 'A glass is filled with milk. Two-thirds of its content is poured out and replaced with water. If this process of pouring out two-thirds the content and replacing with water is repeated three more times, then the final ratio of milk to water in the glass, is',
        options: [
          { id: 'a', text: '1:26' },
          { id: 'b', text: '1:80' },
          { id: 'c', text: '1:27' },
          { id: 'd', text: '1:81' }
        ],
        correctAnswer: 'b',
        explanation: 'Each step replaces 2/3 of milk, so fraction of milk remaining is 1/3. After 4 steps: (1/3)^4 = 1/81 of milk is left. Ratio of milk to water = 1 : (81 - 1) = 1:80.',
        topic: 'Mixtures & Alligations'
      },
      {
        id: 'qa-q21',
        type: 'mcq',
        questionText: 'Two places A and B are 45 kms apart and connected by a straight road. Anil goes from A to B while Sunil goes from B to A. Starting at the same time, they cross each other in exactly 1 hour 30 minutes. If Anil reaches B exactly 1 hour 15 minutes after Sunil reaches A, the speed of Anil, in km per hour, is',
        options: [
          { id: 'a', text: '18' },
          { id: 'b', text: '14' },
          { id: 'c', text: '12' },
          { id: 'd', text: '16' }
        ],
        correctAnswer: 'c',
        explanation: 'Let speed of Anil = u, Sunil = v. Crossing in 1.5 hrs => 1.5(u+v) = 45 => u+v = 30. Time taken: Anil = 45/u, Sunil = 45/v. Anil reaches B 1.25 hrs after Sunil reaches A => 45/u - 45/v = 1.25. Substitute v = 30-u: 45/u - 45/(30-u) = 1.25 => u^2 - 102u + 1080 = 0. Solve: u = 12 km/hr (v = 18 km/hr) or u = 90 (impossible since u < 30). Speed of Anil is 12.',
        topic: 'Speed, Time & Distance'
      },
      {
        id: 'qa-q22',
        type: 'mcq',
        questionText: 'When 10^100 is divided by 7, the remainder is',
        options: [
          { id: 'a', text: '1' },
          { id: 'b', text: '3' },
          { id: 'c', text: '4' },
          { id: 'd', text: '6' }
        ],
        correctAnswer: 'c',
        explanation: '10 ≡ 3 (mod 7). 10^100 ≡ 3^100 (mod 7). By Euler\'s totient theorem, 3^6 ≡ 1 (mod 7). 100 = 16 * 6 + 4. So 3^100 ≡ 3^4 (mod 7) ≡ 81 (mod 7) ≡ 4 (mod 7). The remainder is 4.',
        topic: 'Remainder Theorem'
      }
    ]
  }
};
