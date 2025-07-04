var audio = new Audio('assets/sentmessage.mp3');
var contactString = "<div class='social'> <a target='_blank' href='tel:+923071294031'> <div class='socialItem' id='call'><img class='socialItemI' src='images/phone.svg'/><label class='number'></label></label></div> </a> <a href='mailto:bazalsarfraz7863@gmail.com'> <div class='socialItem'><img class='socialItemI' src='images/gmail.svg' alt=''></div> </a> <a target='_blank' href='https://github.com/bazalsarfraz786'> <div class='socialItem'><img class='socialItemI' src='images/github.svg' alt=''></div> </a> <a target='_blank' href='https://wa.me/923071294031'> <div class='socialItem'><img class='socialItemI' src='images/whatsapp.svg' alt=''>";
var resumeString = "<img src='images/resume_thumbnail.png' class='resumeThumbnail'><div class='downloadSpace'><div class='pdfname'><img src='images/pdf.png'><label>Bazal Sarfraz Resume.pdf</label></div><a href='assets/Bazal Sarfraz Professional Resume' download='Bazal Sarfraz Professional Resume.pdf'><img class='download' src='images/downloadIcon.svg'></a></div>";
var addressString = "<div class='mapview'><iframe src='https://www.google.com/maps/dir//Moodbidri+private+Bus+Stand,+Bus+Stand+Rd,+Mudbidri,+Karnataka+574227/@13.0639,74.9991985,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ba4ab3d49331379:0x17be05cb5b69caa2!2m2!1d74.9957298!2d13.0680955?hl=en' class='map'></iframe></div><label class='add'><address>B2 'Asara'<br>Kodoli<br>Kolhapur, Maharashtra, INDIA 416114</address>";

function startFunction() {
    setLastSeen();
    waitAndResponce("intro");
}

function setLastSeen() {
    var date = new Date();
    var lastSeen = document.getElementById("lastseen");
    lastSeen.innerText = "last seen today at " + date.getHours() + ":" + date.getMinutes()
}


function closeFullDP() {
    var x = document.getElementById("fullScreenDP");
    if (x.style.display === 'flex') {
        x.style.display = 'none';
    } else {
        x.style.display = 'flex';
    }
}

function openFullScreenDP() {
    var x = document.getElementById("fullScreenDP");
    if (x.style.display === 'flex') {
        x.style.display = 'none';
    } else {
        x.style.display = 'flex';
    }
}


function isEnter(event) {
    if (event.keyCode == 13) {
        sendMsg();
    }
}

function sendMsg() {
    var input = document.getElementById("inputMSG");
    var ti = input.value;
    if (input.value == "") {
        return;
    }
    var date = new Date();
    
    // Format time in 12-hour format with AM/PM (e.g., "12:30 PM")
    var timeStr = date.toLocaleTimeString('en-PK', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    });
    
    // Format date in Pakistani format (e.g., "04/07/2025" for Day/Month/Year)
    var dateStr = date.toLocaleDateString('en-PK', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
    });
    
    var myLI = document.createElement("li");
    var myDiv = document.createElement("div");
    var greendiv = document.createElement("div");
    var dateLabel = document.createElement("label");
    
    // Display in Pakistani format: "04/07/2025, 12:30 PM"
    dateLabel.innerText = dateStr + ", " + timeStr;
    
    myDiv.setAttribute("class", "sent");
    greendiv.setAttribute("class", "green");
    dateLabel.setAttribute("class", "dateLabel");
    greendiv.innerText = input.value;
    myDiv.appendChild(greendiv);
    myLI.appendChild(myDiv);
    greendiv.appendChild(dateLabel);
    document.getElementById("listUL").appendChild(myLI);
    
    var s = document.getElementById("chatting");
    s.scrollTop = s.scrollHeight;
    setTimeout(function () { waitAndResponce(ti) }, 1500);
    input.value = "";
    playSound();
}

function waitAndResponce(inputText) {
    var lastSeen = document.getElementById("lastseen");
    lastSeen.innerText = "typing...";
    var name="";
    if(inputText.toLowerCase().includes("my name is")){
        name=inputText.substring(inputText.indexOf("is")+2);
        if(name.toLowerCase().includes("bazal")){
            sendTextMessage("Ohh! That's my name too");
            
        }
        inputText="input";
    }
    switch (inputText.toLowerCase().trim()) {
        case "intro":
            setTimeout(() => {
                sendTextMessage("Hello there 👋🏼,<br><br>My name is <span class='bold'><a class='alink'>Bazal Sarfraz</a>.</span><br><br>I am a Software Engineering student at <span class='bold'>Islamia University of Bahawalpur 👨🏻‍💻📚</span><br><br>I’m always interested in <span class='bold'>new technology</span>, especially <span class='bold'>AI</span>, <span class='bold'>coding</span>, and <span class='bold'>Web Development</span>.<br><br>This chatbot will help you explore my <span class='bold'>projects</span>, <span class='bold'>skills</span>, and <span class='bold'>experience</span> — feel free to ask anything!<br><br>Send <span class='bold'>'help/hi/hello'</span> to get started 🤖👇");
            }, 2000);
            break;
        
        

        case "help":
            sendTextMessage("<span class='sk'>Send a <span class='bold'>keyword</span> to learn more about me:<br><br><span class='bold'>'skills'</span> – See my skills<br><span class='bold'>'resume'</span> – Get my resume<br><span class='bold'>'education'</span> – View my education details<br><span class='bold'>'contact'</span> – Find ways to connect with me<br><span class='bold'>'projects'</span> – Explore my projects<br><span class='bold'>'clear chat'</span> – Clear the conversation<br><br>🚀 Try it now!<br><hr><br>You can also ask me for the current <span class='bold'>day</span>, <span class='bold'>date</span>, or <span class='bold'>time</span> ⏰<br><br>Want to know more about me?<br>Try inputs like: <span class='bold'>'github'</span>, <span class='bold'>'blog'</span>, <span class='bold'>'facebook'</span>, <span class='bold'>'instagram'</span>, <span class='bold'>'website'</span>,<span class='bold'>'tiktok'</span> or <span class='bold'>'whatsapp'</span> 📲</span>");
            break;
        case "resume":
            sendTextMessage(resumeString);
            break;
        case "skills":
            sendTextMessage("<span class='sk'>I am currently pursuing BS degree in Software Engineering.<br><br>And with this I am a web developer Also.<br><br>I can comfortably write code in following languages :<br><span class='bold'>CSS<br>HTML<br>JavaScript</span><br><br>I am well versed with following frameworks :<span class='bold'><br>GSAP<br>Locomotive JS<br>Swiper Js<br>Lennis</span><br><br>And in future I want to learn MERN Stack which include following technologies :<span class='bold'><br>Node JS<br>React JS<br>Express JS<br>MongoDB</span><br><br>I am always ready to learn new technologies and frameworks.<br><br>");
            break;

        case "education":
            sendTextMessage("<span class='sk'>🎓 <span class='bold'>I am Currently Persuing BS in Software Engineering </span><br><br><span class='bold'>Islamia University of Bahawalpur,IUB</span><br>Current Year: 2025<br> Final Year (2023 – 2027)<br><br>📚 <span class='bold'>Intermediate</span><br>Pre-Engineering<br><span class='bold'>Chishtian Science College (CSC)</span><br>Year: (2021-2023) <br><br>🏫 <span class='bold'>Matric</span><br>In Science<br><span class='bold'>Model High School Chishtian</span><br>Year: (2019-2021)</span>");
            break;

        
        case "clear chat":
            clearChat();
            break;
        // case "about":

        //     break;
        case "contact":
            sendTextMessage(contactString);
            break;
        case "projects":
            sendTextMessage("<span class='sk'>💡 I have worked on several interesting projects so far, including a <span class='bold'>Resume Generator</span>, <span class='bold'>Games</span>, <span class='bold'>Language Translator</span>, <span class='bold'>Currency Converter</span>, <span class='bold'>Calculator</span>, and many more to come as I continue growing in web development!<br><br>🌐 One of my biggest projects is my <span class='bold'>Professional Portfolio Website</span> — fully responsive, designed with HTML, CSS, JavaScript, and includes a working contact form using JS Mail API.<br><br>🔗 To Check out my portfolio clink here:<br><a class='bold alink' href='https://bazalsarfraz786.github.io/Bazal_Sarfraz-portfolio/' target='_blank'>🌐 Bazal's Professional Portfolio Website</a><br><br>📁 Want to explore all my projects?<br>Jump into my GitHub account below:<br><br><div class='social'><a target='_blank' href='https://github.com/bazalsarfraz786'><div class='socialItem'><img class='socialItemI' src='images/github.svg' alt='GitHub'></div></a></div></span>");
            break;
        case "time":
            var date = new Date();
            sendTextMessage("Current time is " + date.getHours() + ":" + date.getMinutes());
            break;

        case "date":
    var date = new Date();
    // Adjust for Pakistan Time (UTC+5)
    var pktOffset = 5 * 60 * 60 * 1000; // 5 hours in milliseconds
    var pktDate = new Date(date.getTime() + pktOffset);
    
    // Format: DD/MM/YYYY (e.g., 04/07/2025)
    var formattedDate = 
        pktDate.getDate() + "/" + 
        (pktDate.getMonth() + 1) + "/" + 
        pktDate.getFullYear();
    
    sendTextMessage("Current date is " + formattedDate);
    break;

        case "day":
            var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            var date = new Date();
            sendTextMessage("Today is " + days[date.getDay()]);
            break;

        case "hello":
            sendTextMessage("<span class='sk'>Send a <span class='bold'>keyword</span> to learn more about me:<br><br><span class='bold'>'skills'</span> – See my skills<br><span class='bold'>'resume'</span> – Get my resume<br><span class='bold'>'education'</span> – View my education details<br><span class='bold'>'contact'</span> – Find ways to connect with me<br><span class='bold'>'projects'</span> – Explore my projects<br><span class='bold'>'clear chat'</span> – Clear the conversation<br><br>🚀 Try it now!<br><hr><br>You can also ask me for the current <span class='bold'>day</span>, <span class='bold'>date</span>, or <span class='bold'>time</span> ⏰<br><br>Want to know more about me?<br>Try inputs like: <span class='bold'>'github'</span>, <span class='bold'>'blog'</span>, <span class='bold'>'facebook'</span>, <span class='bold'>'instagram'</span>, <span class='bold'>'website'</span>,<span class='bold'>'tiktok'</span> or <span class='bold'>'whatsapp'</span> 📲</span>");
            break;
        
        case "hi":
            sendTextMessage("<span class='sk'>Send a <span class='bold'>keyword</span> to learn more about me:<br><br><span class='bold'>'skills'</span> – See my skills<br><span class='bold'>'resume'</span> – Get my resume<br><span class='bold'>'education'</span> – View my education details<br><span class='bold'>'contact'</span> – Find ways to connect with me<br><span class='bold'>'projects'</span> – Explore my projects<br><span class='bold'>'clear chat'</span> – Clear the conversation<br><br>🚀 Try it now!<br><hr><br>You can also ask me for the current <span class='bold'>day</span>, <span class='bold'>date</span>, or <span class='bold'>time</span> ⏰<br><br>Want to know more about me?<br>Try inputs like: <span class='bold'>'github'</span>, <span class='bold'>'blog'</span>, <span class='bold'>'facebook'</span>, <span class='bold'>'instagram'</span>, <span class='bold'>'website'</span>,<span class='bold'>'tiktok'</span> or <span class='bold'>'whatsapp'</span> 📲</span>");
            break;      

        case "bazal":
            sendTextMessage("Yes, that's me");
            break;
        case "bazal sarfraz":
            sendTextMessage("Yes, that's me");
            break;
        
        case "website":
            sendTextMessage("You can check my website here <a target='_blank' href='https://bazalsarfraz786.github.io/Bazal_Sarfraz-portfolio/'>Bazal Sarfaz</a>");
            break;
        case "blog":
            sendTextMessage("You can check my blog here <a target='_blank' href='https://medium.com/@bazalsarfraz'>Bazal Sarfraz</a>");
            break;
        
        case "github":
            sendTextMessage("You can check my github here <a target='_blank' href='https://github.com/bazalsarfraz786'>Bazal Sarfraz</a>");
            break;
        case "facebook":
            sendTextMessage("You can check my facebook here <a target='_blank' href='https://www.facebook.com/share/17PcTHRsUt/'>Bazal Sarfraz</a>");
            break;
        case "instagram":
            sendTextMessage("You can check my instagram here <a target='_blank' href='https://www.instagram.com/bazalsarfraz443?igsh=aDU1NmludWMza3Ny'>Bazal Sarfraz</a>");
            break;
        case "whatsapp":
            sendTextMessage("You can contact me on whatsapp here <a target='_blank' href='https://wa.me/923071294031'>Bazal Sarfraz</a>");
            break;
        case "tiktok":
            sendTextMessage("You can check my tiktok here <a target='_blank' href='https://www.tiktok.com/@bazal.sarfraz21?_t=ZS-8xk3hBBHcxe&_r=1'>Bazal Sarfraz</a>");
            break;
        case "friends":
        case "friend":
            sendTextMessage("I am always ready to make new friends");
            break;

            
        case "input":
            setTimeout(()=>{
                // sendTextMessage("What a coincidence!");
                sendTextMessage("Hello "+name+"! How are you?");
            },2000);

        case "hidden keywords":
            sendTextMessage("Hidden keywords are: <br><br><span class='bold'>my sister</span> - To know about my sister<br> <br><span class='bold'>my love</span> - To know about my love</span>");   
            break;

        //hidden keywords
        case "my sister":
            sendTextMessage("<span class='sk'>👩‍❤️‍👨 <span class='bold'>She entered my life like a blessing — in my second semester, when she was nominated as our Class GR.</span><br><br>I still remember the day she gave us a party — that's when I met her and her friend for the first time. Since then, everything changed.<br><br>She helped me during a time when I was deeply involved in love… but that love didn’t turn out the way I hoped 💔. Yet in the middle of that heartbreak, I found something even more precious — <span class='bold'>a sister</span>. And in that bond, I was truly successful. ❤️👫<br><br>She’s not just someone from university — she became my guide, my support system, and the one who stood by me during the toughest times.<br><br>But above all...<br>💖 <span class='bold'>She became the sister I never knew I needed, and now, the bond we share is unbreakable.</span><br><br>As a brother, I always worry for her. I can't stand to see her in pain — because when she hurts, I feel that pain too 💔<br>I pray for her happiness, her success, and her future every single day 🙏<br><br>I may not always say it, but deep down I know — <span class='bold'>I never want to lose a sister like her.</span><br>She means the world to me 🌍 — and I truly, deeply, wholeheartedly <span class='bold'>love my sister</span> ❤️👸<br><br>Forever grateful, forever protective — always her brother, no matter what 🤝<br><br><span class='bold'>But now I wonder… 🤔<br>How much does my sister love and care for her brother from another mother?</span> 💭💫</span>");
            break;

            case "my love": 
            sendTextMessage("<span class='sk'>💔 <span class='bold'>My Love Story – Silent, True, and One-Sided.</span><br><br>She came into my life during a university event — the same day I met my sister. They were friends, and that moment brought both of them into my world. I didn’t even look at her face , but still… I started liking her. I don’t even know how or why — it just happened, slowly and silently. ❤️<br><br>When I started talking to my sister, she asked me gently… and I told her everything I was feeling. From that moment, she understood me deeply — and helped me in every situation without ever judging me. 🫂<br><br>She supported me in every situation, gave me strength when I was weak, and never let me feel alone. Her words, her advice, her presence — they became my healing. 🩹💬<br>That’s why she’s now not just a sister — she’s the best sister I could ever ask for. 💖<br><br>As for the one I loved — I never expressed anything. But she knew. Maybe my care gave it away…<br>Still, she kept her distance. Maybe because of family strictness. Maybe she was just different — focused, reserved, and clear in her boundaries.<br><br>But my heart was pure. I never crossed limits. I helped her with everything — her studies, her problems, her silence. Not because I wanted love in return, but because I truly cared. And I respected her — deeply. 🙏<br><br>But over time, I saw something that hurt more than rejection... <span class='bold'>She didn’t value my care, my help, or even my respect.</span><br>One small mistake — that too, unintentional — and she forgot everything. She left her friends, stopped talking, and threw away every ounce of respect we gave her… like it meant nothing. 😞<br><br>And that’s when I understood — sometimes, even when your love is true, it won't be returned. And that’s okay.<br>Because <span class='bold'>I still gave her my best — my purest version — and that’s something I’ll never regret.</span><br><br>🌟 But even if I didn’t succeed in love, I succeeded in finding the most beautiful bond — <span class='bold'>a sister who knows her brother better than anyone else</span>. 💫<br>Now I share everything with her — I don’t hide anything. I don’t hesitate to open up. Because I know she feels what I feel, and that’s priceless. 🤍👫<br><br>🕊️ <span class='bold'>I may have lost someone I loved... but I gained someone I’ll love forever — my sister. And that’s a win I’ll always be proud of. ❤️</span></span>");
            break;
            
        default:
            setTimeout(() => {
                sendTextMessage("Hey I couldn't catch you...😢<br>Send 'help' to know more about usage.");
            }, 2000);
            break;
    }



}


function clearChat() {
    document.getElementById("listUL").innerHTML = "";
    waitAndResponce('intro');
}



function sendTextMessage(textToSend) {
    setTimeout(setLastSeen, 1000);
    var date = new Date();
    var myLI = document.createElement("li");
    var myDiv = document.createElement("div");
    var greendiv = document.createElement("div");
    var dateLabel = document.createElement("label");
    dateLabel.setAttribute("id", "sentlabel");
    dateLabel.id = "sentlabel";
    dateLabel.innerText = date.getHours() + ":" + date.getMinutes();
    myDiv.setAttribute("class", "received");
    greendiv.setAttribute("class", "grey");
    greendiv.innerHTML = textToSend;
    myDiv.appendChild(greendiv);
    myLI.appendChild(myDiv);
    greendiv.appendChild(dateLabel);
    document.getElementById("listUL").appendChild(myLI);
    var s = document.getElementById("chatting");
    s.scrollTop = s.scrollHeight;
    playSound();
}


function sendResponse() {
    setTimeout(setLastSeen, 1000);
    var date = new Date();
    var myLI = document.createElement("li");
    var myDiv = document.createElement("div");
    var greendiv = document.createElement("div");
    var dateLabel = document.createElement("label");
    dateLabel.innerText = date.getHours() + ":" + date.getMinutes();
    myDiv.setAttribute("class", "received");
    greendiv.setAttribute("class", "grey");
    dateLabel.setAttribute("class", "dateLabel");
    greendiv.innerText = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. ";
    myDiv.appendChild(greendiv);
    myLI.appendChild(myDiv);
    greendiv.appendChild(dateLabel);
    document.getElementById("listUL").appendChild(myLI);
    var s = document.getElementById("chatting");
    s.scrollTop = s.scrollHeight;
    playSound();
}

function playSound() {
    audio.play();
}
