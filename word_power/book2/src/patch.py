import re,sys
P = {
'story2_a.py':[
 ("an engineer had rented the old Lighthouse Court as a workshop","an engineer had arranged to acquire the old Lighthouse Court as a summer workshop"),
 ("We need a valid reason they can check.","We need a valid, reliable reason they can check."),
 ("Eli explained his list.","Eli summarized his list."),
 ("“We keep things simple here.","“Our primary rules are simple."),
 ("Each print had a distinct pattern","Each print had a distinct and unique pattern"),
 ("June went from","x"),  # placeholder no-op
],
'story2_b.py':[
 ("a garden of hardy plants grew in wooden boxes","a diverse garden of hardy plants seemed to prosper in wooden boxes"),
 ("“She built the scoreboard to help kids picture different plays,” Eli read.","“Her primary goal was to help kids picture different plays,” Eli read."),
 ("Her math is consistent,","Her math is consistent and reliable,"),
 ("If we wait for the storm to pass, it may grow too powerful to replace.","If we wait for the storm to pass, its power may expand until it is too strong to replace."),
 ("June went from table to table","Everyone found a way to contribute. June went from table to table"),
 ("Letters marched across it:","Vivid letters marched across it:"),
 ("and it told Owen he would be the best player at camp","and it told Owen he could acquire every skill overnight and be the best player at camp"),
 ("The things worth having take time.","The things worth having take time. You have to persist."),
],
'story2_c.py':[
 ("“Owen,” she said, “that was actually useful.”","“Owen,” she said, “you’re more capable than I thought.”"),
 ("Owen got a special job.","Owen got a special way to contribute."),
 ("It became something new:","It became something unique:"),
 ("June said, “Because helping shouldn’t cost anybody anything.”","June said, “Because helping someone should benefit everybody, not cost anybody anything.”"),
 ("The Listener’s light grew warm and white.","The Listener’s light began to expand, warm and white."),
 ("The Listener did not judge any answer.","Every answer was unique, and the Listener did not judge any of them."),
 ("Those records were saved in the Echo.","The Echo managed to retain those records."),
 ("It was a short video, only forty seconds long.","It was a short video, only forty seconds long, but its colors were vivid."),
 ("The storm had been temporary, but none of us would forget it.","The storm had been temporary, but we would retain every memory of it."),
 ("It did not offer bargains.","It did not offer bargains. Its only purpose was to benefit the players."),
 ("The city asked Miriam to write a summary of what had happened over the years. She wrote one page","The city asked Miriam to summarize what had happened over the years. She wrote one page"),
 ("Kids taught it a better one.”","Kids taught it a better one: a team can prosper when everyone has a voice.”"),
 ("the bleachers were packed with families from both towns","the bleachers were packed with a diverse crowd of families from both towns"),
 ("Owen played the whole second half.","Owen, more capable than anyone had expected, played the whole second half."),
 ("Owen might become the best player in the mountains","If Owen kept persisting, he might become the best player in the mountains"),
],
}
for f,reps in P.items():
    s=open(f).read()
    for a,b in reps:
        if b=='x': continue
        c=s.count(a)
        if c!=1: print('!!',f,c,a[:50]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
