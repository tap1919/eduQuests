CH = []
CH.append(("The Hook", [
"""I found Benji behind the gym, sitting on an upside-down bucket. It was cold enough to see his breath. He didn’t look up.

“It was me,” he said.

He held out his phone. The message was still there. YOUR LISTENER ACCOUNT WILL BE DELETED TODAY. LOG IN NOW TO SAVE YOUR TEAM’S MESSAGES. Under it was a link.

“I thought if I didn’t do it, everybody would lose everything,” he said. “So I clicked it, and I typed in the team password. Then the page just went blank.” He wiped his nose on his sleeve. “I figured it out in the library. I’m the leak. The council’s going to unplug the Listener because of me.\"""",
"""I sat down on the ground next to the bucket. I thought about what Coach would say. Then I thought about what I would want.

“It rushed you,” I said. “It said today. It said now.”

“I should have known.”

“It was made so you wouldn’t.” I read the message again. It had our colors. It had our name. It had been written by someone who knew exactly what we would hate to lose.

Benji looked at me for the first time. “Are you going to tell them?”

“No,” I said. “You are. I’ll stand there.”

He thought about it for a long time. Then he stood up and carried the bucket back inside.""",
"""He told all of them at once, standing at the free-throw line as if he had been fouled. When he finished, the gym was silent.

June got to him first and hugged him so hard his hat came off. Eli said, “Thank you. That’s the piece I was missing,” which is the kindest thing Eli knows how to say.

“It has a name,” Zuri told him. “Phishing. A message pretends to come from someone you trust so that you’ll hand over a password. It works on teachers. It works on bankers. Last year it worked on me.”

“On you?” said Benji.

“A package delivery. I was expecting shoes.” She lifted one purple sneaker. “Telling someone quickly is the best thing you can do. You did it.\"""",
"""Coach made a list on the whiteboard of what had been behind that password. Our names. Our families’ phone numbers. My home address, from the camp forms.

“That’s PII,” said Zuri. “Personally identifiable information. Anything that can point to one real person. Alone, each piece seems small. Put together, they can tell a stranger who you are and where you sleep.”

My stomach turned over. I thought about my mother, who reads every form twice.

“So we call every family tonight,” said Coach. “We tell them plainly. No excuses.”

Benji swallowed. “Can I make the calls with you?”

She handed him the first phone number. “I was hoping you’d ask.\""""],
[("Why did Benji click the link?","The message made him afraid the team would lose its messages that day.",["He wanted to prank the Foxes.","Zuri asked him to test it.","He was trying to win a prize."]),
("How does Benji take responsibility?","He tells the team himself and helps call the families.",["He quits the Ravens.","He deletes the message and says nothing.","He pays the city for the damage."])],
"Mateo tells Benji, “You are. I’ll stand there.” What does it mean to stand with someone who has made a mistake? Tell about a time someone did that for you."))
CH.append(("Two Kinds of Proof", [
"""The next afternoon we changed every password. Zuri made us each say out loud why a birthday was a terrible idea.

“When you sign in, you’re proving you are who you say you are,” she said. “That’s authentication. A password is one kind of proof: something you know. But something you know can be stolen.”

She held up her phone. “So we add a second kind: something you have. After the password, the system sends a code to a phone we chose. Somebody could steal the password and still be stuck outside.”

“Two locks,” said Lila.

“Two different kinds of locks,” said Zuri. “Two passwords would just be the same lock twice.\"""",
"""Then Eli found it. He was reading through the settings of the message account with his chin on his fists.

“There’s a rule here,” he said. “It’s dated Monday of last week, at 3:58. Seventeen minutes after Benji typed the password.” He turned the screen around. “Every message between the gyms gets sent to a different address first. It never goes on to Cedar Lake. And theirs never comes on to us.”

So that was where they had gone. They hadn’t vanished at all. For eight days, Owen’s words had been landing in some stranger’s hands.

“Can we see who?” I asked.

“Only the address,” said Zuri. “And it’s close. It’s right here in Riverside.\"""",
"""Maya erased the rule herself. She pressed the key as though it were a buzzer. We all looked up at the light above the door.

“Please try Cedar Lake again,” I said.

The Listener glowed. Ten seconds went by. Twenty.

“Some of the message arrived,” it said at last. “The connection is very slow. I am missing parts.”

On its little screen, words came in like a torn letter: MATEO ARE YOU and then nothing, and then MAD AT, and then nothing at all.

“No,” I said out loud, to a box on a wall. “No, I’m not. Tell him no.” But the light had gone dim. It was still trying to send.""",
"""I stayed after everyone left. I sat under the light with my phone in my hand and looked at my brother’s four messages. The last one said, Everything ok, little man?

It’s a strange thing to be angry that somebody’s words were kept from you while you are keeping your own words from somebody else.

I typed, I’m sorry. I’ve been bad at this. Can I call you tomorrow?

The answer came back before I could put the phone away. YES. Then: What did you miss today?

He meant shots. It was our old joke. But I looked at it for a long time before I answered.

You, I wrote."""],
[("Why had the messages between the gyms stopped arriving?","Someone used the stolen password to send them to a different address.",["The Listener’s speaker had broken.","Owen had stopped writing.","The city had already unplugged the Listener."]),
("Why is a code on a phone better than a second password?","It is a different kind of proof, so stealing the password isn’t enough.",["It is easier to remember.","It is shorter to type.","It never changes."])],
"Mateo finally answers his brother. Is there someone you owe a message? Write what you would say."))
CH.append(("Passing Notes", [
"""“Slow I can work with,” said Zuri. “Slow leaves clues.” She lined us up across the gym floor on her tape map, with a stack of index cards.

“When you send a message, the network doesn’t send it whole. It chops it into small pieces called packets. Each packet carries a bit of the message, plus a label that says where it’s from, where it’s going, and which number it is.”

She tore a page from Eli’s notebook, cut it into eight strips, and numbered them. Eli made a small sound of pain.

“Benji is Riverside. Mateo is Cedar Lake. Everybody else is a router. Your job is to pass each packet to someone closer to Mateo. Go!\"""",
"""It was chaos, and it was wonderful. June passed to Maya. Maya passed to Lila. When Lila’s hands were full, June went through Eli instead. Strip five reached me first. Then two. Then one.

“They’re out of order!” I yelled.

“Of course they are,” Zuri called back. “They took different roads. That’s packet switching. There’s no single path reserved for your message, so every packet can go its own way. Choosing the path is called routing.”

I laid the strips on the floor and put them in order by number. One, two, three, four, five, six, eight.

“I’m missing seven,” I said.""",
"""Seven was under Maya’s shoe. “Packet loss,” said Zuri cheerfully. “It happens all day long. So what do you do?”

“Ask Benji to send it again?”

“Exactly. That’s TCP. It numbers everything, checks what arrived, and asks again for whatever is missing. It cares about getting the whole message right.”

“What if you don’t have time to ask again?” said June. “Like in a live game?”

“Then you might use UDP. It just sends, and it doesn’t check. You could lose a piece, but you don’t stop and wait for it.” Zuri picked up strip seven and handed it to me. “For a letter from a friend, which would you choose?”

“TCP,” I said. “Every word.\"""",
"""I read the finished message out loud. Zuri had written it. It said: NOTHING IS LOST IF SOMEBODY KEEPS ASKING FOR IT.

Nobody said anything for a second. Miriam, who had been watching from the bleachers, looked down at her hands.

“So the Listener is asking for Owen’s missing pieces,” Lila said, “over and over. That’s why it’s dim. It’s busy.”

“Yes,” said Zuri. “And that’s the question. A few lost packets are normal. Your Listener is losing nearly half. Something between here and there is dropping them.” She capped her marker. “Tomorrow we find out what’s clogging the road.\""""],
[("Why do the strips of paper reach Mateo out of order?","They travel along different paths.",["Benji numbers them incorrectly.","Zuri mixes them up on purpose.","Mateo reads them backward."]),
("Why does Mateo choose TCP for a letter from a friend?","It checks for missing pieces and asks for them again.",["It is always faster than UDP.","It never uses packets.","It hides the message from Zuri."])],
"Zuri’s message says, “Nothing is lost if somebody keeps asking for it.” Do you agree? Explain with an example from your life or from the story."))
CH.append(("Traffic", [
"""Zuri put a graph on the wall of Coach’s office. A flat blue line ran across the top. Far below it, a red line jerked along the floor like a tired heartbeat.

“The blue line is your bandwidth. It’s the most data this connection can carry each second. The red line is your throughput. That’s how much is really getting through.”

“It’s like a four-lane highway with one lane moving,” said Maya.

“And this number is latency.” Zuri pointed. “It’s the delay between sending something and having it arrive. Last month it was forty milliseconds. Now it’s nine hundred.”

Eli whistled. “So the road is wide, but nobody’s moving. That’s not a small road. That’s a traffic jam.\"""",
"""“Network congestion,” Zuri agreed. “Too much traffic, and packets get dropped. So who is making the traffic? Six kids and a talking light can’t fill a road like that.”

She sorted the list by device. At the very top, sending a hundred times more than the Listener, was the old computer in Coach’s office.

Coach stared at it. “I use that for the snack schedule.”

“When did you last install anything?”

“I didn’t. But last week a page said I needed a free video player to see the game film.” She stopped. She closed her eyes. “Oh,” she said.

Benji put a hand on her shoulder. “It rushed you,” he said kindly.""",
"""It was malware. Software made to do harm, hidden inside something that looked helpful. It had been using Coach’s computer to pour junk onto the Internet, all day and all night.

Zuri pulled the cable from the back of the machine. On the wall, the red line leaped up like a player who has just been told she is going in.

“That’s it?” said June.

“That’s it for the road. The computer has to be wiped and set up fresh. We’ll update everything and add protection.” Zuri wrote it all down for the city. “And, Coach, that goes in the report too.”

“Yes,” said Coach Vega. “It does. I told them, no excuses.\"""",
"""At eight o’clock the light came up bright and steady.

“I have received forty-six messages from Cedar Lake,” said the Listener. “Would you like to hear them in order?”

We sat on the floor of the dark gym and listened to ten days of Owen. He had made four in a row. He had lost a tooth. He asked whether we had gotten his last message. He asked whether he had said something wrong. Then he asked whether I was mad at him, and the next night he asked again, and the night after that he only said how many shots he had missed.

I wrote back until my thumbs hurt. The light glowed. The message went. And then, just as the word DELIVERED appeared, the screen changed.

CEDAR LAKE: NO CONNECTION."""],
[("What was slowing down the gym’s connection?","Malware on the office computer was sending huge amounts of traffic.",["Owen was sending too many messages.","The bandwidth had been cut in half.","The Ravens were watching game film."]),
("How does Coach react when she learns that the malware came from her computer?","She agrees that it belongs in the report, with no excuses.",["She blames Benji.","She asks Zuri to keep it secret.","She throws the computer away."])],
"Both Benji and Coach were fooled. Why does it matter that an adult admits a mistake too? How does it change the way the team treats Benji?"))
CH.append(("One Road to the Mountains", [
"""An ice storm had come down on the mountains. Tess Arden called Maya on her phone from a gas station, shouting over the wind. “A tree fell on the line,” she said. “The whole valley is offline. Tell Mateo that Owen got the message! He got it! He’s running around the gym in his socks!”

I had to sit down.

Zuri, though, was looking at her tape map. She peeled up the one long blue line that ran to the far wall, and held it so that it dangled from her finger.

“One line,” she said. “One tree. That isn’t a network. That’s a tightrope.\"""",
"""She taped it back down. Then she taped another line, curving the other way through the scorer’s table. Then a third.

“The Internet was designed so that there’s usually more than one way to get anywhere,” she said. “Extra paths. Extra machines. It looks like waste until something breaks. That’s redundancy.”

“Like a bench,” said Coach. “You don’t carry twelve players because you need twelve on the floor.”

“And because of the redundancy, the system keeps working when a piece of it fails. That’s fault tolerance.” Zuri stepped on the first blue line and tore it. With her other foot, she pointed to the second. “See? The message just goes around.\"""",
"""“So why doesn’t Cedar Lake have a second line?” June asked.

It was Miriam who answered. “Because a second line costs money, and there are only four hundred families up there. For years I had to drive forty minutes to send an email.”

Tess had told us some of this, though we hadn’t really listened. Half the kids at her school had no computer at home. When homework was online, they did it in the parking lot of the diner, because the diner had Wi-Fi.

“There’s a name for that as well,” said Zuri. “The digital divide. Some people have good devices and fast, dependable access, and some people don’t. And everything gets harder on the wrong side of it.\"""",
"""I thought about how angry I had been when ten days of messages went missing. For Owen, the line went down every winter.

“We’ve been trying to get our signal back,” I said. “What if that’s too small?”

Maya already had a new page open in Eli’s notebook. He had stopped complaining about that. She wrote: A SECOND ROAD TO CEDAR LAKE.

“We’d have to ask the council,” said Eli. “The same council that wants to unplug the Listener.”

“Then we’d better go in with the whole truth,” said Maya, “and we don’t have it yet. We still don’t know who put that box in our closet.”

Zuri looked at her notes. “No,” she said. “But I know where the messages were going.\""""],
[("Why does one fallen tree cut off the whole valley?","Cedar Lake has only one line and no backup path.",["The tree fell on the Listener.","Tess unplugged the camp’s router.","The storm erased every message."]),
("What does Zuri mean when she says extra paths look like waste until something breaks?","Backups seem unneeded until a failure, when they keep the system working.",["Networks should have as few paths as possible.","Tape is too expensive to use on a map.","Broken lines should never be fixed."])],
"Where do you see the digital divide in your own community? What is one fair and realistic thing that could be done about it?"))
