import json,sys
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
T={t['term'].lower():t for t in json.load(open('/home/user/tap1919/vocabulary/APCSP/apcsp_terms.json'))}
SETS=[('1 Computing systems','computing device,computing system,hardware,software,data,input device,output device,operating system,application,CPU'),
('2 Networks and gear','computer network,LAN,WAN,router,switch,modem,access point,Ethernet,Wi-Fi,ISP'),
('3 The Internet and the Web','Internet,World Wide Web,protocol,IP,IP address,DNS,domain name,URL,HTTP,HTTPS'),
('4 Data on the move','packet,packet switching,routing,TCP,UDP,bandwidth,latency,throughput,packet loss,network congestion'),
('5 Strong and fast systems','redundancy,fault tolerance,scalability,client,server,cloud computing,sequential computing,parallel computing,distributed computing,speedup'),
('6 Safe systems','digital divide,PII,malware,phishing,encryption,decryption,symmetric encryption,public key encryption,authentication,digital certificate')]
BONUS='GPU,RAM,ROM,motherboard,SSD,HDD,peripheral,firmware,WLAN,network topology,MAC address,TCP/IP,DHCP,client-server model,peer-to-peer network,cybersecurity,firewall,authorization,VPN'
# wording read off the card where the card and the repo's word list differ
D={'hardware':'the physical parts of a computer or device that you can touch','software':'the programs and applications that tell a computer what to do',
'internet':'a worldwide network that connects computers and devices','ip':'a system for addressing and sending data to the correct device on a network',
'tcp':'a set of rules that makes sure data is delivered reliably and in the correct order','udp':'User Datagram Protocol; sends data without guaranteeing delivery or order',
'http':'Rules browsers and web servers use to request and transfer web content','dns':'a system that translates website names into IP addresses',
'protocol':'An agreed-upon set of rules for communication','packet':'a small piece of data sent over a network',
'router':'a device that directs data between networks and helps devices connect to the Internet','routing':'Determining paths for data to travel through networks',
'bandwidth':'the amount of data that can be sent over a network in a certain amount of time','latency':'the delay before data begins to move or before a response is received',
'redundancy':'Extra or duplicate parts, data, or systems that provide a backup','fault tolerance':'The ability of a system to keep working even when a part fails',
'scalability':'The ability of a system to accommodate growth','sequential computing':'Executing computational tasks one after another',
'parallel computing':'Performing multiple computational tasks simultaneously','distributed computing':'Using multiple computing devices to accomplish a task',
'speedup':'The ratio of an original execution time to an improved execution time','digital divide':'Unequal access to devices, reliable internet, and digital skills',
'pii':'Personally identifiable information: data that can identify a person','malware':'Software designed to harm systems, steal data, or gain unauthorized access',
'phishing':'A scam that tricks people into sharing passwords or other sensitive data','encryption':'Transforming data into a form that protects it from unauthorized reading',
'symmetric encryption':'Encryption that uses the same secret key to encrypt and decrypt information','public key encryption':'Encryption using a public key and a related private key'}
EX='''computing device|A smartphone is a computing device because it can run apps.
computing system|Our classroom computers and server form a computing system.
hardware|The keyboard and monitor are examples of hardware.
software|The drawing app is software that helps the computer create digital art.
data|A game stores player names and scores as data.
input device|A keyboard sends typed letters to a computer.
output device|A monitor displays the result of a game program.
operating system|Windows manages files and helps applications access hardware.
application|A word processor is an application for writing documents.
cpu|The CPU calculates a player's score during a game.
computer network|The classroom network lets students exchange data.
lan|Our classroom computers share a LAN.
wan|A WAN can connect school campuses in different cities.
router|The router helped send the data to the correct device on the network.
switch|A switch sends a frame to the correct classroom computer.
modem|A cable modem connects a home network to its provider's signal.
access point|A classroom access point lets tablets connect wirelessly.
ethernet|An Ethernet cable connects a desktop to a network switch.
wi-fi|A tablet uses Wi-Fi to access classroom resources.
isp|An Internet provider connects a home network to the Internet.
internet|The Internet lets people share information and communicate across the world.
world wide web|A browser opens websites on the World Wide Web.
protocol|HTTP is a protocol that defines how web requests work.
ip|An IP address helps data find the correct device on a network.
ip address|A router uses the destination IP address to forward a packet.
dns|DNS helps your device find a website by looking up its IP address.
domain name|A domain name lets us visit a website without memorizing its IP.
url|A URL can link directly to a lesson page on a website.
http|The browser used HTTP to request a page from the school website.
https|HTTPS helps protect information entered on a website.
packet|A message is broken into packets before it travels across the Internet.
packet switching|Video data travels in packets that may take different paths.
routing|Routers use routing information to deliver packets.
tcp|TCP helps a message arrive completely and in the right order.
udp|A live game may use UDP for fast updates.
bandwidth|Higher bandwidth lets more data move across a network each second.
latency|High latency caused a delay between the click and the response in the game.
throughput|A download transfers 50 megabits each second in practice.
packet loss|Packet loss can cause a video call to stutter.
network congestion|Many simultaneous downloads can slow a classroom network.
redundancy|The website uses redundancy by keeping a backup server.
fault tolerance|The network has fault tolerance because it keeps running when one server goes down.
scalability|A website adds servers as more students join.
client|A web browser is a client that requests webpages.
server|A classroom server sends lesson files to student devices.
cloud computing|A cloud service stores files on remote servers.
sequential computing|A program loads a file, processes it, then saves the result.
parallel computing|Two CPU cores can process different parts of an image at once.
distributed computing|Several computers share the work of analyzing a large dataset.
speedup|A task that goes from 12 seconds to 4 seconds has a speedup of 3.
digital divide|Limited home internet access is one example of the digital divide.
pii|A student protected their PII instead of posting it publicly.
malware|Malware on the laptop attempted to steal saved information.
phishing|The fake account warning was a phishing attempt to steal a password.
encryption|Encryption protects a message from unauthorized reading.
decryption|The recipient decrypts a message using the appropriate key.
symmetric encryption|Both students used the same secret key to encrypt and decrypt the file.
public key encryption|She encrypted a message with her friend's public key.
authentication|A password can help verify a user's identity.
digital certificate|A browser checks a website's certificate during HTTPS setup.'''
EX=dict(l.split('|') for l in EX.split('\n'))
EK=dict(x.split('=') for x in '''computing device=CSN-1.A.1,computing system=CSN-1.A.2,computer network=CSN-1.A.3,software=IOC-1.F.11,data=CSN-1.C.1,router=CSN-1.A.1,access point=IOC-2.C.4,internet=CSN-1.B.1,world wide web=CSN-1.D.1,protocol=CSN-1.B.3,ip=CSN-1.C.4,http=CSN-1.D.2,packet=CSN-1.C.2,routing=CSN-1.A.6,tcp=CSN-1.C.4,udp=CSN-1.C.4,bandwidth=CSN-1.A.7,redundancy=CSN-1.E.2,fault tolerance=CSN-1.E.5,scalability=CSN-1.B.6,server=CSN-1.A.1,sequential computing=CSN-2.A.1,parallel computing=CSN-2.A.2,distributed computing=CSN-2.A.3,speedup=CSN-2.A.7,digital divide=IOC-1.C.2,pii=IOC-2.A.1,malware=IOC-2.B.9,phishing=IOC-2.C.1,encryption=IOC-2.B.5,decryption=IOC-2.B.5,symmetric encryption=IOC-2.B.5,public key encryption=IOC-2.B.5,authentication=IOC-2.B.1,digital certificate=IOC-2.B.6'''.split(','))
CUT='Leftover words from an older card are cut off inside the picture.'
FIX={'packet loss':'A stray empty box prints beside the "2" under the packets.'}
for k in 'http,redundancy,symmetric encryption,public key encryption,pii,malware,phishing,fault tolerance'.split(','):FIX[k]=CUT
FIX['symmetric encryption']='The speech bubble says "render" where it should say "sender", and its last line is cut off.'
for k in ('redundancy','fault tolerance','digital divide','public key encryption','symmetric encryption'):FIX[k]=(FIX.get(k,'')+' The title runs into the yellow bars.').strip()
def term(w): return T['ip (internet protocol)' if w.lower()=='ip' else w.lower()]
wb=Workbook();H=Font(bold=True,color='FFFFFF');F=PatternFill('solid',fgColor='0B2F5E')
def sheet(ws,head,rows,wid):
    ws.append(head)
    for r in rows: ws.append(r)
    for c in ws[1]: c.font=H;c.fill=F
    for i,x in enumerate(wid,1): ws.column_dimensions[get_column_letter(i)].width=x
    for r in ws.iter_rows():
        for c in r: c.alignment=Alignment(wrap_text=True,vertical='top')
    ws.freeze_panes='C2'
rows=[];n=0
for s,ws_ in SETS:
    ws_=ws_.split(',');assert len(ws_)==10
    for w in ws_:
        n+=1;t=term(w);k=w.lower()
        rows.append((n,w,s,D.get(k,t['definition']).rstrip('.'),EX[k],EK.get(k,'Helper word (not named)'),t['card'],FIX.get(k)))
assert n==60 and len({r[1].lower() for r in rows})==60 and set(EX)=={r[1].lower() for r in rows}
b=BONUS.split(',');assert len(b)==19 and not set(b)&{r[1] for r in rows}
assert set(EK)<={r[1].lower() for r in rows}
ws=wb.active;ws.title='60 words (proposed)'
sheet(ws,('#','Word','Set','Definition (from the card)','Example (from the card)','AP CSP framework','Card file','Card fix needed'),rows,(5,24,24,48,48,18,34,44))
sheet(wb.create_sheet('19 words left out'),('#','Word','Definition (from the card)','Card file'),[(i,w,term(w)['definition'].rstrip('.'),term(w)['card']) for i,w in enumerate(b,1)],(5,26,60,36))
sheet(wb.create_sheet('Notes'),('Topic','Note'),[
('Status','PROPOSED. Waiting for the director. No book or game has been built from it.'),
('Source','Cards and word list in tap1919/vocabulary, APCSP folder, commit e3052e9. Nothing in that repo was changed.'),
('How the 60 were picked','79 cards fit the topic (64 Computing Systems & Networks, 14 security and access, plus "data"). All 35 of those words that the AP CSP framework names are in, then 25 helper words that explain them.'),
('AP CSP framework column','Checked against the College Board framework from 2020-21. Codes show where a word, or a close form of it, is used. The fall 2027 framework was not checked for this list.'),
('Card fixes','%d of the 60 cards have a printing flaw. See the last column.'%sum(1 for r in rows if r[7]))],(26,100))
wb.save(sys.argv[1]);print(len(EK),[ (r[1],r[7]) for r in rows if r[7]])
