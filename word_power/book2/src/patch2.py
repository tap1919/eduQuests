P = {
'story2_a.py':[
 ("We all thought of Owen at the same time. Nobody wanted to say it.","We all thought of Owen at the same time. Nobody wanted to reveal what we were all thinking."),
 ("It took courage to say that.","It took courage to say that. Honesty was not a trait I had expected from her."),
],
'story2_b.py':[
 ("Nobody argued. Even Benji nodded.","Nobody argued; we were all feeling cautious. Even Benji nodded."),
 ("By dinner, it was a white wall.","By dinner, the snow was so dense it looked like a white wall."),
 ("“We are safe, and we have adequate food","“This is a temporary problem. We are safe, and we have adequate food"),
 ("I will finish the Listener where no one can see me fail.","I will isolate myself and finish the Listener where no one can see me fail."),
 ("“It was a smart question,” Miriam said.","“It was a smart and relevant question,” Miriam said."),
 ("“Your offers aren’t valid,” Eli added. “You can’t prove any of them.","“Your offers aren’t valid,” Eli added. “You can’t prove any of them, so you can’t convince us."),
 ("Owen was staring at the screen.","Owen was staring at the screen, looking anxious."),
],
'story2_c.py':[
 ("Saying it out loud made the messages lose their power.","Saying it out loud seemed to reveal the trick, and the messages lost their power."),
 ("because he noticed everything.","because noticing everything was his best trait."),
 ("At first, practice was a mess.","At first, practice was barely adequate."),
 ("It was a short video, only forty seconds long,","It was a brief video, only forty seconds long,"),
 ("The whole gym stood up and cheered for a shot that did not go in.","The whole gym stood up and cheered for a shot that did not go in, and the cheering did not cease for a full minute."),
 ("A chunk of snow and ice slid off the roof and crashed onto the steps","A chunk of snow and ice slid off the roof, part of the old gutter seemed to collapse with it, and everything crashed onto the steps"),
 ("With ten seconds left, the score was tied.","With ten crucial seconds left, the score was tied."),
 ("The Echo’s predictions grew less consistent.","The accuracy of the Echo’s predictions began to decline."),
 ("It did not sound like the old Official.","Its voice was distinct from the old Official’s."),
 ("Tess gave each of us an orange hoodie.","Tess gave each of us a durable orange hoodie."),
 ("So we play, but we don’t accept the prize.","So we play, but we don’t accept the prize. That would eliminate the bargain."),
 ("“The Foxes are good at quick passes in tight spaces,” she said.","“The Foxes are good at quick passes in tight spaces,” she said, wanting to emphasize her team’s strength."),
 ("The whole camp came to watch.","The whole camp came to watch, an enormous crowd for such a small gym."),
 ("Benji claimed he had predicted it,","Benji, who loved to exaggerate, claimed he had predicted it,"),
 ("Maya stared at her. Then she grinned.","Maya stared at her. Then she grinned, because she loved a flexible plan."),
 ("Every few minutes, it asked a player a question:","At frequent moments, it asked a player a question:"),
 ("“That’s the kind of player I wish I’d been at your age,” he said.","“That’s the kind of player I wish I’d been at your age,” he said. He sounded genuine."),
 ("The Echo tried to deceive us.","The Echo tried to deceive us and hinder our teamwork."),
 ("Tomorrow we would play a game with no prize and no score that mattered. It was the strangest game I could anticipate, and I couldn’t wait.","Tomorrow we would play a game with no prize and no score that mattered. It was the strangest game I could anticipate, but I felt optimistic."),
 ("Lila noticed that the crowd cheered louder","From Lila’s perspective, the crowd cheered louder"),
],
}
for f,reps in P.items():
    s=open(f).read()
    for a,b in reps:
        c=s.count(a)
        if c!=1: print('!!',f,c,a[:60]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
