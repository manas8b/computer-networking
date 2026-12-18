const table = (head, rows) => `<div class="table-wrap" tabindex="0"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const points = pairs => `<ul>${pairs.map(([h,body])=>`<li><strong>${h}.</strong> ${body}</li>`).join('')}</ul>`;
const example = (title,body)=>`<div class="example">${icon('bulb')}<div><strong>${title}</strong><p>${body}</p></div></div>`;
const ref = (url,title)=>`<a target="_blank" rel="noopener" href="${url}">${title}</a>`;
const topic = (nav, title, html) => ({nav,title,html});
const units = [
{title:'Introduction',icon:'globe',hours:5,weight:10,topics:[
  topic('Computer Networks','What is a Computer Network?',`
    <p>A <strong>computer network</strong> is a group of two or more connected devices that exchange data and share resources. They communicate over wired or wireless links using a common set of rules called <strong>protocols</strong>.</p>
    ${packetDiagram()}
    <h3>Uses of computer networks</h3>
    ${points([
      ['Resource sharing','Students in a computer lab can send documents to one network printer. The printer accepts jobs from several devices through the same network.'],
      ['Communication','Email, messaging and video calls carry text, sound or images between people. A call needs low delay, while an email can wait for delivery.'],
      ['File sharing and collaboration','A shared file server keeps a central copy of a project. Users with permission can open it from different computers.'],
      ['Remote access','A student at home can use a browser to reach the college portal, submit work and check the result.']
    ])}
    <h3>What happens when you open a page?</h3>
    <p>Your laptop sends a web request in one or more <strong>packets</strong>. Each IP packet carries a destination address. A Wi-Fi access point connects the laptop to the local network, and a router forwards traffic towards other networks. A home Wi-Fi router usually combines both functions. The web server handles the request and sends packets back.</p>
    ${example('Does a network need the Internet?', 'Two lab computers connected to the same switch can share a file even when the college Internet connection is down. The switch forwards local traffic between them.')}
  `),
  topic('Types of Networks','Types of Computer Networks',`
    <p>A <strong>node</strong> is a device on a network. A <strong>link</strong> connects nodes. One way to classify networks is by the area their links cover and who manages them. The boundaries are approximate.</p>
    ${figure('Networks by geographic reach',flow([field('PAN','One person'),field('LAN','One site'),field('MAN','One city'),field('WAN','Many regions')]))}
    ${table(['Type','Scope and operation','Example'],[
      ['Personal Area Network (PAN)','A few devices close to one person communicate over a short link, often using Bluetooth.','A phone and wireless earbuds.'],
      ['Local Area Network (LAN)','One organisation usually controls the switches and Wi-Fi access points across a room, building or campus.','A college lab with a local file server.'],
      ['Metropolitan Area Network (MAN)','A city-wide network connects separate LANs, often using high-capacity fibre.','A municipal network joining public libraries.'],
      ['Wide Area Network (WAN)','Routers connect distant sites over long-haul links, often leased from carriers.','A bank connects branches across India.']
    ])}
    <h3>Internetworks</h3>
    <p>An internetwork joins independent networks through routers. One part might use Wi-Fi and another Ethernet. They can still exchange IP packets because the router removes the incoming link frame, reads the IP destination and creates a new frame for the outgoing link. The worldwide Internet is the largest example.</p>
  `),
  topic('Internet Architecture','From ARPANET to the Internet',`
    <p>Early telephone systems reserved a path for each call. Researchers explored <strong>packet switching</strong> so several computers could share a line, taking turns as packets arrived. This suited computer traffic, which often comes in bursts.</p>
    ${points([
      ['1969 · ARPANET','The Advanced Research Projects Agency Network linked four host computers by the end of the year. It demonstrated packet communication between research sites.'],
      ['1983 · TCP/IP','ARPANET adopted TCP/IP on 1 January. A shared Internet Protocol allowed different underlying networks to carry packets between them. See the '+ref('https://www.internetsociety.org/internet/history-internet/brief-history-internet/','Internet Society history')+'.'],
      ['1986 · NSFNET','The US National Science Foundation connected researchers with supercomputer centres. Its high-capacity backbone linked regional networks and expanded academic access. See the '+ref('https://www.nsf.gov/impacts/internet','NSF account')+'.']
    ])}
    <h3>Internet architecture</h3>
    ${figure('One possible path to a college website',flow([field('Edge','Your phone'),field('Access','Wi-Fi and ISP'),field('Core','Transit routers'),field('Edge','Web server')]))}
    <p>The <strong>edge</strong> contains hosts that run applications. An <strong>access network</strong> connects a host to its Internet service provider (ISP). In the <strong>core</strong>, routers look up destination prefixes and choose the next link. Providers exchange traffic directly through peering or pay another network for transit.</p>
    <p>A packet can cross networks with different owners. Each router makes a local forwarding decision, so the reply can take a different path. A nearby cached copy of a web page can shorten the journey.</p>
  `),
  topic('Protocol Layering','Protocol Layering',`
    <p>Layering divides communication into smaller jobs. A browser asks the transport layer to carry bytes. The transport layer uses IP to reach the remote host. IP relies on each local link to carry the packet to the next device.</p>
    <h3>Encapsulation and decapsulation</h3>
    <p>On the sending side, each layer treats the unit above it as payload. It adds control information such as addresses or sequence numbers. A link protocol can also add a trailer. On receipt, the layers examine and remove the corresponding information in reverse order.</p>
    ${figure('Encapsulation of a web request over TCP',`<div class="stack">${blockRow([['Data',0,3]],'Message')+blockRow([['TCP',1],['Data',0,3]],'Segment')+blockRow([['IP',2],['TCP',1],['Data',0,3]],'Packet')+blockRow([['Link',3],['IP',2],['TCP',1],['Data',0,3],['FCS',3]],'Frame')}</div>`)}
    <p>A frame check sequence (FCS) helps detect corruption on one link. At a router, the old frame ends. The router forwards the IP packet inside a new frame. The TCP endpoints remain the original hosts in this example.</p>
    ${example('Why layers help','When you move a laptop from Ethernet to Wi-Fi, the frame format and the physical signal change. The browser can still use the same HTTP request format.')}
  `),
  topic('Network Services','Services, Protocols and Primitives',`
    <p>A <strong>service</strong> describes what one layer offers the layer above. A <strong>protocol</strong> specifies the messages, ordering and actions that peer entities use to deliver it. A <strong>primitive</strong> is an operation at the local interface that requests a service or reports an event.</p>
    ${table(['Property','Connection-oriented service','Connectionless service'],[
      ['Setup','Establishes shared state before exchanging normal data.','Each datagram can be sent independently.'],
      ['Delivery','Depends on the protocol. TCP provides a reliable, ordered byte stream.','IP and UDP provide best-effort delivery. Loss, reordering and duplicates are possible.'],
      ['State','The endpoints track the connection until release.','No connection state is required for individual datagrams.'],
      ['Use','A file transfer must preserve all bytes in order.','A short name lookup can use one request and one reply.']
    ])}
    <h3>Typical service primitives</h3>
    <p>A server uses <code>LISTEN</code> to wait for incoming requests. A client issues <code>CONNECT</code>, and the server accepts the connection. Both sides can then use <code>SEND</code> and <code>RECEIVE</code>. When finished, they request <code>DISCONNECT</code>. The names vary by interface.</p>
    <p>In a formal service model, the caller makes a <strong>request</strong>, the peer receives an <strong>indication</strong>, the peer gives a <strong>response</strong> and the caller gets a <strong>confirmation</strong>. These local events may require several protocol messages on the wire.</p>
  `),
  topic('OSI & TCP/IP Models','OSI and TCP/IP Reference Models',`
    <p>The Open Systems Interconnection (OSI) reference model separates networking into seven layers. The four-layer TCP/IP model groups some of those functions together. The mapping below is approximate because the models draw their boundaries differently.</p>
    ${models()}
    ${table(['OSI layer','Main question','Function and example'],[
      ['7 · Application','What does the user program need?','Defines operations such as an HTTP request for a page or a DNS query.'],
      ['6 · Presentation','How should the data be represented?','Handles encoding, compression and encryption so both ends can interpret the data.'],
      ['5 · Session','How is the dialogue managed?','Coordinates exchanges, session recovery and checkpoints.'],
      ['4 · Transport','Which process should receive it?','Uses ports and can provide sequencing, retransmission and flow control. Examples include TCP and UDP.'],
      ['3 · Network','Which network leads to the host?','Uses logical addresses and routes IP packets between networks.'],
      ['2 · Data link','How does it cross one link?','Places packets in frames, uses local addresses and detects transmission errors.'],
      ['1 · Physical','How are bits represented?','Defines electrical, optical or radio signals and their timing.']
    ])}
    <p>TCP/IP applications handle most session and presentation work themselves or through libraries. The Internet layer carries IP packets, and the link layer covers local delivery. Some textbooks split the link layer into data link and physical layers to teach a five-layer model.</p>
  `)
]},
{title:'Physical Layer',icon:'signal',hours:7,weight:15,topics:[
  topic('Guided Media','Guided Transmission Media',`
    <p>The <strong>physical layer</strong> carries bits as signals. A guided medium confines the signal to a physical path. The choice of path affects data rate, usable distance, interference and installation cost.</p>
    ${cables()}
    ${points([
      ['Twisted pair','Two insulated copper wires carry a differential signal. Twisting repeatedly swaps their positions, so nearby interference tends to affect them similarly and the receiver can cancel much of it. Ethernet commonly uses several pairs.'],
      ['Coaxial cable','A central conductor is surrounded by insulation, a conducting shield and an outer jacket. The shield limits interference. Cable television and broadband systems can divide the available frequencies among channels.'],
      ['Optical fibre','A transmitter sends light into a glass or plastic core. The lower refractive index of the cladding helps confine the light by total internal reflection. Single-mode fibre limits the spreading of pulses over long links. Multimode fibre allows several paths and is common over shorter distances.']
    ])}
    <h3>Persistent storage as a transport medium</h3>
    <p>Data on a disk or tape remains available after power is removed. Physically carrying a drive can move a large archive at a high average bit rate, although the first byte arrives only when the drive does. This makes it useful for bulk transfers and unsuitable for an interactive call.</p>
    ${example('Calculate the effective bit rate','Moving 1 TB in 8 hours transfers 8 × 10¹² bits in 28,800 seconds. The average is about 278 Mbit/s, ignoring the time to write and read the drive. Here 1 TB means 10¹² bytes.')}
  `),
  topic('Wireless Transmission','Wireless Transmission and the Spectrum',`
    <p>Wireless systems radiate electromagnetic waves through space. Frequency <em>f</em> is the number of cycles per second, and wavelength <em>λ</em> is the length of one cycle. In free space, <strong>λ = c / f</strong>, where <em>c</em> is approximately 3 × 10⁸ metres per second.</p>
    ${figure('Increasing frequency and decreasing wavelength',flow([field('Radio','Broadcast'),field('Microwave','Dish links'),field('Infrared','Remote control'),field('Visible light','Optical link')]))}
    <p>Microwaves are part of the radio spectrum. They are often discussed separately because of how engineers direct them. The diagram shows the relative order of these examples, with lower-frequency radio on the left.</p>
    ${table(['Method','Propagation','Practical consequence'],[
      ['Radio transmission','An antenna can radiate in many directions. Some frequencies penetrate walls or bend around obstacles.','Useful for mobile users. Interference and reflections can weaken reception.'],
      ['Microwave transmission','Directional antennas focus energy towards a receiver. Long terrestrial links generally need clear line of sight.','A dish can link two rooftops. Obstructions and rain at high frequencies can reduce strength.'],
      ['Infrared transmission','Short-range light travels directly or reflects within a room. Opaque walls usually stop it.','Adjacent rooms can reuse a channel. Covering a remote transmitter may break the link.'],
      ['Light transmission','A laser or LED can send an optical signal through free space. A narrow beam needs accurate alignment.','Buildings can exchange data without a cable. Fog or movement can disrupt the beam.']
    ])}
    ${example('Find the wavelength','For a 2.4 GHz radio signal, divide 3 × 10⁸ by 2.4 × 10⁹. The free-space wavelength is 0.125 m, or 12.5 cm.')}
  `),
  topic('Digital Modulation','Digital Modulation',`
    <p>The sender maps bits to signal states. A <strong>symbol</strong> is one selected state during a signalling interval. A baseband link may use voltage levels directly. A passband link changes the amplitude, frequency or phase of a carrier wave.</p>
    ${modes()}
    ${points([
      ['Amplitude shift keying (ASK)','A larger wave represents 1 and a smaller wave represents 0 in this example. A change in received strength can confuse the decision.'],
      ['Frequency shift keying (FSK)','The transmitter uses different frequencies. More cycles fit inside the interval for 1 in the diagram.'],
      ['Phase shift keying (PSK)','Binary PSK uses two phases separated by half a cycle. The wave starts in opposite directions for 0 and 1.'],
      ['Quadrature amplitude modulation (QAM)','Combining amplitude and phase creates many distinguishable signal points. More points allow more bits per symbol but require a cleaner signal to distinguish neighbouring points.']
    ])}
    ${example('Baud and bit rate','A 16-QAM constellation has 16 possible states, so each symbol represents log₂(16) = 4 bits. At 2,000 symbols per second (baud), the raw rate is 8,000 bit/s before coding and overhead.')}
  `),
  topic('Multiplexing','Multiplexing',`
    <p>A multiplexer combines several streams on one link. A demultiplexer at the other end separates them. The receiver must know which part of the shared signal belongs to each stream.</p>
    ${figure('Three streams sharing a link by time or frequency',`<div class="mux">${blockRow([['A',0],['B',1],['C',2],['A',0],['B',1],['C',2]],'Time slots')+blockRow([['Band A',0],['Band B',1],['Band C',2]],'Frequency bands')}</div>`)}
    ${points([
      ['Frequency division (FDM)','Streams transmit simultaneously in different frequency bands. Guard bands reduce interference between neighbouring channels.'],
      ['Time division (TDM)','Streams take turns in repeating slots. Synchronous TDM reserves a slot even for a silent source. Statistical TDM instead assigns capacity to active sources and identifies their data.'],
      ['Wavelength division (WDM)','Different optical wavelengths carry separate channels through the same fibre. Filters separate the wavelengths at the receiver.']
    ])}
    ${example('A TDM calculation','Four 64 kbit/s inputs need at least 256 kbit/s in total. If a frame holds 8 bits from each input plus one framing bit, 8,000 frames per second require 33 × 8,000 = 264 kbit/s.')}
  `),
  topic('PSTN & Switching','The Telephone Network and Switching',`
    <p>The traditional <strong>Public Switched Telephone Network (PSTN)</strong> connects subscribers through local exchanges and high-capacity trunks. A local loop runs from the subscriber to an exchange. Switches choose a path, and trunks carry many calls between exchanges.</p>
    ${figure('A simplified circuit-switched telephone call',flow([field('Caller','Local loop'),field('Exchange A','Switch'),field('Exchange B','Trunk endpoint'),field('Receiver','Local loop')]))}
    <p>In a classic digital telephone system, pulse code modulation samples voice 8,000 times a second and represents each sample with 8 bits. That gives one 64 kbit/s voice channel. Multiple voice channels can share a trunk through time division.</p>
    ${table(['Switching method','What the network does','Effect'],[
      ['Circuit switching','Sets up a path, reserves capacity for the call and frees it on release.','Predictable capacity while connected. Silence leaves reserved capacity idle.'],
      ['Message switching','Stores a complete message at each switch before forwarding it.','Needs enough storage for whole messages. A long message can delay later messages.'],
      ['Packet switching','Divides data into packets and shares outgoing links among them. Routers queue packets when a link is busy.','Efficient for bursts. Queueing creates variable delay and full queues can drop packets.']
    ])}
  `)
]},
{title:'Data Link Layer',icon:'link',hours:13,weight:30,topics:[
  topic('Link Design & Framing','Data Link Layer Design Issues',`
    <p>The <strong>data link layer</strong> transfers a network-layer packet across one link. It groups the bits from the physical layer into <strong>frames</strong> so a receiver can recognise the beginning, end and intended recipient of each transfer.</p>
    ${figure('The parts of a typical link frame',blockRow([['Destination',0,1.85],['Source',0,1.25],['Type',2],['Payload',1,2.25],['FCS',3]]))}
    ${points([
      ['Framing','A length field can specify how many bytes follow. A delimiter can instead mark the boundary. If the delimiter occurs inside the payload, the sender escapes it so the receiver treats it as data.'],
      ['Addressing','On a shared LAN, a destination MAC address identifies the receiving interface or group. A switch learns which source addresses appear on which ports and forwards frames accordingly.'],
      ['Error control','A damaged frame can be discarded. A protocol that promises reliable link delivery also needs acknowledgements, retransmissions and duplicate detection.'],
      ['Flow control','A fast sender can exhaust a slower receiver’s buffers. Limiting the number of unacknowledged frames gives the receiver time to process them.'],
      ['Service to the network layer','A link can provide unacknowledged connectionless delivery, acknowledge each independent frame, or maintain connection state to deliver a sequence of frames.']
    ])}
    ${example('Bit stuffing','In a protocol with the flag 01111110, the sender inserts a 0 after five consecutive 1s in the data. A payload of 01111110 becomes 011111010. Removing the inserted bit restores the original payload.')}
  `),
  topic('Error Detection & Correction','Error Detection and Correction',`
    <p>Noise may flip one bit or corrupt a burst of bits. <strong>Redundancy</strong> gives the receiver extra information to test whether the received pattern is valid. Detecting an error and locating it require different amounts of information.</p>
    ${table(['Method','How it works','What to remember'],[
      ['Parity bit','Choose one extra bit to make the total number of 1s even or odd.','A single flip changes parity. Any even number of flips can escape detection.'],
      ['Checksum','Add fixed-size words using a defined arithmetic rule and transmit a check value. The receiver recomputes the check.','Two changes can cancel in the sum, so an accepted check cannot prove the message is intact.'],
      ['Cyclic redundancy check (CRC)','Append zeros and use modulo-2 division by a generator bit pattern. Transmit the remainder in the check field.','The receiver divides the full codeword. A nonzero remainder reveals corruption. CRCs are particularly useful for burst errors.'],
      ['Hamming code','Place parity checks at positions 1, 2, 4, 8 and so on. Each check covers positions with a particular binary digit set.','Under the single-error assumption, the failed checks form a syndrome that gives the position to flip.']
    ])}
    <h3>A short CRC calculation</h3>
    <p>With data <code>1101</code> and generator <code>1011</code>, append three zeros because the generator has degree three. XOR each aligned copy of the generator with the current leading 1. The successive patterns are <code>1101000 → 0110000 → 0011100 → 0001010 → 0000001</code>. The remainder is <code>001</code>, so the transmitted codeword is <code>1101001</code>.</p>
    ${example('Correcting one bit','In a seven-bit Hamming code, suppose checks 1 and 4 fail while check 2 passes. The syndrome is 101 in binary, or 5. Flip position 5 to repair a single-bit error. A code with minimum Hamming distance d can detect up to d − 1 errors or correct up to floor((d − 1) / 2).')}
  `),
  topic('Simplex Protocols & ARQ','Simplex Protocols and ARQ',`
    <p>A simplex data model sends application data in one direction. Control messages can still travel back on a return channel in the acknowledged versions. Begin with ideal conditions, then remove each assumption to see why the protocol changes.</p>
    ${points([
      ['Utopia','Assume an error-free link and a receiver that is always ready. The sender continually takes packets, makes frames and sends them. No feedback is needed under these assumptions.'],
      ['Stop-and-wait','Keep the link error-free but allow the receiver to be slow. Send one frame and wait for an acknowledgement (ACK) before sending another. This limits outstanding work to one frame.'],
      ['Automatic Repeat reQuest (ARQ)','Allow loss or corruption. Start a timer when sending. If a valid ACK fails to arrive before timeout, send the frame again. A sequence number lets the receiver recognise a repeated frame.']
    ])}
    ${sequence('How a lost acknowledgement is handled','Sender','Receiver',[
      ['Frame 0','out'],['ACK 0 lost','back lost'],['Timeout · frame 0 again','out'],['ACK 0','back'],['Frame 1','out']
    ],['The receiver delivers frame 0 and sends an ACK.','The ACK is lost, so the sender keeps a copy of frame 0.','The receiver recognises the repeated 0 and skips the second delivery.','A second ACK reaches the sender.','The sender changes the sequence bit and transmits frame 1.'],'arq')}
    <p>Here ACK 0 means “frame 0 received”. Some protocols instead acknowledge the next expected number. The sender and receiver must agree on a convention.</p>
    ${example('Why waiting wastes capacity','A 1,000-bit frame on a 1 Mbit/s link takes 1 ms to transmit. If the additional round-trip delay is 9 ms and the ACK takes negligible time to send, the sender is busy for only 1 / (1 + 9) = 10% of the cycle.')}
  `),
  topic('Sliding Windows','Piggybacking and Sliding Windows',`
    <p>When both stations have data to send, <strong>piggybacking</strong> puts an acknowledgement in the next outgoing data frame. This saves the overhead of a separate frame. A short ACK timer ensures a station still replies when it has no data to send.</p>
    <p>A <strong>sliding window</strong> is the range of sequence numbers currently allowed. A sender with a window of four can send 0, 1, 2 and 3 before waiting. When 0 and 1 are acknowledged, the range moves to 2 through 5. A one-bit sliding window protocol uses a window of one and alternates sequence numbers 0 and 1.</p>
    ${retransmission()}
    ${table(['Property','Go-Back-N','Selective Repeat'],[
      ['Receiver','Accepts only the next expected frame. Later frames arriving across a gap are discarded.','Buffers valid out-of-order frames within its receive window.'],
      ['Acknowledgement','A cumulative ACK covers a continuous run of frames.','The receiver reports individual frames or received ranges.'],
      ['Recovery','When the oldest missing frame times out, resend it and all later outstanding frames.','Resend only the missing or timed-out frames. Deliver buffered data in order when the gap closes.'],
      ['Trade-off','Simpler receiver, potentially many repeated transmissions.','Saves capacity on noisy links, but needs buffering and more state.']
    ])}
    ${example('Choosing a window size','With 3 sequence bits there are 8 numbers, 0 to 7. In standard Go-Back-N the maximum sender window is 7. For Selective Repeat with equal sender and receiver windows, use at most 4 so that old and new windows cannot overlap when numbers wrap around.')}
  `),
  topic('MAC & Channel Access','Medium Access Control and Channel Allocation',`
    <p>The <strong>MAC sublayer</strong> decides which station may transmit over a shared medium. If two transmissions overlap at a receiver, they may collide. A fixed allocation gives each user a frequency band or time slot, but silent users leave capacity idle. Dynamic allocation assigns turns as demand changes.</p>
    <h3>Pure and slotted ALOHA</h3>
    <p>In pure ALOHA, send whenever a frame is ready. After a missing ACK, wait a random time and try again. With equal frame duration T, another frame starting up to T before or T after the start can overlap. Slotted ALOHA restricts starts to slot boundaries, reducing this vulnerable interval from 2T to T.</p>
    ${figure('A collision in slotted ALOHA',`<div class="aloha">${blockRow([['A',0],['–',3],['A',0],['–',3]],'Station A')+blockRow([['–',3],['B',1],['B',1],['–',3]],'Station B')+blockRow([['A',0],['B',1],['Collision','Loss'],['Idle',3]],'Channel')}</div>`)}
    <p>Under the ideal Poisson traffic model, throughput for offered load G attempts per frame time is G × e<sup>−2G</sup> for pure ALOHA and G × e<sup>−G</sup> for slotted ALOHA. Their peak useful throughputs are about 18.4% and 36.8%, respectively.</p>
    <h3>Carrier Sense Multiple Access (CSMA)</h3>
    <p>Listen before sending. A collision is still possible because a distant signal takes time to arrive. In <strong>1-persistent</strong> CSMA a station transmits as soon as the medium becomes idle. A <strong>nonpersistent</strong> station waits a random time before checking a busy medium again. A <strong>p-persistent</strong> station uses probability p to transmit in an idle slot and otherwise defers to the next slot.</p>
    <p><strong>CSMA/CD</strong> detects a collision during transmission on shared half-duplex Ethernet. The stations stop, signal the collision and choose a random backoff from a range that grows after repeated collisions. Full-duplex switched Ethernet has separate transmit and receive paths and does not need collision detection.</p>
    <h3>Collision-free protocols</h3>
    <p>With a reservation bitmap, each station gets one control bit to announce whether it wants to send. The announced stations then transmit in order. With token passing, only the holder of a circulating token may send. Both methods trade some control overhead for predictable access.</p>
  `),
  topic('Wireless LAN & 802.11','Wireless LANs and IEEE 802.11',`
    <p>In an infrastructure wireless LAN, stations associate with an <strong>access point (AP)</strong>. One AP and its associated stations form a basic service set (BSS). Several BSSs connected through a distribution system can form an extended service set (ESS), allowing users to move between coverage areas.</p>
    ${figure('Two wireless cells joined by a distribution system',flow([field('Station A','BSS 1'),field('AP 1','Wired uplink'),field('AP 2','Wired uplink'),field('Station B','BSS 2')]))}
    <h3>Protocol stack and physical layer</h3>
    <p>Above the radio, the 802.11 MAC handles framing, association, channel access and link acknowledgements. The physical layer (PHY) selects channels, encodes bits and transmits symbols. Many Wi-Fi systems use OFDM, which divides the data among orthogonal subcarriers. A preamble helps the receiver detect the transmission and synchronise.</p>
    <h3>Why Wi-Fi uses collision avoidance</h3>
    <p>Two hidden stations can each hear the AP but fail to hear each other. Both may believe the medium is idle. A transmitting radio also has difficulty hearing a much weaker competing signal. <strong>CSMA/CA</strong> reduces the chance of a collision by sensing the channel and using a random backoff. The counter freezes while the medium is busy and resumes after the required idle interval.</p>
    ${sequence('An optional RTS/CTS exchange','Station','Access point',[['RTS · request to send','out'],['CTS · clear to send','back'],['Data frame','out'],['ACK','back']])}
    <p>Stations hearing a reservation use the advertised duration to defer access. A missing ACK for an ordinary unicast frame can trigger a retry with a larger backoff range. The optional RTS/CTS exchange can save airtime when long frames would otherwise collide, but it adds overhead for short frames.</p>
    <h3>802.11 frame structure</h3>
    ${figure('A basic three-address 802.11 data frame, in transmission order',`<div class="wifi-header">${[
      ['Control','2 bytes',0],['Duration','2 bytes',0],['Addresses 1–3','18 bytes',0],['Sequence','2 bytes',0],['Body','Variable',1],['FCS','4 bytes',2]
    ].map(([name,len,tone])=>`<div class="block tone${tone}">${field(name,len)}</div>`).join('')}</div>`)}
    ${table(['Field','Purpose in a data frame'],[
      ['Frame control and duration','Identify the frame type, direction and retry state, and describe reserved airtime.'],
      ['Address fields','Identify immediate transmitter and receiver, source, destination or BSS as required by the direction. A fourth address can appear in wireless distribution.'],
      ['Sequence control','Carries sequence and fragment numbers for duplicate handling and reassembly.'],
      ['Optional controls and body','Some frames carry quality-of-service control information. The body carries the payload.'],
      ['FCS','A four-byte CRC checks the MAC header and body for errors.']
    ])}
    <p>Management frames handle tasks such as discovery and association. Control frames include RTS, CTS and ACK. The exact fields depend on the frame type. See the ${ref('https://labs.ece.uw.edu/funlab/802/802.11-1999.pdf#page=49','IEEE 802.11 basic frame format')}.</p>
  `),
  topic('Bluetooth Architecture','Bluetooth Architecture',`
    <p>Bluetooth supports short-range personal networks in the 2.4 GHz band. In a classic Bluetooth <strong>piconet</strong>, a central device coordinates timing and channel access for up to seven active peripherals. They use a common frequency-hopping sequence to spread transmissions across channels.</p>
    ${figure('One Bluetooth Classic piconet',`<div class="piconet"><div class="block tone0">${field('Phone','Central')}</div><div class="branches"><div class="block tone1">Headset</div><div class="block tone1">Keyboard</div><div class="block tone1">Gamepad</div></div></div>`)}
    <p>A device that takes part in different piconets can link them into a <strong>scatternet</strong>. It follows the timing and hopping pattern of whichever piconet it is serving at the time.</p>
    <h3>How the Bluetooth stack carries data</h3>
    ${table(['Component','Role in the stack'],[
      ['Profiles','Define the functions that two devices must support for a particular use. A keyboard, for example, uses a human interface device profile to report key presses.'],
      ['L2CAP','The Logical Link Control and Adaptation Protocol identifies logical channels for different kinds of data and supports segmentation and reassembly.'],
      ['Host Controller Interface (HCI)','Carries commands, events and data between host software and the Bluetooth controller.'],
      ['Link manager and baseband','The link manager negotiates and maintains the link. The baseband handles packet timing, access to slots and link-level delivery.'],
      ['Radio','Converts bits into a radio signal for transmission and converts the received signal back into bits.']
    ])}
    ${example('A Bluetooth keyboard','A key press becomes an input report. The host software places the report on a logical channel, the controller schedules the transmission, and the radio sends it. The receiving device passes the report back up its stack to the operating system.')}
    <p>Bluetooth Low Energy uses its own connection procedures and is common in battery-powered sensors. The seven-active-peripheral limit above describes the ${ref('https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core-61/out/en/br-edr-controller/baseband-specification.html','Classic BR/EDR baseband')}.</p>
  `)
]},
{title:'Network Layer',icon:'route',hours:13,weight:30,topics:[
  topic('Network Layer Design','Network Layer Design Issues',`
    <p>The <strong>network layer</strong> delivers packets across interconnected networks. A link layer handles one hop, while the network layer must support end-to-end addressing and choose a series of hops even when adjacent links use different technologies.</p>
    ${figure('An IP packet crossing three links',flow([field('Host A','Source'),field('Router 1','Next hop'),field('Router 2','Next hop'),field('Host B','Destination')]))}
    ${points([
      ['Store and forward','A router receives a packet, checks the header, looks up an outgoing interface and queues the packet for transmission. Each hop adds processing, queueing, transmission and propagation delay.'],
      ['Routing and forwarding','Routing builds paths using information about the network. Forwarding is the per-packet lookup that selects a next hop. IP routers typically prefer the longest matching destination prefix.'],
      ['Datagram service','Each packet carries a destination and can take an independent path. IP provides best-effort delivery, so higher layers must handle loss or reordering when necessary.'],
      ['Virtual-circuit service','A setup phase installs state along a path. Later packets carry a short identifier that switches use to find the next hop. Failure of a path may require a new setup.']
    ])}
    ${example('Two kinds of address','When sending a packet outside its LAN, a host puts the remote host’s IP address in the packet and the local gateway’s MAC address in the frame. At the next link the router creates a fresh frame.')}
  `),
  topic('Shortest Path & Flooding','The Optimality Principle and Shortest Paths',`
    <p>Represent routers as vertices and links as weighted edges. A cost might describe delay or a configured preference. Under a fixed additive cost, the <strong>optimality principle</strong> says that every subpath of a shortest path is itself shortest between its endpoints. Otherwise we could substitute a cheaper subpath and improve the original route.</p>
    <h3>Dijkstra’s shortest path algorithm</h3>
    <p>For non-negative link costs, give the start a distance of zero and all other routers infinity. Repeatedly settle the unsettled router with the smallest known distance. For each neighbour, compare its current estimate with the settled distance plus the link cost. Keep the smaller value and record its predecessor.</p>
    ${graph()}
    ${table(['Router settled','Updated estimates from A','Why they change'],[
      ['A · 0','B = 2, C = 6','Use the direct links.'],
      ['B · 2','C = 3, D = 7','Going through B costs 2 + 1 to C and 2 + 5 to D.'],
      ['C · 3','D = 4, E = 11','C gives a cheaper way to D and a first route to E.'],
      ['D · 4','E = 7','The route via D improves 11 to 4 + 3.'],
      ['E · 7','Complete','Follow predecessors backwards to recover the path.']
    ])}
    <p>The least-cost path is <strong>A → B → C → D → E</strong>, with total cost 2 + 1 + 1 + 3 = 7. It has more hops than A → C → E, whose cost is 14.</p>
    <h3>Flooding</h3>
    <p>A flooding router copies a new packet to every eligible outgoing link except the arrival link. Multiple copies can reach the destination, but loops can multiply packets. A hop limit bounds their lifetime. A source identifier and sequence number let a router discard a copy it has already forwarded. Controlled flooding is useful for distributing routing information.</p>
  `),
  topic('Routing Algorithms','Distance Vector and Link State Routing',`
    <p>A router can learn routes by asking its neighbours how far away each destination is, or by learning the link map and computing the routes itself. The two approaches differ in the information exchanged and the work each router performs.</p>
    ${table(['Feature','Distance vector','Link state'],[
      ['Information sent','Estimated distance to each destination.','Local neighbours, link costs and freshness information.'],
      ['Who receives it','Direct neighbours.','All participating routers in the routing area through controlled flooding.'],
      ['Computation','Bellman–Ford update using each neighbour’s advertised distance.','Dijkstra’s algorithm on a local topology database.'],
      ['Problems','Bad news can spread slowly. Routing loops can cause a count-to-infinity problem.','Flooding and maintaining the topology database consume processing power and memory.'],
      ['Example','RIP','OSPF']
    ])}
    ${example('A distance vector update','Router X hears that B can reach Z at cost 4 and C can reach Z at cost 2. The links X–B and X–C cost 1 and 5. X chooses B because min(1 + 4, 5 + 2) = 5.')}
    <p>After a failure, two neighbours may mistakenly advertise routes through each other. <strong>Split horizon</strong> avoids advertising a route back through the interface from which it was learned. <strong>Poison reverse</strong> explicitly advertises it there with infinite cost. These measures help with simple loops but cannot eliminate every longer loop.</p>
  `),
  topic('Traffic Management','Traffic Management and Congestion',`
    <p><strong>Congestion</strong> occurs when traffic arrives faster than a bottleneck can serve it for a sustained period. Waiting packets fill buffers, delay rises and packets may be dropped. Unnecessary retransmissions can add to the load.</p>
    ${figure('A queue builds at a slower outgoing link',flow([field('Input','12 Mbit/s'),field('Queue','Grows by 4 Mbit/s'),field('Output','8 Mbit/s')]))}
    <p>With an initially empty 1 MB buffer and constant rates as shown, the queue gains 4 million bits per second. It fills in 8 million / 4 million = <strong>2 seconds</strong>. A larger buffer postpones loss but can add waiting time.</p>
    ${table(['Technique','How it responds'],[
      ['Traffic-aware routing','Includes congestion or delay in choosing a path. Smoothing measurements can prevent many routers from repeatedly switching to the same apparently empty path.'],
      ['Admission control','Checks whether a new flow can be supported before accepting it. A network might reject a new voice call to preserve existing calls.'],
      ['Load shedding','Drops selected packets when overloaded. For live media, an expired frame may be less valuable than a fresh one.'],
      ['Random Early Detection (RED)','Tracks average queue size. Between two thresholds it increases the probability of an early drop or mark, giving senders a chance to slow before the queue fills.'],
      ['Choke packets','A congested router sends a separate control message asking a source to reduce its rate. This is a conceptual feedback mechanism and adds control traffic.'],
      ['Explicit Congestion Notification (ECN)','A router can mark a capable IP packet instead of dropping it. With TCP, the receiver echoes the signal and the sender reduces its load. See '+ref('https://www.rfc-editor.org/rfc/rfc3168.html','RFC 3168')+'.']
    ])}
  `),
  topic('IPv4 Addressing','IPv4 Classful Addressing',`
    <p>IPv4 addresses contain <strong>32 bits</strong>, printed as four decimal octets from 0 to 255. In historical classful addressing, the leading bits determined the boundary between the network and host portions. Modern routing uses explicit prefix lengths (CIDR), so the actual prefix must be checked.</p>
    ${table(['Class','First bits','First octet','Default mask or use'],[
      ['A','0','1–126*','255.0.0.0 · /8 · 24 host bits'],
      ['B','10','128–191','255.255.0.0 · /16 · 16 host bits'],
      ['C','110','192–223','255.255.255.0 · /24 · 8 host bits'],
      ['D','1110','224–239','Multicast groups'],
      ['E','1111','240–255','Reserved range with special cases']
    ])}
    <p>*The Class A bit pattern also includes 0 and 127. The former has special meaning and 127 is reserved for loopback. The table describes the historical ${ref('https://www.rfc-editor.org/rfc/rfc791.html','IPv4 address format')}, not whether a particular address is publicly assignable.</p>
    <h3>Finding the network and broadcast addresses</h3>
    ${figure('A Class B address with its historical /16 mask',`<div class="address">${blockRow([['172',0],['16',0],['5',1],['9',1]],'Address')+blockRow([['255',0],['255',0],['0',1],['0',1]],'Mask')+blockRow([['172',0],['16',0],['0',1],['0',1]],'Network')}</div>`)}
    <p>Apply a bitwise AND to the address and mask. Each 255 preserves an octet, while each 0 clears it. The network is <code>172.16.0.0</code>. Setting all 16 host bits to 1 gives <code>172.16.255.255</code>, the directed broadcast address. The conventional usable range is 172.16.0.1 through 172.16.255.254, giving 2¹⁶ − 2 = 65,534 host addresses.</p>
  `),
  topic('Transport Services','Transport Layer Services and Addressing',`
    <p>While IP carries a packet to a host, the <strong>transport layer</strong> delivers data to the appropriate process. An application uses a socket interface to send and receive data without specifying a physical path through the network.</p>
    ${figure('Ports identify the endpoints of a TCP connection',flow([field('Browser','192.0.2.8 · port 51024'),field('TCP over IP','Bidirectional stream'),field('Web server','198.51.100.5 · port 443')]))}
    <p>A port is a 16-bit identifier within a transport protocol. The client typically selects a temporary port, while a server listens at a known port. TCP distinguishes established connections by the source IP, source port, destination IP and destination port. Several clients can therefore share the same server port.</p>
    <h3>Transport service primitives</h3>
    <p>A server binds a socket to a local address, listens and accepts a client. The client connects to the server’s address. The two programs send and receive bytes, then close their sockets. A datagram application can send individual messages with a destination address and receive them with the source address.</p>
    <h3>Elements of a transport protocol</h3>
    ${points([
      ['Multiplexing','Collect data from different application sockets. At the receiver, demultiplex incoming data back to the right socket using addresses and ports.'],
      ['Segmentation and buffering','Divide a long stream into manageable segments and keep copies of unacknowledged bytes. Reassemble incoming data in order when a reliable stream is required.'],
      ['Error and flow control','Use checksums, sequence numbers, timers and ACKs to detect damage or gaps. A receive window limits how much data a sender can place in the receiver’s buffers.'],
      ['Connection management','Establish fresh sequence numbers, account for delayed duplicates and close both directions safely. If a host crashes and loses state, the application may need to reconnect.']
    ])}
  `),
  topic('TCP, UDP & Connections','TCP, UDP and Connection Management',`
    ${table(['Property','TCP','UDP'],[
      ['Full name','Transmission Control Protocol','User Datagram Protocol'],
      ['Service','Connection-oriented byte stream. Reads may combine or split writes.','Connectionless datagrams. Message boundaries are preserved.'],
      ['Delivery','Uses acknowledgements and retransmission to provide ordered delivery or report failure.','No built-in retransmission, duplicate suppression or ordering.'],
      ['Control','Provides flow and congestion control.','Applications must arrange any required reliability and congestion response.'],
      ['Header','At least 20 bytes before data.','8 bytes for ports, length and checksum.'],
      ['Examples','Mail transfer and HTTP/1.1 or HTTP/2.','Many DNS queries and time-sensitive media.']
    ])}
    <h3>Connection establishment</h3>
    <p>TCP uses a three-way handshake to exchange starting sequence numbers and confirm that both directions work. An ACK value names the next byte expected. Each SYN consumes one sequence number.</p>
    ${sequence('The TCP three-way handshake','Client','Server',[['SYN · seq 100','out'],['SYN + ACK · seq 500, ack 101','back'],['ACK · seq 101, ack 501','out']],['The client proposes 100 as its starting sequence number.','The server acknowledges 101 and proposes its own starting value of 500.','The client acknowledges 501. The server can now complete establishment.'],'tcp')}
    <h3>Connection release</h3>
    <p>Each direction closes independently. A client sends FIN after its last byte. The server acknowledges it and can still return remaining data. When done, the server sends its own FIN, which the client acknowledges. The active closer normally waits in TIME-WAIT so it can repeat the final ACK if needed and let old segments expire. A reset (RST) aborts a connection. See the ${ref('https://www.rfc-editor.org/rfc/rfc9293.html','TCP specification')}.</p>
    <h3>Congestion control at the sender</h3>
    <p>The receiver advertises a window <code>rwnd</code> for available buffer space. TCP also keeps a congestion window <code>cwnd</code> for the path. In a simplified model the sender limits outstanding bytes to the smaller window. In classic TCP slow start, the window grows roughly exponentially per round trip, then more gradually in congestion avoidance. Loss or ECN feedback causes a reduction.</p>
    ${example('How many more bytes can be sent?','If rwnd is 24 KB, cwnd is 16 KB and 10 KB is already unacknowledged, the sender can put another min(24, 16) − 10 = 6 KB in flight.')}
  `)
]},
{title:'Application Layer',icon:'app',hours:7,weight:15,topics:[
  topic('Domain Name System','Domain Name System (DNS)',`
    <p>The <strong>Domain Name System</strong> is a distributed database of names and resource records. A browser knows a site by name, but its network connection needs an IP address. DNS allows the server’s address to change without requiring users to remember a new one.</p>
    <h3>Following a DNS lookup</h3>
    <p>Read <code>www.example.com</code> from right to left. The root delegates <code>.com</code>, the top-level domain delegates <code>example.com</code>, and the authoritative server for that zone can answer for <code>www</code>. A zone is the part of the name tree managed by an authority.</p>
    ${dnsTree()}
    <ol>
      <li>The device’s stub resolver asks a recursive resolver for an address. A valid cached answer can end the process here.</li>
      <li>On a cache miss, the recursive resolver asks a root server. It receives a referral to servers for <code>.com</code>.</li>
      <li>A <code>.com</code> server returns a referral for <code>example.com</code>. The resolver follows it to an authoritative name server.</li>
      <li>The resolver returns the answer and caches it for the permitted time to live (TTL). Other clients can reuse that answer until it expires.</li>
    </ol>
    <p>The original request asks the resolver to finish the job recursively. Its own queries can be iterative, following referrals one at a time. Traditional DNS often uses UDP port 53, with TCP also available for exchanges such as retrying a truncated reply.</p>
    ${table(['Record','Meaning','Example use'],[
      ['A / AAAA','IPv4 / IPv6 address','Locate a host by its name.'],
      ['CNAME','Alias for another name','Point a public name to a canonical host name.'],
      ['MX','Mail exchange with a preference value','Find the servers accepting email for a domain. Lower values have higher priority.'],
      ['NS','Authoritative name server','Delegate a zone to the servers that manage it.'],
      ['PTR','Pointer to a name','Look up a host name from a reverse address entry.']
    ])}
    ${example('Why an old address can still appear','A resolver cached an address for 3,600 seconds. The record changed 10 minutes later. The cached entry may still be used for another 50 minutes, even though the authoritative answer has already changed.')}
  `),
  topic('Electronic Mail','Electronic Mail',`
    <p>Email uses <strong>store-and-forward</strong> delivery. The sender and recipient can be online at different times because mail servers queue messages and keep delivered mail in a mailbox.</p>
    ${figure('Sending and retrieving a message',flow([field('Mail app','Compose'),field('Sender’s server','SMTP submission'),field('Recipient’s server','SMTP relay'),field('Inbox','IMAP or POP3')]))}
    <h3>How a message reaches its destination</h3>
    <ol>
      <li>The mail user agent creates headers such as From, To, Date and Subject, followed by the body. MIME describes content types and encodings so a message can contain text, images and attachments.</li>
      <li>The user agent submits the message to an outgoing server using Simple Mail Transfer Protocol (SMTP). The SMTP envelope specifies where delivery should go. It can differ from the visible headers, as with a blind copy.</li>
      <li>The sending server looks up the recipient domain’s DNS MX records, opens an SMTP session to a receiving server and transfers the message. A temporary failure can cause the message to be queued for retry.</li>
      <li>The receiving system places the message in a mailbox. The recipient reads it through a mail client or webmail interface.</li>
    </ol>
    ${table(['Protocol','Role','Typical behaviour'],[
      ['SMTP','Submission and relay','Pushes messages towards the next server. Common ports are 587 for submission and 25 for server-to-server relay.'],
      ['IMAP','Mailbox access','Keeps folders and message state on the server. A read flag can be synchronised across phone and laptop.'],
      ['POP3','Mailbox retrieval','Downloads messages and can delete the server copies or leave them in place depending on client settings.'],
      ['HTTP over TLS','Webmail access','A browser talks to the webmail application using HTTPS. The mail system handles submission and delivery behind it.']
    ])}
    ${example('Where to look when mail is delayed','If a message is in the sender’s outgoing queue because the destination server is unavailable, refreshing the recipient’s IMAP inbox cannot make it arrive. The SMTP transfer must succeed first.')}
  `),
  topic('World Wide Web','World Wide Web and HTTP',`
    <p>The <strong>World Wide Web</strong> is a system of linked resources identified by URLs. The Internet carries the packets that make the Web, email and many other services possible. A web browser is a client that requests resources, interprets the responses and renders a page.</p>
    <h3>Reading a URL</h3>
    <p>In <code>https://example.com/notes?unit=5#dns</code>, the scheme is HTTPS, the host is <code>example.com</code>, the path is <code>/notes</code> and the query is <code>unit=5</code>. The browser uses the fragment <code>#dns</code> locally to find the matching section. It leaves the fragment out of the HTTP request.</p>
    ${sequence('Opening a page with HTTPS over TCP','Browser','Web server',[['TCP and TLS setup','both'],['GET /notes?unit=5','out'],['200 OK · HTML','back'],['GET /style.css','out'],['200 OK · CSS','back']])}
    <p>After resolving the host name, the browser and server exchange connection and TLS handshake messages. TLS authenticates the server through its certificate and protects the exchange. The browser then sends an HTTP request. The returned HTML may reference a stylesheet, scripts or images that require further requests. HTTP/3 uses QUIC over UDP in place of this example’s TCP transport.</p>
    <h3>Requests and responses</h3>
    <p>A request contains a method, a target, headers and sometimes a body. <strong>GET</strong> retrieves a representation. <strong>POST</strong> submits data for processing. A response contains a status code, headers and, where appropriate, a body. A Content-Type header helps the browser interpret that body.</p>
    ${table(['Status','Meaning','Browser behaviour'],[
      ['200 OK','The request succeeded.','Use the returned representation.'],
      ['301 Moved Permanently','The resource has a new URL.','Follow the Location header.'],
      ['304 Not Modified','The cached representation is still valid.','Reuse the stored content after a conditional request.'],
      ['404 Not Found','The server did not find the requested resource.','Show the error page or a missing resource indicator.'],
      ['500 Internal Server Error','The server encountered an unexpected condition.','Report the failure. A later retry may succeed.']
    ])}
    <p>HTTP requests are stateless at the protocol level. A site can connect requests by setting a cookie containing a session identifier. Caches can avoid repeated transfers when a stored response is fresh or after the server validates it.</p>
    ${example('DNS failure or HTTP failure?','If the browser receives an HTTP 404 from the intended server, it has already reached that server. Check the requested path. A failed DNS lookup would usually prevent the browser from opening the connection in the first place.')}
  `)
]}
];
