# Word Power III card data. link and think are copied from the cards; the rest is written for the book.
# s = two book sentences used in tests, c = two Mix-Up clues, k = short key idea, t = wording for tests when the card definition gives the word away
RAW='''
computing device
link: A device follows instructions to solve a task.
think: What program does your phone run? / Is a calculator a computing device? Why?
s: A smartwatch is a computing device because it can run its own programs. / A wooden ruler is not a computing device, because it cannot run a program.
c: I'm one single machine, and I can run a program. Phone, laptop or tablet, that's me! / Give one of me some code and I'll run it. I'm a whole machine, not just a part and not a team!
k: one machine that can run a program
t: a physical machine that can run a program
mix: computing system, computer network, software, application
kw: machine, run, phone, laptop, tablet, physical, instructions, gadget
scen: Ana has a paper notebook and a tablet. Which one is a computing device? Explain how you know.

computing system
link: Devices and software work as a team.
think: What devices are in our classroom system? / What would happen if one part stopped working?
s: The scanners, the main computer and the program at the library work together as one computing system. / The gym's cameras, laptop and scoreboard program form a computing system that runs every game.
c: I'm a team! Devices plus programs, all working on one common job. / One gadget isn't enough for me. Put machines and programs together for one purpose and you get me!
k: devices and programs working as a team
t: a group of devices and programs working together for one purpose
mix: computing device, operating system, hardware, software
kw: group, together, team, programs, purpose, combine, join
scen: At a store, scanners, a cash register and a price program all work together. Explain why this is a computing system and not just one device.

hardware
link: HARDWARE includes the actual machine parts, such as a keyboard, screen, or processor.
think: How is HARDWARE different from SOFTWARE? / What are some pieces of HARDWARE you use at school or at home?
s: You can touch the hardware of a laptop, such as its keys, screen and fan. / When the tablet hit the floor, the hardware cracked, but the apps on it were fine.
c: Knock on me. I'm solid! I'm every part of the computer you can touch. / Drop me and I might crack. Code can't crack, but I can!
k: the parts you can touch
mix: software, application, operating system, data
kw: parts, touch, physical, solid, screen, keyboard, pieces, metal
scen: Leo says his cracked screen is a software problem. Explain why Leo is wrong.

software
link: SOFTWARE is the code or programs that run on a device.
think: How is SOFTWARE different from HARDWARE? / What are some examples of SOFTWARE you use every day?
s: You can't hold software in your hand, because it is made of instructions. / The update changed the software on the phone, but none of the phone's parts were replaced.
c: You can't touch me, but without me the machine just sits there. I'm the instructions! / Every program and app is me. I tell the machine what to do!
k: the programs that tell a computer what to do
mix: hardware, data, computing device, input device
kw: programs, apps, code, instructions, tell, run, games
scen: Sam's laptop turns on, but it has no programs on it. Explain what is missing and why the laptop needs it.

data
link: Computers represent information in forms they can process.
think: What data does a game need? / How can a computer represent a photo?
s: The app collected data about how many steps each player took. / The computer turned the heart-rate data into a graph.
c: I'm scores, names, photos and numbers. I'm the information a computer works with! / I don't give orders and you can't touch me. I'm the facts that get stored and processed!
k: information a computer stores and processes
mix: software, hardware, application, protocol
kw: information, facts, numbers, scores, names, stored, photos, process
scen: A basketball app keeps every player's points and fouls. Explain what the data is and how the app could use it.

input device
link: An input device sends information to a computer.
think: Name two input devices. / Why is a microphone an input device?
s: A microphone is an input device because it sends your voice into the computer. / The keyboard is the input device Maya uses to enter her password.
c: Type it, click it, say it. I carry information INTO the computer! / Keyboard, mouse, microphone: that's my crew. We send stuff in!
k: sends information into the computer
mix: output device, CPU, application, computing device
kw: enter, into, keyboard, mouse, microphone, type, click, send
scen: You want to record your voice for a class project. Which input device would you use, and what does it do?

output device
link: An output device presents computer results.
think: Name two output devices. / Is a speaker an input or output device?
s: The speaker is an output device because it plays sound that comes from the computer. / The printer is the output device that puts the finished report on paper.
c: I show it, play it or print it. I bring results OUT of the computer! / Monitor, speaker, printer: that's my crew. We give you the results!
k: shows or plays what comes out of the computer
mix: input device, CPU, software, computing device
kw: show, screen, monitor, speaker, printer, results, display, sound, present
scen: The game is running, but nobody can see or hear it. Which output devices might be unplugged? Explain.

operating system
link: An OS organizes hardware and running applications.
think: Why do applications need an operating system? / Name an operating system you use.
s: The operating system decides how the running apps share the computer's memory. / Windows is an operating system, and it starts before any other program opens.
c: I'm the manager! Every app, file and part of the machine runs through me. / Windows, Android, iOS: that's me. I start first and run the whole show!
k: the manager of the machine, its apps and its files
t: software that manages the hardware, apps, files and other resources
mix: application, computing system, CPU, hardware
kw: manage, manages, organize, control, apps, files, Windows, boss, runs
scen: Two apps want to use the camera at the same time. Explain how the operating system might help.

application
link: An application helps a user perform a task.
think: What task does your favorite app perform? / How is an app different from an OS?
s: Rosa opened a drawing application to make the team poster. / A calculator is an application that does one kind of job for its user.
c: I'm software with one job for you: draw, chat, write or play. Tap my icon! / I don't run the whole computer. I help you do one task!
k: software that does one job for a user
mix: operating system, hardware, protocol, data
kw: app, task, job, user, perform, helps, purpose, draw, game
scen: Jay wants to edit a video. Explain what kind of application he needs and what task it does.

CPU
link: The CPU follows instructions and makes decisions.
think: What does the CPU do with instructions? / How is a CPU different from a GPU?
s: The CPU carries out millions of program instructions every second. / A faster CPU can finish a program's calculations sooner.
c: I'm the brain chip. I carry out every instruction in the program! / I'm one part inside the computer. I do the math, step after step, super fast!
k: the chip that carries out instructions
t: the part inside a computer that carries out a program's instructions
mix: operating system, input device, server, output device
kw: brain, processor, instructions, chip, executes, calculates, processing, math
scen: A program adds up 1,000 scores. Explain what the CPU does while the program runs.

computer network
link: Connected devices share information.
think: Why connect computers together? / Can a network work without Internet access?
s: Once the twelve laptops were connected, they became a computer network and could trade files. / Two computers joined by a cable already make a small computer network.
c: Hook up some machines so they can trade data. Any size, any place: that's me! / Two devices or two million, it doesn't matter. If they're linked and swapping data, that's me!
k: any group of connected devices that swap data
t: a group of connected devices that exchange data
mix: computing device, World Wide Web, server, operating system
kw: connected, connect, linked, share, group, exchange, together
scen: Four tablets in a room are not connected to each other. Explain what would have to change to make them a computer network.

LAN
link: A local network connects nearby devices.
think: What area does a LAN cover? / Why would a school use a LAN?
s: All the computers inside our one school building are on the same LAN. / The library's LAN covers only the library, not the rest of the city.
c: I stay close to home. One room, one house or one school: that's my whole world! / I connect devices that are near each other. Cities apart? That's not me!
k: a network in one small area
t: a network that connects devices in one small area, such as a classroom
mix: WAN, Internet, ISP, router
kw: local, small, near, nearby, close, classroom, building, area, school
scen: A dentist's office has six computers that share one printer. Explain why this network is a LAN.

WAN
link: A wide-area network connects distant locations.
think: How does a WAN differ from a LAN? / Why might a company need a WAN?
s: The bank uses a WAN to connect its offices in Chicago, Denver and Miami. / A WAN joins networks that are many miles apart.
c: I stretch across cities, states, even countries. One building is too small for me! / Offices far apart? I link them all together!
k: a network that covers a large area
t: a network that connects devices or networks across long distances
mix: LAN, Wi-Fi, access point, switch
kw: wide, far, distant, cities, large, miles, distance, countries, big
scen: A shoe company has stores in five states, and every store shares the same sales records. Explain why it needs a WAN.

router
link: A ROUTER sends data to the right place and connects devices on a network.
think: Why does a home or school network need a ROUTER? / How is a ROUTER like a traffic director for data?
s: The router looks at where each packet is going and passes it on to the next network. / Our home router moves data between our own network and the Internet.
c: I stand between networks and point data down the right path! / I read the address, then pass data from one network to the next!
k: moves data between networks
mix: switch, modem, access point, server
kw: directs, between, sends, path, traffic, connects, right, place, address
scen: A message must go from your home network to your friend's network. Explain what a router does to help.

switch
link: A switch forwards data to devices on a local network.
think: How is a switch different from a router? / Why are switches useful in a LAN?
s: Every desktop in the lab plugs into the switch, which passes data from one to another inside the same LAN. / The switch sent the file from one classroom computer to the next without leaving the local network.
c: Plug your cables into me. I pass data between devices inside one local network! / I never leave the building. I hand data from desk to desk on the same LAN!
k: passes data between devices inside one local network
mix: router, modem, ISP, access point
kw: forwards, inside, local, plug, cables, between, same, passes
scen: Ten computers in one lab need to send files to each other. Explain how a switch helps.

modem
link: A modem converts signals for a service connection.
think: Why does a modem convert signals? / How is a modem different from a router?
s: The modem changes the signal from the cable company into one our home network can use. / Without the modem, the provider's signal cannot be turned into data for our house.
c: I'm the translator! I turn your provider's signal into one your network can use, and back again. / Signals come down the cable line and I convert them!
k: converts the provider's signal
mix: router, switch, access point, ISP
kw: converts, convert, signal, signals, changes, translate, translates, turns
scen: The cable company's signal reaches the house, but no device there can use it. Explain what the modem must do.

access point
link: An access point bridges wireless devices to a wired network.
think: What devices use an access point? / Why might a large school need several?
s: The access point on the ceiling lets phones join the school's wired network without a cable. / The new access point gave the back of the gym a strong wireless signal.
c: I hang on the ceiling, and wireless devices join the wired network through me! / No cable on your tablet? Connect to me and I'll bridge you to the wires!
k: lets wireless devices join a wired network
mix: Ethernet, switch, modem, ISP
kw: wireless, join, bridge, connect, wired, ceiling, wifi, signal
scen: Tablets work in the classroom but not in the gym. Explain how adding an access point could fix this.

Ethernet
link: Ethernet is commonly used for wired LAN connections.
think: How is Ethernet different from Wi-Fi? / Why might a lab use wired connections?
s: Owen plugged an Ethernet cable from the laptop into the wall for a steady wired connection. / The lab uses Ethernet, so every computer has a cable.
c: I'm the wired way to join a local network. Click my cable in and go! / No radio waves here. I'm all about the cable!
k: the wired way to connect to a local network
mix: Wi-Fi, access point, modem, World Wide Web
kw: wired, wire, cable, cord, plug, plugged
scen: A gamer wants a steady connection and doesn't mind a cable. Explain why Ethernet is a good choice.

Wi-Fi
link: Wi-Fi sends data wirelessly over local networks.
think: What does Wi-Fi replace in a local network? / Can Wi-Fi exist without an Internet connection?
s: The laptop has no cable, so it joins the school network by Wi-Fi. / Thick walls can weaken a Wi-Fi signal, because it travels through the air.
c: No cable, no problem! I carry your data through the air on a local network. / I ride on radio waves, but I'm not the Internet. I'm just the wireless part near you!
k: the wireless way to connect to a local network
mix: Ethernet, Internet, WAN, modem
kw: wireless, wirelessly, air, radio, without, cable, signal
scen: Mia's phone shows full Wi-Fi bars, but no websites will load. Explain how both can be true.

ISP
link: An ISP provides access to the Internet.
think: What does an ISP provide? / Can two homes use different ISPs?
s: Our family pays an ISP every month for Internet service. / When the ISP had an outage, the whole neighborhood lost its Internet connection.
c: I'm a company, not a gadget. Pay my bill and I bring the Internet to your home! / Moving to a new house? Call me to get online!
k: the company that gets your home online
t: a company or other organization that provides Internet access
mix: modem, router, World Wide Web, server
kw: company, provider, provides, service, pay, access, business, organization
scen: A family moves into a new home and has no way to get online. Explain who they should call and why.

Internet
link: INTERNET means many networks connected together around the world.
think: How do you use the INTERNET in your daily life? / What are some benefits and risks of using the INTERNET?
s: The Internet joins networks from every country into one giant network. / Email, games and video calls all travel over the Internet, even when no webpage is open.
c: I'm the network of networks, all around the world. The web is just one thing that rides on me! / Email rides on me, games ride on me, webpages ride on me. I'm the worldwide connection underneath!
k: the worldwide network of networks
mix: World Wide Web, LAN, Wi-Fi, ISP
kw: worldwide, world, global, networks, connects, everywhere, earth, connected
scen: Tia says the Internet and the World Wide Web are the same thing. Explain why she is wrong.

World Wide Web
link: The Web is a collection of linked resources on the Internet.
think: How does a link connect two webpages? / How is the Web different from the Internet?
s: Clicking from one linked page to another is how people explore the World Wide Web. / The World Wide Web is made of pages, and you need a browser to view them.
c: Click a link, land on a page, click again. I'm all those linked pages! / I'm not the wires. I'm the linked pages you open in a browser!
k: linked pages that you open in a browser
mix: Internet, WAN, computer network, DNS
kw: pages, webpages, websites, linked, links, browser, sites, click
scen: You start on a page about sharks and click links until you reach a page about ships. Explain how the World Wide Web made that possible.

protocol
link: Shared rules help devices understand each other.
think: Why must devices agree on rules? / What could go wrong without a protocol?
s: Both computers follow the same protocol, so each one knows how the other will send its messages. / Without a shared protocol, two devices could not understand each other.
c: I'm the rules everybody agrees on, so devices can understand each other! / I'm not a machine and I'm not a message. I'm the agreement on how to talk!
k: rules that devices agree on
mix: packet, software, domain name, router
kw: rules, agree, agreed, shared, same, understand, communicate, language
scen: One robot sends messages in a way that another robot can't read. Explain how a protocol would help them.

IP
link: IP gives each device an address so data knows where to go.
think: Why does each device need its own IP address? / How is an IP address similar to a home address?
s: IP is the protocol that addresses each packet so it can be sent toward the correct device. / TCP checks that everything arrived, while IP handles the addressing.
c: I'm the protocol that puts an address on every packet, so data heads for the right device! / I handle the addressing. Checking the order is not my job. Ask my partner TCP!
k: the protocol that addresses packets and sends them on
mix: TCP, HTTP, UDP, DNS
kw: address, addresses, addressing, correct, device, sending, rules, delivery, where
scen: A packet leaves your tablet with no address on it. Explain why it can't be delivered and how IP helps.

IP address
link: An IP address helps identify a destination on a network.
think: Why do devices need addresses? / How is an IP address like a mailing address?
s: The laptop's IP address is 192.168.1.10, and packets use that number to find it. / Each packet carries the IP address of the device it is going to.
c: I'm a number like 192.168.1.10, and I tell packets where to go! / Your house has one on the mailbox. Your device's one is made of numbers. That's me!
k: the number that says where a device is on a network
t: a number that identifies a device's connection on a network
mix: domain name, URL, protocol, ISP
kw: number, numbers, identifies, identify, mailing, location, home, address, destination
scen: Two devices on the same network were given the same IP address by mistake. Explain what could go wrong.

DNS
link: DNS means the internet system that matches names to number addresses.
think: Why is DNS helpful when you use the internet? / What would browsing the web be like if you had to remember only IP addresses?
s: You type a website's name, and DNS looks up the matching IP address. / When DNS stopped working, nobody could open a site by name, only by its number.
c: Give me a name and I'll give you the number. I'm the phone book of the Internet! / You remember words, computers want numbers. I look up the match!
k: looks up the number that matches a site's name
mix: domain name, HTTP, IP address, ISP
kw: translates, names, matches, looks, lookup, phone, book, finds, numbers
scen: You type a website's name, but your computer needs a number to reach it. Explain what DNS does next.

domain name
link: A readable name is easier to remember than an IP address.
think: Why are domain names useful? / What service resolves domain names?
s: The school chose the domain name mapleschool.org because it is easy to remember. / A domain name such as example.com is easier for people to use than a long number.
c: I'm example.com. I'm short and easy for people to remember! / I'm only the site's label. No page, no path, no https!
k: a site's easy-to-read name, like example.com
t: an easy-to-read label, such as example.com, for an Internet resource
mix: URL, IP address, DNS, HTTP
kw: name, readable, remember, easy, website, com, words, site
scen: A bakery wants a website that customers will remember. Explain why it needs a domain name and not just an IP address.

URL
link: A URL specifies how and where to access a resource.
think: What parts can a URL contain? / How is a URL different from a domain name?
s: Copy the full URL, from https all the way to the page name, so the link opens the right lesson. / The URL https://example.com/lesson points to one exact page.
c: I'm the whole link, from https:// to the exact page! / A site's name is only one part of me. I tell you how to get there and exactly where the page is!
k: the full address of one page
t: the full web link that tells where a resource is and how to reach it
mix: domain name, IP address, HTTP, World Wide Web
kw: link, full, page, exact, location, where, web, address, resource
scen: Your friend tells you only "it's on example.com," but the site has 500 pages. Explain why the full URL would help more.

HTTP
link: A web browser sends an HTTP request; the server responds with a web page.
think: Why does the web need a common protocol? / How does HTTPS add security to HTTP?
s: Using HTTP, a browser asks for a page and the web server sends it back with no encryption. / A page sent over HTTP is not scrambled, so other people on the network might read it.
c: Browser asks, web server answers. I'm the rules for web pages, with no lock! / I bring you web pages, but I don't scramble a thing. Don't type your password!
k: the rules for web pages, with nothing scrambled
mix: HTTPS, TCP, URL, DNS
kw: rules, browser, server, request, pages, web, transfer, webpage, ask
scen: A browser wants to show a web page that is stored on a server. Explain how HTTP helps them talk.

HTTPS
link: HTTPS protects web communication using TLS.
think: How does HTTPS differ from HTTP? / Why does authentication matter?
s: The bank's page uses HTTPS, so the password you type is encrypted on its way to the server. / The S in HTTPS stands for secure.
c: I bring web pages too, but I scramble them on the way. Look for my lock! / Typing a password on a website? You want me, because I'm the secure one!
k: the rules for web pages, scrambled to keep them private
t: the secure version of the rules for web pages, which uses encryption
mix: HTTP, DNS, UDP, phishing
kw: secure, safe, encrypted, lock, protects, private, protected, web, secured
scen: You are about to type your password on a web page. Explain why you should check for HTTPS first.

packet
link: A PACKET carries part of a message across the Internet or another network.
think: Why is it useful to break data into PACKETS? / What might happen after the PACKETS arrive at the destination?
s: The photo was split into pieces, and each packet carried one small piece of it. / Every packet has some data and the address it is going to.
c: I'm one small piece of a big message, with an address on me! / Your photo is too big to send whole. Chop it up, and each piece is one of me!
k: one small piece of a message
mix: protocol, routing, bandwidth, router
kw: piece, small, part, split, message, broken, chunk, pieces
scen: You send a large photo to a friend. Explain how packets help it travel.

packet switching
link: A message is split into packets that can take different routes.
think: Why can packets take different routes? / What happens when packets arrive out of order?
s: With packet switching, a message is split up, and its pieces may take different routes and arrive out of order. / Because of packet switching, one broken path does not stop the whole message.
c: Split it, send the pieces down different roads, put it back together. That's my whole method! / I'm not one piece. I'm the whole way of sending pieces along different paths!
k: sending a message as pieces that can take different paths
t: splitting data into small pieces that can travel along different routes
mix: routing, packet loss, TCP, parallel computing
kw: split, pieces, different, paths, routes, separate, broken, reassembled
scen: Six friends going to the same game take different roads, and they meet up at the door. Explain how this is like packet switching.

routing
link: Routing selects paths between networks.
think: What happens when a route fails? / Why might packets use different paths?
s: Routing is how the network chooses a path for each packet. / When a cable was cut, routing found another way for the data to go.
c: Left, right or straight ahead? I'm the choosing of the path! / A road is blocked? I'm the job of finding another way through the networks!
k: choosing the path that data takes
mix: router, packet, throughput, switch
kw: path, paths, choosing, choose, finding, find, route, way, direction, determining
scen: The usual path between two cities' networks is broken. Explain how routing can still get a message through.

TCP
link: TCP checks that data packets arrive completely and in the right order.
think: Why is it important for data to arrive in the correct order? / How does TCP help make internet communication more reliable?
s: TCP asks for any missing packet again, so the whole file arrives in order. / An essay must arrive with no missing words, so TCP is the right choice for sending it.
c: Did it all arrive? Is it in order? If a packet is missing, I ask for it again! / I'd rather be right than fast. I check every packet!
k: checks that everything arrives, in order
mix: UDP, IP, HTTP, latency
kw: reliable, reliably, order, checks, check, complete, missing, delivered, everything, resend
scen: You email your final essay to your teacher. Explain why TCP is a good way to send it.

UDP
link: UDP sends datagrams without guaranteeing delivery or order.
think: Why might speed matter more than retries? / What does UDP not guarantee?
s: The live game uses UDP, because a late update is useless and nobody waits for lost ones. / UDP sends packets quickly and never checks that they arrived.
c: I throw it and go! No checking, no waiting, no second try. / Live game? Live call? I'm fast, and if a packet is lost, I keep moving!
k: sends fast and does not check
t: rules for sending data fast, with no promise that it arrives or stays in order
mix: TCP, HTTPS, IP, redundancy
kw: fast, quick, quickly, without, guarantee, checking, live, speed, lost
scen: In a live game, one update about a player's position gets lost. Explain why the game keeps going and does not ask for it again.

bandwidth
link: BANDWIDTH tells how much data can move through a connection at once.
think: How can low BANDWIDTH affect streaming or video calls? / Why is BANDWIDTH important when many people use the same network?
s: The company says our line has a bandwidth of up to 100 megabits per second. / Think of bandwidth as the width of a pipe: a wider pipe can carry more each second.
c: I'm the size of the pipe. I'm the MOST data that could fit through each second! / I'm the limit on the box: "up to 100 megabits per second." What you really get is someone else's job!
k: the most data a connection can carry each second
mix: latency, throughput, packet loss, speedup
kw: amount, much, most, maximum, capacity, pipe, carry, second, limit
scen: One person can stream a movie at home, but when five people stream, every movie freezes. Explain what bandwidth has to do with it.

latency
link: LATENCY is the wait time between an action and the response.
think: How can high LATENCY affect online games or video calls? / What is the difference between LATENCY and BANDWIDTH?
s: The satellite call had high latency, so every answer came back a second late. / Gamers want low latency so that a button press shows up right away.
c: You press the button. You wait. That wait is me! / I'm not how much data. I'm how long before it gets there!
k: the delay before data arrives
mix: bandwidth, throughput, speedup, network congestion
kw: delay, wait, waiting, lag, late, slow, before, response
scen: On a video call, your friend's answers always come two seconds late, but the picture is perfect. Explain what latency has to do with it.

throughput
link: Throughput measures the data actually delivered per unit of time.
think: How does throughput differ from bandwidth? / What can reduce throughput?
s: The plan allows 100 megabits per second, but the throughput we measured was only 40. / Heavy traffic lowered the throughput, so less data really got through each second.
c: Forget what the box promised. I'm what you ACTUALLY get each second! / Test your connection and read the real number. That's me, not the limit!
k: the data that really gets through each second
mix: bandwidth, latency, packet, scalability
kw: actual, actually, real, really, delivered, transferred, measured, second, gets
scen: The box says "up to 100 megabits per second," but a test shows 30. Explain which number is the throughput.

packet loss
link: Some sent packets never reach their destination.
think: What might cause packet loss? / How can reliable protocols recover lost data?
s: Because of packet loss, 5 of the 100 pieces that were sent never arrived. / The voice on the call kept cutting out, and the cause was packet loss: some pieces never got there.
c: You sent ten pieces and eight showed up. The two missing? That's me! / I'm not a delay. I'm when pieces never arrive at all!
k: when pieces of data never arrive
t: when pieces of sent data never reach their destination
mix: latency, network congestion, malware, routing
kw: missing, never, lost, arrive, fail, disappear, dropped, gone
scen: During a video call, some words disappear completely. Explain how packet loss could cause this.

network congestion
link: Too much traffic can crowd a network connection.
think: Why can traffic slow a network? / How might congestion be reduced?
s: When 300 students streamed video at once, the network congestion slowed everyone down. / Like a crowded road at rush hour, network congestion happens when there is too much traffic.
c: Too many cars, one road. Too much data, one line. That slowdown is me! / Everybody downloads at noon and it all crawls. I'm the traffic jam!
k: a slowdown from too much traffic
t: slower performance caused by too much traffic
mix: bandwidth, packet loss, malware, scalability
kw: traffic, crowded, busy, jam, slow, slower, many, full, crowd
scen: The school network is quick at 7 a.m. and slow at noon, when everyone is online. Explain why.

redundancy
link: Having a spare copy or another way for a system to work.
think: Give an example of REDUNDANCY in daily life or technology. / Why does REDUNDANCY make a system more reliable?
s: The network has redundancy, because there is more than one path between any two offices. / Keeping a second, duplicate server is an example of redundancy.
c: I'm the spare. An extra copy, an extra path, just in case! / Two flashlights in the bag when you need only one? That's me!
k: having extra parts or paths as a backup
mix: fault tolerance, scalability, speedup, distributed computing
kw: extra, backup, spare, duplicate, copy, second, copies, more
scen: A hospital has two power generators, but it needs only one. Explain how this shows redundancy.

fault tolerance
link: Handling problems without the whole system stopping.
think: How is FAULT TOLERANCE different from REDUNDANCY? / Why is FAULT TOLERANCE important for hospitals or airlines?
s: One server failed and the site stayed up, which shows the site has fault tolerance. / Fault tolerance means that a system keeps running even after one of its parts breaks.
c: Break one of my parts. Go ahead. I keep right on working! / I'm not the spare part. I'm the power to keep going when something fails!
k: the system keeps working when a part fails
mix: redundancy, scalability, authentication, encryption
kw: keep, keeps, working, fails, breaks, still, running, survive, continue
scen: One cable in a city's network is cut, but everyone stays online. Explain how this shows fault tolerance.

scalability
link: A scalable system grows without losing its usefulness.
think: Why might a website need more servers? / How could a school network grow?
s: The app went from 100 users to 100,000 and still ran well, thanks to its scalability. / A system with good scalability can handle growth by adding more servers.
c: Ten users today, a million tomorrow? Bring it. I can grow! / I'm not about getting faster. I'm about handling more and more people!
k: being able to grow and handle more
mix: fault tolerance, speedup, redundancy, bandwidth
kw: grow, growth, growing, more, bigger, users, expand, handle, larger
scen: A small game suddenly gets a million new players. Explain why its scalability matters.

client
link: A client asks another computer for a service.
think: What does a client request? / What is the server in a web browsing example?
s: Your phone is the client when it asks a website for a page. / The client sends a request and then waits for a reply.
c: I'm the one who asks. "One page, please!" / I'm the customer. I send the request, then I wait!
k: the one that asks for a service
mix: server, router, ISP, protocol
kw: asks, ask, requests, request, wants, customer, needs, browser
scen: You open a music app, and it asks another computer for a song. Explain which one is the client and why.

server
link: A server responds to requests from clients.
think: What service does a server provide? / Can a server also be a program?
s: The server received the request and sent back the page. / Thousands of phones ask the same server for the day's scores, and it answers each one.
c: You ask, I answer. Pages, files, scores: I hand them out all day! / I'm the kitchen, not the customer. Orders come in, and I send the food out!
k: the one that answers requests
mix: client, router, ISP, CPU
kw: provides, answers, responds, gives, sends, service, services, stores, replies
scen: Thirty students open the same lesson page at once. Explain what the server does.

cloud computing
link: Cloud resources are available on demand over a network.
think: Why use remote computing resources? / What depends on network access?
s: With cloud computing, the school rents storage over the Internet and does not buy its own machines. / Cloud computing let Zuri open the project from any computer, because it was stored on machines far away.
c: Don't buy the machine. Borrow mine over the network, whenever you need it! / Storage and power on demand, from machines far away. You just need a connection!
k: using faraway computers on demand over a network
t: using storage and other resources on demand from faraway machines
mix: parallel computing, computing device, LAN, sequential computing
kw: remote, online, storage, rent, demand, faraway, internet, store, borrow, anywhere
scen: Your laptop breaks, but your report is still there when you sign in on a library computer. Explain how cloud computing made that possible.

sequential computing
link: One task finishes before the next task starts.
think: Why must some steps happen in order? / Name a task with three sequential steps.
s: In sequential computing, step 2 can't start until step 1 is finished. / The old program used sequential computing, so it checked the videos one at a time.
c: One at a time, please. Finish the first job, then start the next! / I'm a single-file line. Nobody cuts!
k: one task after another
t: carrying out tasks one after another
mix: parallel computing, distributed computing, cloud computing, packet switching
kw: one, order, after, next, step, steps, line, turn, single, finish
scen: One cook makes a salad, then soup, then bread. Explain how this is like sequential computing.

parallel computing
link: Independent tasks can run at the same time.
think: When can tasks run at the same time? / Why is parallel computing sometimes faster?
s: With parallel computing, the four cores in one computer each work on a part at the same time. / Parallel computing split the photo in two, and both halves were processed at the same moment inside one laptop.
c: Four cores, four jobs, all at the SAME time, even inside one computer! / Why wait in line? Run the tasks side by side!
k: many tasks at the same time
t: doing several tasks at the same time
mix: sequential computing, cloud computing, routing, computing device
kw: same, time, once, multiple, together, simultaneously, several, side, cores
scen: Three cooks in one kitchen make salad, soup and bread at the same time. Explain how this is like parallel computing.

distributed computing
link: Different computers work together on one larger job.
think: How is work divided among computers? / How does this differ from one multicore CPU?
s: Thousands of home computers each solved a small part of the problem, which is distributed computing. / The job was too big for one machine, so distributed computing spread it across twenty laptops.
c: One job, MANY separate computers. We split it up over the network! / Too big for a single machine? Send a piece to every computer on the team!
k: many separate computers sharing one job
t: using several computers together to finish one job
mix: sequential computing, computing device, CPU, client
kw: many, computers, share, split, several, machines, divide, spread, separate, together
scen: Scientists ask 5,000 volunteers to let their home computers each study a small piece of space data. Explain why this is distributed computing.

speedup
link: Speedup compares original time with improved time.
think: How do you calculate speedup? / What does a speedup of 2 mean?
s: The job took 60 seconds before and 20 seconds now, so the speedup is 3. / To find the speedup, divide the old time by the new time.
c: Old time divided by new time. Went from 12 seconds to 4? I'm 3! / I'm a number, not a speed. I compare the time before with the time after!
k: old time divided by new time
mix: bandwidth, latency, throughput, scalability
kw: divide, divided, compare, compares, times, faster, original, old, new, ratio
scen: One computer takes 30 minutes. Two computers together take 15 minutes. Explain what the speedup is and how you found it.

digital divide
link: Location, income, and other barriers can affect access to technology.
think: How could the digital divide affect schoolwork? / What could a community do to close the gap?
s: Some students have fast home Internet and others have none, and that gap is the digital divide. / Lending laptops to families who have none is one way to shrink the digital divide.
c: I'm the gap between people who can get online and people who can't! / One kid has a laptop and fast Internet. The other has neither. That unfair gap is me!
k: the gap between people with and without access
t: unequal access to devices, reliable Internet and technology skills
mix: network congestion, WAN, ISP, authentication
kw: gap, unequal, access, unfair, some, without, others, afford, equal
scen: Homework is posted only online, but two students have no Internet at home. Explain how this shows the digital divide.

PII
link: Examples include a full name, phone number, or Social Security number.
think: Which personal details should you protect online? / Why could sharing PII create a security risk?
s: Your full name, home address and birth date are PII, so don't post them. / The form asked for PII, such as a phone number and a Social Security number.
c: Your full name, your address, your birthday: I'm the facts that point to YOU! / Don't post me! I'm the details that can tell a stranger exactly who you are!
k: details that can show who a person is
t: information that can be used to tell who a person is
mix: IP, malware, digital certificate, encryption
kw: personal, name, phone, private, identify, who, birthday, details, person
scen: A game asks for your full name, school and birthday to give you a free prize. Explain why you should be careful with your PII.

malware
link: Examples include viruses, worms, Trojan horses, and spyware.
think: How might malware get onto a device? / What steps can reduce the risk of malware?
s: The free download hid malware that spied on every key the user pressed. / A virus is one kind of malware.
c: I'm bad code. I sneak onto your machine to break things or steal data! / Virus, worm, spyware: that's my family. We're programs built to do harm!
k: a program made to do harm
mix: phishing, operating system, packet loss, encryption
kw: harmful, harm, bad, virus, viruses, steal, damage, attack, evil, spyware
scen: After opening a strange download, Eli's laptop is slow and his files are gone. Explain how malware could be the cause.

phishing
link: Phishing often uses convincing fake emails, texts, or websites.
think: What are two warning signs of phishing? / What should you do with a suspicious link?
s: The email pretended to be from the bank and asked for a password, so it was phishing. / Phishing works by fooling a person, often with a fake login page.
c: I don't break in. I trick YOU into handing over the password! / "Your account is locked! Click here!" I'm a fake message with a hook in it!
k: a trick to make you give up a password
mix: malware, authentication, DNS, packet loss
kw: trick, tricks, fake, scam, fool, fooling, pretend, password, lie, steal
scen: A text says you won a phone and must "log in" to claim it. Explain why this could be phishing and what you should do.

encryption
link: Encryption converts readable data into protected ciphertext.
think: Why encrypt private data? / What is ciphertext?
s: Encryption scrambles a message so that anyone who steals it can't read it. / Before the message leaves the phone, encryption turns it into code that looks like nonsense.
c: Readable goes in, scrambled comes out. Good luck reading that! / I lock the message up. My twin unlocks it!
k: scrambling data so others can't read it
mix: decryption, authentication, malware, phishing
kw: scramble, scrambles, scrambling, code, secret, lock, protect, hide, unreadable, hidden
scen: You want to send a secret plan across a network that other people can see. Explain how encryption helps.

decryption
link: Decryption returns protected data to its readable form.
think: What is needed to decrypt data? / How is decryption related to encryption?
s: Decryption turned the scrambled text back into the coach's real message. / With the right key, decryption makes a protected file readable again.
c: Scrambled goes in, readable comes out. Got the key? / My twin locks it. I unlock it and give you the message back!
k: turning scrambled data back into readable data
t: turning scrambled data back into a form people can read
mix: encryption, authentication, routing, phishing
kw: unscramble, unscrambles, unlock, back, readable, read, original, key, decode, restore
scen: Your friend sends you a scrambled message, and you have the key. Explain what happens during decryption.

symmetric encryption
link: One shared secret key locks and unlocks a protected message.
think: What must users keep secret in this system? / What is a challenge when sharing a secret key?
s: Both friends use one shared secret key to lock and unlock their notes, so this is symmetric encryption. / The hard part of symmetric encryption is getting the one secret key to the other person safely.
c: One key does it all. The same secret key locks it AND unlocks it! / You and I share a single secret key. If anyone else gets it, we're in trouble!
k: one shared key locks and unlocks
t: scrambling and unscrambling information with one shared secret key
mix: public key encryption, digital certificate, authentication, HTTPS
kw: same, one, shared, secret, both, single, key
scen: Two friends lock their notes with one secret key that they both have. Explain why this is symmetric encryption and what could go wrong.

public key encryption
link: Anyone can encrypt with the public key; the private key holder can decrypt.
think: Which key is safe to share with everyone? / Why must the private key stay secret?
s: In public key encryption, anyone can lock a message for you, but only your private key opens it. / Public key encryption uses a pair of keys: one to share with everyone and one to keep secret.
c: I use TWO keys. Everybody can have the first one, but only you hold the second! / Take my lock, everyone! Only my secret half can open it!
k: two keys: one to share and one to keep private
t: scrambling with a key that anyone can have, so that only a matching private key can unscramble it
mix: symmetric encryption, digital certificate, authentication, HTTPS
kw: two, pair, private, anyone, share, everyone, different, keys
scen: Nia gives everyone a copy of one key, but she never shares the other. Explain how people can send her secret messages.

authentication
link: Authentication checks who a user or device is.
think: Why verify identity before access? / Name another authentication method.
s: The site used authentication, a password and a code sent by text, to be sure it was really Benji. / Scanning a fingerprint is a form of authentication, because it proves who you are.
c: Who are you? Prove it! Password, fingerprint or code, please. / I'm the guard at the door checking your ID!
k: proving who you are
mix: encryption, phishing, digital certificate, PII
kw: prove, proves, proving, verify, verifying, identity, password, check, who, fingerprint, login
scen: A website asks for your password and then a code from your phone. Explain why it asks for both.

digital certificate
link: A digital certificate helps bind an identity to a public key.
think: What identity can a certificate help verify? / Why does trust in the issuer matter?
s: The browser checked the site's digital certificate to be sure the site was the real one. / A trusted organization gave the website a digital certificate that ties its name to its public key.
c: I'm the ID card for a website. A trusted group signed me! / Is this site the real one? Your browser checks me to find out!
k: an ID card that shows a website is real
t: an electronic ID that helps show who a website belongs to and that it can be trusted
mix: authentication, encryption, domain name, PII
kw: trust, trusted, identity, website, proves, real, signed, verify, proof, card
scen: Your browser warns that a store's digital certificate is not valid. Explain why you should not type in a credit card number.
'''
W={}
for block in RAW.strip().split('\n\n'):
    ls=block.split('\n'); d={'w':ls[0]}
    for l in ls[1:]:
        k,v=l.split(': ',1); d[k]=v
    for k in ('think','s','c'):
        d[k]=[x.strip() for x in d[k].split(' / ')]; assert len(d[k])==2,(ls[0],k,len(d[k]))
    for k in ('mix','kw'): d[k]=[x.strip() for x in d[k].split(',')]
    W[ls[0]]=d
