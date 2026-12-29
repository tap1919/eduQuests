CH = []
CH.append(("The Boy at the Eastside Center", [
"""The address belonged to the Eastside Center, a brick building nine blocks away with plywood over half its windows. Its basketball program had been canceled two winters ago. Coach came with us, and so did Zuri and a city officer named Ms. Bell.

A boy opened the door. He was about fourteen, with a gray hoodie and a pencil behind his ear. He looked at Zuri’s bag, where the little black box showed through the plastic.

“You unplugged it,” he said. Then his face crumpled. “I put a note.”

His name was Felix Pike. He didn’t run. I think he had been waiting for someone to knock for a long time.""",
"""Felix’s table was covered with old computers that he had fixed himself. In the middle, one screen showed a message I knew by heart. It was from Owen. MISSED 31 TODAY. BEST DAY YET.

“I heard about the Listener,” Felix said, talking to the floor. “It asks people what they noticed. Nobody asks me that.” He pressed his thumb against the edge of the table. “We don’t have the Internet here anymore. I was only going to borrow yours. But then I wanted to hear it talk, and I needed a password. So I made that page.”

“And the message,” said Benji. His voice was flat. “The one that said today.”

Felix nodded. “I knew you’d be scared,” he said. “That’s why it worked. I’m sorry.\"""",
"""“You read my letters,” I said. I was shaking. “He’s ten. He thought I hated him.”

“I didn’t know how to make them go through again.” Felix was crying now, without any sound. “I set up the forwarding, and it stopped yours from arriving. I tried to undo it. Then you changed the password. I kept them all. I didn’t delete a single one.”

Ms. Bell spoke for the first time. “You broke into a private account, Felix. You collected people’s personal information. That’s serious, whether or not you meant harm.”

“I know,” he said.

“The families will decide some of what happens next,” said Ms. Bell. “So will I.\"""",
"""Outside, nobody knew what to say. Snow was starting. Maya was furious. June was sad. Eli walked in a small circle.

It was Benji who stopped. “I’m still really mad,” he said slowly. “But you all stood next to me when I messed up. He did it by himself, in a building with no heat.”

“It’s not the same,” said Eli. “You made a mistake. He made a plan.”

“I know it’s not the same.” Benji pulled his hat down. “I’m just saying somebody should ask him what he noticed.”

I didn’t want to. I want to be honest about that. I looked back at the one lit window, and I saw him sitting there with his head in his arms, and I didn’t want to. Then I went back in."""],
[("Why did Felix take the password?","He wanted to hear the Listener, and he had no Internet at the center.",["He wanted to sell the messages.","The Foxes paid him.","He wanted the city to close Maple Gym."]),
("How does Eli say Felix’s situation is different from Benji’s?","Benji made a mistake, but Felix made a plan.",["Felix is older, so it matters less.","Benji lost more messages.","Felix told the truth right away."])],
"Felix did real harm, and he was also lonely. Can both be true? What should happen when someone who hurt others is sorry?"))
CH.append(("Locks and Keys", [
"""Ms. Bell’s decision came on Tuesday. Felix would write to every family. He would lose his computers for a month, except at the library, where he would work beside Zuri every afternoon and repair what he had broken. Every family had to agree. My mother read the paper twice and signed it.

So there he was at the bean-shaped table, two chairs away from anyone.

“Our messages were easy to read,” Zuri began. “Why?”

Nobody answered. Finally Felix said, “They weren’t encrypted. Encryption scrambles a message, so that it’s nonsense to anybody without the key. Yours were just sitting there, like postcards.”

“And decryption turns it back,” said Eli, in spite of himself.""",
"""“Let’s do it,” said Zuri. She gave June and Lila the same number, seven, on a folded card. June shifted every letter of her message forward by seven. Lila shifted each one back. HELLO, MOUSE, it said, and Lila laughed.

“One shared key locks it and unlocks it,” Zuri said. “That’s symmetric encryption. It’s fast. But what’s the catch?”

“You have to get the key to the other person first,” said Maya. “And if somebody sees the card on the way, it’s over.”

“We can’t hand Owen a card,” I said. “He’s five hours away.”

“People were stuck on that for about two thousand years,” said Zuri. “Then somebody had a beautiful idea.\"""",
"""She put an open padlock on the table. “Owen makes two keys that belong together. One is public. He can shout it from a mountain. Anyone can use it to lock a message, like snapping this shut. But only his private key can open it, and he never sends that one anywhere.”

She snapped the padlock closed. Benji tugged at it.

“That’s public key encryption,” said Zuri. “You never have to share a secret with a stranger.”

Felix raised his hand halfway. “But how do you know the public key is really Owen’s? I could make one and say it was his. That’s what I did with the page.” His ears turned red. “I mean, that’s what somebody like me would do.\"""",
"""Zuri gave him a long look, and it wasn’t an unkind one. “That is exactly the right question. The answer is a digital certificate. It’s a kind of electronic ID card. A trusted organization checks who owns the key and signs for it. When your browser opens a page with HTTPS, it checks the certificate first.”

By Thursday the Listener had its own keys and its own certificate. Miriam wrote the code, Felix tested it, and Eli tried to break it for two days and couldn’t.

“It’s good,” Eli told Felix. It came out stiffly, like a door that hadn’t been opened in a while.

“You found the bug in the third version,” said Felix.

“Yeah,” said Eli. “I did.” And he moved over one chair."""],
[("What is the weak point of using one shared key?","You must get the key to the other person without anyone else seeing it.",["It takes hours to lock a message.","It works only for numbers.","The key can be used just once."]),
("What does a digital certificate help you check?","That a key or website really belongs to who it says it does.",["That a message arrived quickly.","That a computer has enough memory.","That a password is long enough."])],
"Eli “moved over one chair.” Why is that small action important? Write about a small action that changed how you felt about someone."))
CH.append(("Many Hands", [
"""The council was meeting on Friday evening. On Thursday night, Miriam found the last of the damage.

“The malware got into the old game films,” she said. “All two hundred forty of them. The files aren’t gone, but every one has to be repaired, and then the whole collection has to be put back in order.” Those films were the heart of the Listener. Ada’s lost afternoon was in there. “It takes about three minutes to repair one film.”

“Two hundred forty times three,” said Eli. “Seven hundred twenty minutes. Plus twenty to put them in order at the end. More than twelve hours.”

I looked at the clock. It was already nine.""",
"""“That’s if you do them one at a time,” said Felix. He looked around, as though he might be sent out of the room. “That’s sequential computing. Each job waits for the one before it. But the films don’t depend on each other. You could repair a bunch of them at the same time.”

“Parallel computing,” said Zuri. “Keep going.”

“This computer is only fast enough for one. But the library has some. And Cedar Lake has one, if the line is up. We could give each of them a share and send the results back.”

“Several computers working on one problem over a network,” said Zuri. “Distributed computing.” She was already putting on her coat. “I have the library keys.\"""",
"""We used four computers: ours, two at the library, and one in the mountains, where Tess and Owen had been allowed to stay up. Each one took sixty films. Sixty times three is a hundred and eighty minutes. Three hours, all four running side by side.

“But the last part can’t be split,” Eli warned. “Putting them in order has to wait until they’re all done. So it’s a hundred eighty plus twenty. Two hundred minutes, not seven hundred forty.”

“What’s the speedup?” Zuri asked him.

He did it in his head. “Seven forty divided by two hundred. Three point seven.”

“Four computers, and not quite four times as fast,” said Maya. “Because some of the work has to be done in order.\"""",
"""We weren’t supposed to stay, but nobody’s parents made us leave. They brought blankets and a pot of soup.

While the films ran, Miriam and Felix worked on something else. Up to now, the Listener had kept everything in the box above our door. “If a hundred gyms wanted one, this would fall over,” Miriam said. “It needs scalability. It has to be able to grow.”

So they moved the messages to a server, a machine whose whole job is to answer requests. Each Listener became a client, asking for what it needs. “And we’ll rent the server, a little at a time, through cloud computing,” said Felix. “If more gyms join, we rent more.”

At 12:41 in the morning, two hundred forty films clicked into place. Ada and her sister ran laughing across the screen."""],
[("Why don’t four computers finish exactly four times as fast?","Putting the films in order can’t be split up.",["One of the computers breaks down.","The library is too far away.","Felix makes an error."]),
("Why do Miriam and Felix move the messages to a server?","So that the system can grow if more gyms join.",["So that nobody can read them again.","Because the box above the door is broken.","Because the council ordered it."])],
"Some jobs can be shared, and some have to be done in order. Think of a big job you know well. Which parts could people do at the same time? Which parts can’t be split?"))
CH.append(("The Whole Truth", [
"""The council room had high ceilings and hard chairs. Every seat was full. The families were there. Coach’s sister, Ada, was in the front row.

Maya spoke first, with Eli’s notebook open in front of her. She didn’t begin with the good news. “Private messages did leak,” she said. “You were right to worry. Here is what happened, in order.”

She told them all of it. The box in the closet. The false page. The office computer. Coach stood up when that part came and said, “That was me.” Then Benji stood up. “And that was me,” he said.

There was a long pause. In the back row, a chair scraped. Felix got to his feet. “The rest was me,” he said.""",
"""People began to whisper. A man near the window called out, “So a child got past everything. Why should we trust it now?”

“Because we know how he did it,” Eli said. “Signing in takes two kinds of proof. The messages are encrypted. There’s a list of everything on our network, and we check the closet every Monday.”

“And because he helped fix it,” Benji added.

The head of the council, a woman with reading glasses on a chain, turned a page of the report. “I also see a request here,” she said. “For a second line to Cedar Lake. And for Internet service at the Eastside Center. You came to save a light on a wall, and you’re asking for more?\"""",
"""I hadn’t planned to talk. I stood up anyway.

“For ten days my friend thought I’d forgotten him,” I said. “I was so mad about it. Then a tree fell, and I found out his whole town gets cut off every winter, and that they’re used to it. I don’t think people should have to be used to it.” My voice cracked. I let it. “And Felix lived nine blocks away from us. He was cut off too, and none of us noticed. The Listener asks what we notice. That’s what I noticed.”

The room was very quiet.

“May we hear from the Listener itself?” said the woman with the glasses. “If it can manage the trip from here.\"""",
"""Miriam nodded to Felix, and he turned on the screen. The round light appeared, white and calm. Beside it, from Cedar Lake, was a window full of Foxes in orange hoodies.

Then the lights in the council room flickered. The wind had come back. On the screen, a small red warning showed that the line to the mountains had gone down again.

I stopped breathing.

But Owen’s face didn’t freeze. It blurred for a moment, and then it came back clear. In the corner of the picture, the word ROUTE changed from 1 to 2.

“We borrowed a radio link from the fire tower,” said Zuri, very casually. “I thought you should see what redundancy looks like.\""""],
[("How does Maya begin her talk to the council?","She admits that private messages did leak and explains what happened.",["She plays a film of the team’s best game.","She blames the city for the problem.","She asks for money right away."]),
("What happens when the line to the mountains goes down during the meeting?","The connection moves to a second route and keeps working.",["The council cancels the vote.","The Listener predicts the result.","Owen has to call from a gas station."])],
"Maya starts with the bad news. Why might that make people trust her more? When have you seen honesty work better than excuses?"))
CH.append(("What Did You Notice?", [
"""The vote was seven to two. The Listener stayed.

The second line to Cedar Lake took until April. It cost less than the council had feared, because the fire department wanted it too. The Eastside Center got its Internet back in March, and its heat, and after that its basketball hoop. Felix painted the backboard himself.

“It’s only one valley and one building,” Eli said when we saw the new sign. “The digital divide is a lot bigger than that.”

“So it’s two fewer,” said June.

Zuri hired Felix for the summer. The first thing she had him do was teach a class on phishing, at the library, for grandparents. He was nervous. Benji sat in the front row and asked the first question, so that nobody else would feel silly.""",
"""In May, the first three-way game was held: Ravens, Foxes, and a brand-new Eastside team that had only six players and one good ball. We mixed the teams, the way we always do now.

There were three Listeners by then, one above each door, all of them clients of the same server. Miriam had asked the players what the new light should be called. The Eastside kids argued for a week and then named it Seven, after the strip of paper that had been under Maya’s shoe. Somebody had told them that story.

It was me. I tell that story a lot.""",
"""Nico came home for the game. I saw him before he saw me, standing by the closet door with his big backpack, reading the list of approved devices that Lila had drawn. Each one had a tiny face.

“You guys label everything now?” he said.

“Everything we plug in.”

He looked taller, or maybe just tired. We had talked every Sunday since January. It hadn’t fixed all of it. Some of the calls were boring, and once we had argued for an hour. But if one of us went quiet, the other one asked again.

“So,” he said, and bumped me with his shoulder. “What did you miss today?”

“Nine,” I said. “Best day yet.\"""",
"""When everybody had gone, the three lights came on together, in three gyms, in the same second.

“What did you notice?” they asked.

I heard Owen’s voice from the mountains and Felix’s from nine blocks away, both talking at once. I heard Benji laughing. I thought about packets, all those little pieces, each with a number and an address, taking different roads through the dark and finding their way back into a sentence.

“I noticed nobody was missing,” I said.

There was a pause. It was forty milliseconds, about as long as a message takes to reach the mountains.

“Thank you,” said the Listener. “I noticed that too.\""""],
[("Where does the name “Seven” come from?","The strip of paper that was lost under Maya’s shoe.",["The number of votes that saved the Listener.","The number of players on the Eastside team.","Mateo’s jersey number."]),
("How have Mateo and Nico changed by the end?","They talk every week, and if one goes quiet, the other asks again.",["They have stopped arguing completely.","They play on the same team.","They write only through the Listener."])],
"The story ends with the words “nobody was missing.” Who might be missing from your team, class, or community? What could you do to notice them?"))
