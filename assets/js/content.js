/* Kartys Robotics Lab: all lesson text lives here.
   The pages AND the Robo Dost helper both read from this one file,
   so the helper can only repeat what the lessons already say. */
var KRL = window.KRL = window.KRL || {};

KRL.bands = {
  b1: { name: "Little Explorers", classes: "Class 1–2", ages: "about 6–7 years", emoji: "🌱",
        note: "Lots of play, pictures and games. No tools, no wires, no batteries." },
  b2: { name: "Young Builders", classes: "Class 3–5", ages: "about 8–10 years", emoji: "🔧",
        note: "Simple building with paper and cardboard, and safe computer simulators." },
  b3: { name: "Junior Engineers", classes: "Class 6–8", ages: "about 11–14 years", emoji: "🚀",
        note: "Real code, real circuits in simulators, and real kits only with a grown-up." }
};
KRL.classBand = { 1: "b1", 2: "b1", 3: "b2", 4: "b2", 5: "b2", 6: "b3", 7: "b3", 8: "b3" };

KRL.tracks = {
  robotics: { name: "Robots", emoji: "🤖", color: "t-robotics",
    intro: "A robot is a machine that can sense, think and move by itself. Let us learn how robots work and how they learn." },
  drone: { name: "Drones", emoji: "🚁", color: "t-drone",
    intro: "A drone is a flying robot. Here you learn how drones fly and how to stay safe. Real drones are flown only by grown-ups or with a grown-up." },
  arduino: { name: "Arduino", emoji: "💡", color: "t-arduino",
    intro: "Arduino is a small board that a computer program can control. It can blink lights, beep and move motors." },
  pi: { name: "Raspberry Pi", emoji: "🍓", color: "t-pi",
    intro: "Raspberry Pi is a tiny, low-cost computer. Raspberry Pi Pico is an even smaller board for lights and sensors." }
};

/* Every lesson: you will need / what to do / you did it. */
KRL.lessons = [
  /* ---------------- ROBOTS ---------------- */
  { id: "what-is-a-robot", track: "robotics", band: "b1", emoji: "🤖", time: "10 minutes",
    title: "What is a robot?",
    goal: "Find out what makes a machine a robot.",
    need: ["Your eyes and ears", "A friend or family member"],
    steps: [
      "A robot does three things: it SENSES, it THINKS and it ACTS.",
      "Sense means it notices things, like your eyes see and your ears hear.",
      "Think means it decides what to do, like your brain.",
      "Act means it moves or does something, like your hands and legs.",
      "Look around your home. Is a ceiling fan a robot? No! It cannot sense or decide. It only spins when you switch it on.",
      "A robot vacuum cleaner is a robot. It senses walls, decides where to go and moves by itself.",
      "Tell your friend: Sense, Think, Act. Clap once for each word!"
    ],
    didit: "Super! You know the secret of every robot: Sense, Think, Act.",
    keywords: ["robot", "sense", "think", "act", "what is a robot", "machine"] },

  { id: "be-a-robot", track: "robotics", band: "b1", emoji: "🚶", time: "15 minutes",
    title: "Be a robot game",
    goal: "Learn that robots follow exact instructions.",
    need: ["A friend", "Some open floor space", "A toy or a chocolate as the 'treasure'"],
    steps: [
      "Put the treasure a few steps away on the floor.",
      "One person is the Robot. One person is the Coder.",
      "The Robot can only do these 3 things: 'Step forward', 'Turn left', 'Turn right'.",
      "The Coder gives one instruction at a time. The Robot does exactly that, nothing more.",
      "Guide the Robot to the treasure. Walk slowly and carefully.",
      "Now swap. The Robot becomes the Coder."
    ],
    didit: "Well done! You just did coding. Code means clear steps that a robot follows exactly.",
    safety: ["Play on a flat floor with nothing sharp around.", "Walk slowly. No running."],
    lab: "robot-path",
    keywords: ["game", "coding", "instructions", "command", "code"] },

  { id: "robot-senses", track: "robotics", band: "b2", emoji: "👀", time: "15 minutes",
    title: "Sensors: a robot's senses",
    goal: "Know the common robot sensors and what they do.",
    need: ["Paper and a pencil"],
    steps: [
      "A sensor helps a robot notice the world.",
      "A light sensor tells if it is bright or dark, like our eyes.",
      "A distance sensor (ultrasonic) sends a tiny sound you cannot hear and listens for the echo, like a bat.",
      "A touch sensor or button knows when it is pressed.",
      "A temperature sensor knows hot or cold.",
      "Draw a robot on paper. Draw and label 3 sensors on it: eyes for light, ears for distance, hands for touch.",
      "Think: which sensor would a robot need so it does not bump into a wall?"
    ],
    didit: "Correct answer: a distance sensor! Now you know how robots notice things.",
    lab: "distance",
    keywords: ["sensor", "light", "ultrasonic", "distance", "touch", "temperature", "echo"] },

  { id: "cardboard-arm", track: "robotics", band: "b2", emoji: "🦾", time: "30 minutes",
    title: "Make a cardboard robot hand",
    goal: "See how strings pull fingers, just like motors pull robot parts.",
    need: ["Thin cardboard (old cereal box)", "5 drinking straws (paper or plastic)", "Wool or string", "Tape", "Child-safe scissors", "A grown-up helper"],
    steps: [
      "Trace your hand on the cardboard with a pencil.",
      "Ask a grown-up to cut out the hand shape.",
      "Fold each finger gently at 2 places, where your own finger bends.",
      "Cut small pieces of straw (grown-up helps) and tape them along each finger, leaving gaps at the folds.",
      "Push one string through the straw pieces of each finger. Tape the string end at the fingertip.",
      "Pull a string slowly. The finger bends! Pull all strings to make a fist."
    ],
    didit: "Shabash! Robot hands work the same way. Motors pull cables or move joints instead of your fingers.",
    safety: ["A grown-up does all the cutting.", "Keep scissors closed when you are not using them."],
    keywords: ["arm", "hand", "cardboard", "string", "straw", "joint", "motor"] },

  { id: "robot-learns-maze", track: "robotics", band: "b2", emoji: "🧩", time: "15 minutes",
    title: "Teach a robot with points (Maze Lab)",
    goal: "Watch a computer robot learn the way through a maze by itself.",
    need: ["This website on a phone, tablet or computer"],
    steps: [
      "Open the Maze Lab.",
      "Press 'Practise 100 times'. The robot tries the maze 100 times, very fast.",
      "Look at 'Reached the star'. It gets better with practice.",
      "Press 'Practise 1,000 times' for more practice.",
      "Tick 'Show arrows' to see the way the robot learnt.",
      "Press 'Go the best way (greedy)' and watch the blue robot walk to the star."
    ],
    didit: "Amazing! You trained a robot. It learnt by getting points, not by being told the way.",
    lab: "maze",
    keywords: ["maze", "learn", "train", "points", "reward", "q-learning"] },

  { id: "q-learning", track: "robotics", band: "b3", emoji: "🧠", time: "25 minutes",
    title: "How robots learn: Q-learning",
    goal: "Understand rewards, exploring, and the greedy choice.",
    need: ["This website", "A notebook"],
    steps: [
      "Q-learning is a way for a computer to learn by trial and error.",
      "The robot gets points: +100 for reaching the star, −1 for every step, −10 for bumping a wall.",
      "For every box and every direction, it keeps a score called a Q-value. A high Q-value means 'this move is good here'.",
      "While practising, the robot sometimes picks a random move. This is called exploring. The 'curiosity' number (epsilon) shows how often.",
      "Curiosity starts at 1.000 (always random) and slowly goes down to 0.050 (almost always uses what it learnt).",
      "After practice, 'greedy' means: at every box, pick the move with the highest score. No random moves.",
      "Open the Maze Lab. Press 'Reset', then 'Practise 100 times' and 'Go the best way'. Write down what happens. Then practise 1,000 more and try again."
    ],
    didit: "Brilliant! You now understand reinforcement learning: rewards, exploring, and greedy choice. Real robots and game AIs use the same idea.",
    lab: "maze",
    keywords: ["q-learning", "q value", "epsilon", "explore", "exploit", "reinforcement", "reward", "greedy"] },

  { id: "line-follower", track: "robotics", band: "b3", emoji: "🛤️", time: "25 minutes",
    title: "How a line-following robot thinks",
    goal: "Write simple IF-THEN rules like a robot programmer.",
    need: ["Paper and pencil", "Black tape or a thick marker (optional)"],
    steps: [
      "A line-follower robot has 2 light sensors under it: one on the left, one on the right.",
      "Black line = less light comes back. White floor = more light comes back.",
      "Rule 1: IF both sensors see white, THEN go straight.",
      "Rule 2: IF the left sensor sees black, THEN turn left.",
      "Rule 3: IF the right sensor sees black, THEN turn right.",
      "Draw a curvy black line on paper. Move your finger along it, saying which rule you are using.",
      "Bonus: Write Rule 4. What should the robot do if BOTH sensors see black?"
    ],
    didit: "Fantastic! IF-THEN rules are how robots decide. That is real programming logic.",
    keywords: ["line follower", "if then", "rule", "logic", "light sensor", "ir sensor"] },

  { id: "real-robot-kit", track: "robotics", band: "b3", emoji: "🚗", time: "45 minutes", adult: true,
    title: "Build a 2-wheel robot car (with a grown-up)",
    goal: "Learn the parts of a real robot car kit.",
    need: ["A school robot car kit (chassis, 2 motors, wheels, battery box for AA cells)", "A screwdriver", "A grown-up or teacher"],
    steps: [
      "Lay out all parts on a table. Count them using the kit's paper list.",
      "With your grown-up, screw the 2 motors onto the chassis (the body).",
      "Push the wheels onto the motors.",
      "Fix the small ball wheel (caster) at the front.",
      "Your grown-up puts the AA cells in the battery box and connects it, following the kit guide.",
      "Switch on. If a wheel turns the wrong way, switch OFF first, and ask your grown-up to swap its two motor wires.",
      "Now you have a moving robot body. Later you can add an Arduino brain and sensors."
    ],
    didit: "You built a real robot body! Motors are its muscles, the battery is its food, and soon Arduino can be its brain.",
    safety: ["Only use AA battery boxes from the kit. A grown-up handles all batteries.", "No soldering. Use kits that need only screws and plug-in wires.", "Switch OFF before touching wires.", "Keep fingers and hair away from spinning wheels."],
    keywords: ["robot car", "kit", "motor", "wheel", "chassis", "build"] },

  /* ---------------- DRONES ---------------- */
  { id: "what-is-a-drone", track: "drone", band: "b1", emoji: "🚁", time: "10 minutes",
    title: "What is a drone?",
    goal: "Know what a drone is and why grown-ups fly it.",
    need: ["Your imagination"],
    steps: [
      "A drone is a flying robot. Most drones have 4 spinning blades called propellers.",
      "Drones help people: they take photos from the sky, check farms and carry medicines to far places.",
      "Propellers spin very fast. They can hurt fingers. So only grown-ups fly real drones.",
      "Play 'Drone Pilot': stretch your arms like propellers, spin slowly, and 'fly' around your room.",
      "When someone says 'Land!', stop and sit down slowly. Good drones always land safely."
    ],
    didit: "Great flying! Remember: a drone is a flying robot, and only grown-ups fly real ones.",
    safety: ["Never touch a real drone's propellers.", "Real drones are only for grown-ups."],
    lab: "drone",
    keywords: ["drone", "fly", "propeller", "quadcopter", "flying robot"] },

  { id: "paper-spinner", track: "drone", band: "b1", emoji: "🌀", time: "15 minutes",
    title: "Paper helicopter spinner",
    goal: "See how spinning blades slow down a fall.",
    need: ["A strip of paper (about as long as your hand)", "A paper clip", "A grown-up to help cut"],
    steps: [
      "Ask a grown-up to cut the top half of the paper strip down the middle to make 2 blades.",
      "Fold one blade forward and one blade back, like the letter T.",
      "Fold the bottom part up a little and clip the paper clip on it.",
      "Hold it up high and let go.",
      "Watch it spin as it falls! The blades push on the air, just like drone propellers."
    ],
    didit: "Wow! You made a spinner. Drones use the same air-pushing idea, but with motors.",
    safety: ["Drop it while standing on the floor, not on a chair or table.", "A grown-up does the cutting."],
    keywords: ["paper helicopter", "spinner", "blade", "air", "fall"] },

  { id: "how-drones-fly", track: "drone", band: "b2", emoji: "🌬️", time: "15 minutes",
    title: "How a drone flies",
    goal: "Understand lift and how 4 propellers steer a drone.",
    need: ["Paper and pencil"],
    steps: [
      "Propellers push air down. The air pushes the drone up. This push is called LIFT.",
      "Faster spinning = more lift = the drone goes up. Slower = it comes down.",
      "Two propellers spin clockwise and two spin anti-clockwise. This stops the drone from spinning round and round.",
      "To go forward, the back propellers spin a little faster, so the drone tilts forward.",
      "Draw a drone from the top: a square with a circle at each corner. Draw arrows to show which way each one spins.",
      "Try the Drone Sky game on this site to plan a safe flight."
    ],
    didit: "Super pilot brain! You know lift, and why drone propellers spin opposite ways.",
    lab: "drone",
    keywords: ["lift", "fly", "propeller", "clockwise", "tilt", "how drone"] },

  { id: "drone-rules", track: "drone", band: "b2", emoji: "🦺", time: "10 minutes",
    title: "Drone safety rules",
    goal: "Learn the golden rules before any drone flies.",
    need: ["A grown-up to read along with you"],
    steps: [
      "Rule 1: Only a grown-up flies a real drone, or a grown-up holds the controller with you.",
      "Rule 2: Never fly near people, animals, roads, or houses.",
      "Rule 3: Never fly near airports, army areas or government buildings.",
      "Rule 4: Fly only in a big open space, in good weather, with no rain or strong wind.",
      "Rule 5: Always keep the drone where you can see it.",
      "Rule 6: Never touch propellers. Wait until they have fully stopped.",
      "Rule 7: In India, drones follow the Drone Rules, 2021. Grown-ups must check the rules and the no-fly zones before flying."
    ],
    didit: "You are a safe pilot! Teach these rules to someone at home.",
    lab: "drone",
    keywords: ["drone rules", "safety", "no fly", "airport", "people", "drone rules 2021", "digital sky"] },

  { id: "flight-plan", track: "drone", band: "b3", emoji: "🗺️", time: "20 minutes",
    title: "Plan a safe drone mission",
    goal: "Write a step-by-step flight plan, like a real drone pilot.",
    need: ["The Drone Sky game on this site", "A notebook"],
    steps: [
      "Real pilots always make a plan before flying.",
      "Open the Drone Sky game. Look at the map: the take-off pad, the flag, trees, and people.",
      "Write your plan as commands: Take off, Forward, Turn right, Forward, Land.",
      "Check: does your path go over any people? If yes, change the plan.",
      "Enter your plan in the game and press 'Fly my plan'.",
      "If the drone stops near people, read the message, fix your plan and try again.",
      "Pre-flight checklist for grown-ups: weather OK, area empty, propellers undamaged, battery checked by the grown-up, no-fly zone checked."
    ],
    didit: "Mission complete! Planning first is what real drone pilots and engineers do.",
    lab: "drone",
    keywords: ["mission", "flight plan", "checklist", "commands", "plan"] },

  { id: "drone-parts", track: "drone", band: "b3", emoji: "🔩", time: "20 minutes",
    title: "Parts of a drone",
    goal: "Name the main parts and what each part does.",
    need: ["Paper and pencil"],
    steps: [
      "Frame: the body that holds everything.",
      "Motors and propellers: they make lift.",
      "Flight controller: the drone's brain. It reads sensors many times every second.",
      "Sensors: a gyroscope and accelerometer (IMU) keep the drone level. GPS tells where it is.",
      "Battery: drones use special batteries called LiPo. They are powerful and can catch fire if damaged, so ONLY grown-ups charge or handle them.",
      "Radio controller: the remote that sends commands.",
      "Draw a drone and label all 6 parts."
    ],
    didit: "Excellent! You can now explain a drone like an engineer.",
    safety: ["Never charge, open, poke or bend a drone battery. That is a grown-up job.", "Never take apart a drone that has a battery inside."],
    keywords: ["parts", "flight controller", "gyroscope", "imu", "gps", "frame", "battery", "lipo"] },

  /* ---------------- ARDUINO ---------------- */
  { id: "what-is-led", track: "arduino", band: "b1", emoji: "💡", time: "10 minutes",
    title: "Lights on! What is an LED?",
    goal: "Meet the LED, a tiny light used in robots.",
    need: ["This website"],
    steps: [
      "An LED is a tiny light. You see LEDs in torches, TVs and traffic lights.",
      "LEDs come in many colours: red, green, blue, yellow and more.",
      "Open the Light Lab on this site.",
      "Tap the button on the screen. The LED lights up!",
      "Tap again. It turns off. On, off, on, off!"
    ],
    didit: "You switched on an LED! Robots use LEDs to show they are on, happy, or busy.",
    lab: "button-led",
    keywords: ["led", "light", "bulb", "colour"] },

  { id: "traffic-light-b1", track: "arduino", band: "b1", emoji: "🚦", time: "10 minutes",
    title: "Traffic light game",
    goal: "Learn that machines follow an order of steps.",
    need: ["This website"],
    steps: [
      "Red means STOP. Yellow means GET READY. Green means GO.",
      "Open the Traffic Light Lab and press Start.",
      "Watch the lights change in order: Green, Yellow, Red.",
      "Stand up! When it is green, walk on the spot. Yellow, slow down. Red, freeze!"
    ],
    didit: "Good job! A traffic light is a machine following steps again and again. That is a program.",
    lab: "traffic",
    keywords: ["traffic light", "red", "green", "yellow", "order"] },

  { id: "blink", track: "arduino", band: "b2", emoji: "✨", time: "15 minutes",
    title: "Make an LED blink (simulator)",
    goal: "Change a program and see the result.",
    need: ["This website"],
    steps: [
      "An Arduino is a small board with a tiny computer chip on it, called a microcontroller.",
      "We tell it what to do with a program, called a sketch.",
      "Open the Blink Lab. Press Start. The LED blinks: on, wait, off, wait.",
      "Move the slider to change the wait time. Small number = fast blink. Big number = slow blink.",
      "Look at the code box. The number after 'delay' changes when you move the slider.",
      "1000 means 1000 milliseconds, which is 1 second."
    ],
    didit: "Shabash! Blink is the first program every Arduino learner writes. You are now one of them.",
    lab: "blink",
    keywords: ["blink", "arduino", "delay", "sketch", "millisecond", "microcontroller"] },

  { id: "circuit", track: "arduino", band: "b2", emoji: "🔁", time: "15 minutes",
    title: "What is a circuit?",
    goal: "Understand that electricity needs a full loop.",
    need: ["This website", "Paper and pencil"],
    steps: [
      "Electricity flows in a loop called a circuit, like water flowing round in a pipe.",
      "A simple circuit has: a power source, wires, and something that uses power, like an LED.",
      "A resistor is a small part that slows the electricity, so the LED does not burn out.",
      "A switch or button opens and closes the loop. Open loop = light off. Closed loop = light on.",
      "Draw a circle. Put a battery at the top, an LED on one side and a button on the other.",
      "Open the Button Lab and press the button to close the circuit."
    ],
    didit: "Correct! No loop, no light. Every gadget in your home uses circuits.",
    safety: ["NEVER play with plug points (sockets) or mains wires. They can kill.", "Small coin batteries (button cells) are dangerous if swallowed. Keep them away from little children."],
    lab: "button-led",
    keywords: ["circuit", "electricity", "resistor", "switch", "loop", "battery", "current"] },

  { id: "first-code", track: "arduino", band: "b3", emoji: "⌨️", time: "25 minutes",
    title: "Read and write Arduino code",
    goal: "Understand setup(), loop(), pinMode, digitalWrite and delay.",
    need: ["This website", "A notebook"],
    steps: [
      "Every Arduino sketch has two parts: setup() runs once at the start, loop() runs again and again forever.",
      "pinMode(13, OUTPUT); tells pin 13 that it will send power out.",
      "digitalWrite(13, HIGH); switches pin 13 ON. LOW switches it OFF.",
      "delay(500); waits half a second (500 milliseconds).",
      "Open the Blink Lab and read the code while it runs.",
      "Challenge: in your notebook, write code that blinks fast 3 times and then waits 2 seconds.",
      "Older learners (13+) can try the code in the free Wokwi simulator with a teacher. See the Wokwi page."
    ],
    code: "void setup() {\n  pinMode(13, OUTPUT);     // pin 13 sends power out\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);  // LED on\n  delay(500);              // wait half a second\n  digitalWrite(13, LOW);   // LED off\n  delay(500);              // wait half a second\n}",
    didit: "Excellent coder! You can read a real Arduino program.",
    lab: "blink",
    keywords: ["setup", "loop", "pinmode", "digitalwrite", "delay", "code", "sketch", "c++"] },

  { id: "servo-sensor", track: "arduino", band: "b3", emoji: "🎛️", time: "25 minutes",
    title: "Inputs and outputs: knob, servo and distance alarm",
    goal: "See how a sensor (input) controls a motor or buzzer (output).",
    need: ["This website"],
    steps: [
      "INPUT = something the Arduino reads, like a button, a knob or a distance sensor.",
      "OUTPUT = something the Arduino controls, like an LED, a buzzer or a motor.",
      "Open the Servo Lab. Turn the knob (potentiometer). The servo motor turns to match.",
      "analogRead() gives a number from 0 to 1023. map() changes it to an angle from 0 to 180.",
      "Open the Distance Lab. Move the slider to bring the 'wall' closer. When it is closer than 20 cm, the red LED turns on and the alarm sounds.",
      "This is how car parking sensors work!"
    ],
    code: "#include <Servo.h>\nServo arm;\n\nvoid setup() {\n  arm.attach(9);\n}\n\nvoid loop() {\n  int knob = analogRead(A0);          // 0 to 1023\n  int angle = map(knob, 0, 1023, 0, 180);\n  arm.write(angle);                   // move the servo\n  delay(15);\n}",
    didit: "Super! Input → think → output. That is Sense, Think, Act again, in code!",
    lab: "servo",
    keywords: ["servo", "potentiometer", "analogread", "map", "input", "output", "buzzer", "ultrasonic", "hc-sr04"] },

  { id: "real-arduino", track: "arduino", band: "b3", emoji: "🔌", time: "40 minutes", adult: true,
    title: "Your first real Arduino (with a grown-up)",
    goal: "Upload Blink to a real Arduino Uno board.",
    need: ["Arduino Uno board and its USB cable", "A computer with the free Arduino IDE (a grown-up installs it from arduino.cc)", "A grown-up or teacher"],
    steps: [
      "Your grown-up installs the free Arduino IDE from the official Arduino website.",
      "Plug the Arduino into the computer with the USB cable. The USB gives safe, low power (5 volts).",
      "Open Arduino IDE. Go to File → Examples → 01.Basics → Blink.",
      "Choose Tools → Board → Arduino Uno, and Tools → Port → the Arduino's port.",
      "Press the Upload arrow (→). Wait for 'Done uploading'.",
      "The small LED marked 'L' on the board starts blinking. Change the delay numbers and upload again!"
    ],
    didit: "You programmed real hardware! Engineers around the world started exactly like this.",
    safety: ["Use only the USB cable for power. Never connect the board to plug points or mains wires.", "No soldering needed. Use a breadboard and jumper wires for extra parts.", "Unplug the USB before changing any wires.", "Keep water and drinks away from the board."],
    keywords: ["arduino uno", "upload", "usb", "ide", "real arduino", "board"] },

  /* ---------------- RASPBERRY PI ---------------- */
  { id: "tiny-computer", track: "pi", band: "b1", emoji: "🍓", time: "10 minutes",
    title: "Meet the tiny computer",
    goal: "Know that a computer can be very small.",
    need: ["Your imagination"],
    steps: [
      "A Raspberry Pi is a real computer that is about as small as a chocolate bar.",
      "It was made in the United Kingdom to help children learn about computers.",
      "You can connect a screen, a keyboard and a mouse to it.",
      "People use it to make games, robots, weather stations and music boxes.",
      "Guess: what is the Raspberry Pi's 'food'? Electricity, given by a grown-up through a charger!"
    ],
    didit: "Yay! You met a tiny computer. Small computers can do big things.",
    keywords: ["raspberry pi", "tiny computer", "computer", "small"] },

  { id: "computer-parts", track: "pi", band: "b1", emoji: "⌨️", time: "10 minutes",
    title: "Computer parts game: in and out",
    goal: "Learn which parts send information IN and which show it OUT.",
    need: ["Any computer, phone or tablet at home", "A grown-up to play with you"],
    steps: [
      "A computer takes information IN, thinks, and gives an answer OUT.",
      "IN parts: keyboard (you type), mouse (you point), microphone (you speak), camera.",
      "OUT parts: screen (you see), speaker (you hear), printer (you get paper).",
      "Game: your grown-up says a part. You shout 'IN!' or 'OUT!'.",
      "Try: keyboard? IN! Speaker? OUT! Screen? OUT! Mouse? IN!"
    ],
    didit: "Well played! A Raspberry Pi has the same IN and OUT parts. Robots too: sensors are IN, motors are OUT.",
    keywords: ["input", "output", "keyboard", "screen", "mouse", "speaker", "computer parts"] },

  { id: "scratch-pi", track: "pi", band: "b2", emoji: "🐱", time: "30 minutes",
    title: "Block coding with Scratch",
    goal: "Snap code blocks together to make a sprite move.",
    need: ["A computer or Raspberry Pi with a grown-up", "Scratch: free from the MIT Media Lab family (scratch.mit.edu)"],
    steps: [
      "Scratch is a free block coding tool that started at MIT (Massachusetts Institute of Technology). Raspberry Pi computers can run it too.",
      "With a grown-up, open Scratch. You can use it without making an account.",
      "Drag the 'when green flag clicked' block into the coding area.",
      "Snap 'move 10 steps' under it. Then snap 'turn 15 degrees'.",
      "Put both inside a 'forever' block.",
      "Click the green flag. The cat moves and turns. Click the red stop sign to stop."
    ],
    didit: "Brilliant! Blocks are real code. The same thinking works for robots.",
    safety: ["Do not share your real name, school or photos online.", "Use Scratch with a grown-up nearby."],
    link: { url: "https://scratch.mit.edu/", label: "Open Scratch (with a grown-up)" },
    keywords: ["scratch", "blocks", "block coding", "mit", "sprite", "green flag"] },

  { id: "pico-blink", track: "pi", band: "b2", emoji: "🟢", time: "15 minutes",
    title: "Raspberry Pi Pico: blink with Python (simulator)",
    goal: "See Python code switch a light on and off.",
    need: ["This website"],
    steps: [
      "Raspberry Pi Pico is a small board, like Arduino. It can run MicroPython, a small version of the Python language.",
      "Open the Pico Lab. Press Start.",
      "The code says led.on(), then wait, then led.off(). The LED blinks!",
      "Python reads almost like English. Can you find the word 'sleep'? It means wait."
    ],
    code: "from picozero import pico_led\nfrom time import sleep\n\nwhile True:\n    pico_led.on()\n    sleep(1)\n    pico_led.off()\n    sleep(1)",
    didit: "You read Python code! It is used by scientists, game makers and robot builders.",
    lab: "pico",
    keywords: ["pico", "python", "micropython", "picozero", "sleep", "blink"] },

  { id: "pi-python", track: "pi", band: "b3", emoji: "🐍", time: "30 minutes",
    title: "Python on Pico with Thonny",
    goal: "Learn the steps to run your own Python on a real Pico.",
    need: ["Raspberry Pi Pico with a micro-USB cable", "A computer with Thonny (free, beginner Python editor from thonny.org)", "A grown-up or teacher"],
    steps: [
      "Your grown-up installs Thonny on the computer.",
      "Hold the BOOTSEL button on the Pico and plug in the USB cable. Then let go.",
      "In Thonny, click the bottom-right corner and choose 'MicroPython (Raspberry Pi Pico)'. Thonny can install MicroPython for you.",
      "Type the blink code from the Pico Lab. (Install the picozero library from Thonny's Tools → Manage packages, or use machine.Pin.)",
      "Press the green Run button. The small LED on the Pico blinks!",
      "Change sleep(1) to sleep(0.2). What happens?"
    ],
    code: "from machine import Pin\nfrom time import sleep\n\nled = Pin(\"LED\", Pin.OUT)   # Pico W / Pico 2 W; on a plain Pico use Pin(25, Pin.OUT)\n\nwhile True:\n    led.toggle()\n    sleep(0.5)",
    didit: "Fantastic! You ran Python on a real microcontroller.",
    safety: ["Power only from the computer's USB.", "Unplug before connecting any wires.", "No soldering: buy a Pico with headers already fitted, or ask a grown-up."],
    lab: "pico",
    keywords: ["thonny", "pico", "bootsel", "micropython", "machine pin", "python"] },

  { id: "gpiozero", track: "pi", band: "b3", emoji: "🖥️", time: "40 minutes", adult: true,
    title: "Raspberry Pi computer + LED with gpiozero",
    goal: "Control an LED from a full Raspberry Pi computer.",
    need: ["Raspberry Pi computer with Raspberry Pi OS, screen, keyboard, mouse", "Official power supply (a grown-up plugs it in)", "Breadboard, 1 LED, 1 resistor (220–330 ohm), 2 jumper wires", "A grown-up or teacher"],
    steps: [
      "Switch the Pi OFF before wiring.",
      "With your grown-up: connect the LED's long leg, through the resistor, to GPIO 17. Connect the short leg to a GND pin. (Use a pin diagram from the official Raspberry Pi documentation.)",
      "Switch the Pi on. Open Thonny from the menu.",
      "Type the code below and press Run.",
      "The LED blinks! gpiozero is a free library that makes this simple."
    ],
    code: "from gpiozero import LED\nfrom time import sleep\n\nled = LED(17)\n\nwhile True:\n    led.on()\n    sleep(1)\n    led.off()\n    sleep(1)",
    didit: "Super engineer! You controlled the real world with Python.",
    safety: ["A grown-up plugs the power supply into the wall socket.", "Never connect anything to the Pi's 5V pin and a GPIO pin together.", "Switch OFF before changing wires."],
    keywords: ["gpiozero", "gpio", "raspberry pi os", "breadboard", "led 17"] }
];

/* Kid-language word book. */
KRL.glossary = [
  ["🤖", "Robot", "A machine that can sense, think and act by itself."],
  ["👀", "Sensor", "A part that helps a robot notice things, like light, distance or touch."],
  ["⚙️", "Motor", "A part that spins to make wheels, arms or propellers move."],
  ["🧠", "Microcontroller", "A tiny computer chip that runs one program again and again. Arduino and Pico have one."],
  ["💡", "LED", "A tiny light. It needs a resistor so it does not burn out."],
  ["🟫", "Resistor", "A small part that slows down electricity to protect other parts."],
  ["🔁", "Circuit", "A full loop that electricity flows around."],
  ["📝", "Code / Program", "Clear steps that a computer or robot follows exactly."],
  ["📜", "Sketch", "The name for an Arduino program."],
  ["🔂", "Loop", "Doing the same steps again and again."],
  ["❓", "IF-THEN rule", "If something is true, then do this. Robots use these to decide."],
  ["🚁", "Drone", "A flying robot, usually with 4 propellers."],
  ["🌀", "Propeller", "Spinning blades that push air to make lift."],
  ["⬆️", "Lift", "The upward push that keeps a drone in the air."],
  ["🍓", "Raspberry Pi", "A tiny, low-cost computer for learning and making."],
  ["🟢", "Raspberry Pi Pico", "A small board, like Arduino, that runs MicroPython."],
  ["🐍", "Python", "A coding language that reads almost like English."],
  ["🐱", "Scratch", "A free block coding tool that started at MIT."],
  ["🎯", "Reward", "Points a learning robot gets. Good moves get more points."],
  ["🧭", "Explore", "Trying a random move to discover something new."],
  ["🍬", "Greedy", "Always picking the move that looks best right now, with no random tries."],
  ["🔢", "Q-value", "The robot's score for 'how good is this move from this box'."],
  ["🎲", "Epsilon (curiosity)", "How often the robot tries a random move while practising. 1 means always, 0.05 means rarely."],
  ["🏋️", "Training", "Letting the robot practise many times so it learns."],
  ["🧪", "Simulator", "A pretend version on a screen, so you can try things safely without real parts."],
  ["🔋", "LiPo battery", "A powerful battery used in drones. Only grown-ups charge or handle it."]
];

/* Robo Dost answers. Each answer is short, kind and points back to a page. */
KRL.faq = [
  { q: "What is the purpose of the maze?", keys: ["purpose", "maze for", "why maze", "what is maze", "what does the maze", "maze game", "point of", "goal of maze", "what is this game", "aim"],
    a: "The maze shows how a robot can LEARN by itself. Nobody tells the blue robot the way. It tries again and again, gets points, and slowly finds the best path from S (start) to G (the star). This is called Q-learning.", link: "#/maze" },
  { q: "How do I train the robot?", keys: ["how to train", "how do i train", "train", "training", "practise", "practice", "how to use", "how does it learn", "steps"],
    a: "Easy! 1) Press 'Practise 100 times'. 2) Press 'Practise 1,000 times' for more practice. 3) Watch 'Reached the star' go up. 4) Tick 'Show arrows' to see what it learnt. 5) Press 'Go the best way (greedy)' to watch it walk to the star.", link: "#/maze" },
  { q: "What is greedy?", keys: ["greedy", "run greedy", "greedy mean", "what is greedy", "greed"],
    a: "Greedy means 'always pick what looks best right now'. Like always taking the biggest laddoo on the plate! After training, the robot looks at its scores in each box and takes the best one, with no random tries. If it has not practised enough, greedy can bump into a wall. Then practise more.", link: "#/maze" },
  { q: "What is epsilon?", keys: ["epsilon", "curiosity", "random", "explore", "exploring"],
    a: "Epsilon is the robot's curiosity number. While practising, it sometimes tries a random move to explore. It starts at 1.000 (always random) and goes down to 0.050 (almost always uses what it learnt).", link: "#/maze" },
  { q: "What are the points?", keys: ["points", "reward", "score", "q value", "q-value", "minus", "plus 100"],
    a: "The robot gets +100 for reaching the star, −1 for every step, and −10 for bumping a wall. So it learns to reach the star quickly without bumping. Its score for each move is called a Q-value.", link: "#/maze" },
  { q: "Why did my robot hit a wall?", keys: ["hit a wall", "hit wall", "stuck", "not working", "bump", "failed", "doesn't reach", "does not reach"],
    a: "It has not practised enough yet. Press 'Practise 1,000 times' one or two more times, then press 'Go the best way (greedy)' again.", link: "#/maze" },
  { q: "What is Q-learning?", keys: ["q-learning", "q learning", "reinforcement", "machine learning", "ai", "artificial intelligence"],
    a: "Q-learning is a way for a computer to learn by trial and error, using points. Good moves get more points. After lots of practice, the robot knows the best move in every box. Try it in the Maze Lab!", link: "#/lesson/q-learning" },
  { q: "What is a robot?", keys: ["what is a robot", "robot mean", "define robot", "robot"],
    a: "A robot is a machine that can Sense, Think and Act by itself. It notices things with sensors, decides with its computer brain, and moves with motors.", link: "#/lesson/what-is-a-robot" },
  { q: "What is a drone?", keys: ["what is a drone", "drone", "quadcopter"],
    a: "A drone is a flying robot. Most drones have 4 propellers that push air down to make lift. Only grown-ups fly real drones.", link: "#/lesson/what-is-a-drone" },
  { q: "Can I fly a drone?", keys: ["can i fly", "fly a drone", "fly drone", "my drone", "buy drone", "drone near"],
    a: "Real drones are flown only by grown-ups, or with a grown-up holding the controller with you. Never fly near people, animals, roads, houses or airports. You can practise safely in the Drone Sky game!", link: "#/lab/drone" },
  { q: "What is Arduino?", keys: ["what is arduino", "arduino"],
    a: "Arduino is a small board with a tiny computer chip. You write a program called a sketch, and it can blink lights, beep and move motors. Try the Blink Lab!", link: "#/track/arduino" },
  { q: "What is Raspberry Pi?", keys: ["what is raspberry", "raspberry pi", "raspberry", "pi"],
    a: "Raspberry Pi is a tiny, low-cost computer. Raspberry Pi Pico is a smaller board that runs MicroPython code. Try the Pico Lab!", link: "#/track/pi" },
  { q: "What is Wokwi?", keys: ["wokwi"],
    a: "Wokwi is a free online electronics simulator for Arduino and Pico. Its own rules say users must be 13 or older, so younger children should use our Play Labs instead. Older students can open Wokwi with a teacher.", link: "#/wokwi" },
  { q: "Which lessons are for my class?", keys: ["my class", "class 1", "class 2", "class 3", "class 4", "class 5", "class 6", "class 7", "class 8", "which lesson", "start", "where to start", "begin"],
    a: "Tap 'My Class' at the top and choose your class from 1 to 8. I will show you lessons that are right for your age.", link: "#/classes" },
  { q: "What is an LED?", keys: ["led", "light"], a: "An LED is a tiny light. It needs a resistor so it does not burn out. Try switching one on in the Light Lab!", link: "#/lab/button-led" },
  { q: "What is a sensor?", keys: ["sensor", "sensors", "ultrasonic"], a: "A sensor helps a robot notice the world: light, distance, touch or temperature. A distance sensor works like a bat, listening for echoes.", link: "#/lesson/robot-senses" },
  { q: "What is Scratch?", keys: ["scratch", "block coding", "blocks"], a: "Scratch is a free block coding tool that started at MIT. You snap blocks together to make things move. Use it with a grown-up.", link: "#/lesson/scratch-pi" },
  { q: "Is it safe?", keys: ["safe", "safety", "danger", "dangerous", "hurt", "battery", "batteries", "lipo", "solder", "soldering", "plug", "socket"],
    a: "Safety first! Never touch plug points or mains wires. Only grown-ups handle drone batteries and soldering irons. Real hardware always needs a grown-up. Read the Safety page.", link: "#/safety" },
  { q: "What is code?", keys: ["code", "coding", "program", "programming"], a: "Code is a list of clear steps that a computer or robot follows exactly. Try the Robot Path game to code with arrows!", link: "#/lab/robot-path" }
];

KRL.safety = [
  ["🧑‍🏫", "Grown-up first", "Always have a parent or teacher with you for any real kit, drone or computer wiring."],
  ["🔌", "No plug points", "Never touch wall sockets, mains wires or open chargers. Arduino and Pico get power only from USB."],
  ["🚁", "Drones are for grown-ups", "Never fly near people, animals, roads, houses or airports. Never touch propellers."],
  ["🔋", "Batteries", "Only grown-ups charge or handle drone (LiPo) batteries. Keep coin batteries away from small children: they are very dangerous if swallowed."],
  ["🔥", "No soldering here", "This site does not ask children to solder. Use plug-in kits and breadboards."],
  ["✂️", "Sharp things", "A grown-up does the cutting. Use child-safe scissors."],
  ["🙈", "Stay private", "Do not share your name, school, photo, phone or address online, even with a chatbot."],
  ["💧", "Dry hands", "Keep water and drinks away from electronics."],
  ["🛑", "Switch off", "Switch off and unplug before changing wires."]
];

/* Open-source and MIT tools we researched (Nov 2026). Licences checked on GitHub. */
KRL.credits = {
  used: [
    { name: "wokwi-elements (Wokwi)", url: "https://github.com/wokwi/wokwi-elements", license: "MIT", how: "The LED, button, Arduino Uno, servo, knob, buzzer and distance-sensor pictures in our Play Labs. Copied unchanged from the npm package @wokwi/elements 1.9.2, with its licence file in /vendor/wokwi-elements. The bundle includes Lit (BSD-3-Clause, Google LLC)." }
  ],
  linked: [
    { name: "Scratch (MIT Media Lab, now the Scratch Foundation)", url: "https://scratch.mit.edu/", repo: "https://github.com/scratchfoundation/scratch-editor", license: "Editor code: AGPL-3.0. Scratch name and cat are trademarks of the Scratch Foundation.", how: "Linked only, for Class 3+ with a grown-up." },
    { name: "MIT App Inventor", url: "https://appinventor.mit.edu/", repo: "https://github.com/mit-cml/appinventor-sources", license: "Apache-2.0", how: "Linked for teachers as a next step (make phone apps with blocks)." },
    { name: "Blockly (Raspberry Pi Foundation)", url: "https://github.com/RaspberryPiFoundation/blockly", license: "Apache-2.0", how: "Researched as a future block-coding editor. Not used yet." },
    { name: "Scratch Blocks", url: "https://github.com/scratchfoundation/scratch-blocks", license: "Apache-2.0", how: "Researched. Not used yet." },
    { name: "Wokwi simulator", url: "https://wokwi.com/", license: "Proprietary online service, free for personal non-commercial use, users must be 13+ (wokwi.com/legal/terms)", how: "Linked only, from the Wokwi (13+) page. Not embedded." },
    { name: "avr8js (Wokwi)", url: "https://github.com/wokwi/avr8js", license: "MIT", how: "Researched: an Arduino chip simulator in JavaScript. Possible future upgrade." },
    { name: "rp2040js (Wokwi)", url: "https://github.com/wokwi/rp2040js", license: "MIT", how: "Researched: a Raspberry Pi Pico emulator in JavaScript. Possible future upgrade." },
    { name: "Arduino IDE 2", url: "https://github.com/arduino/arduino-ide", license: "AGPL-3.0", how: "Recommended for real boards (installed by a grown-up from arduino.cc)." },
    { name: "MicroPython", url: "https://github.com/micropython/micropython", license: "MIT", how: "Language used in our Pico lessons." },
    { name: "Thonny", url: "https://github.com/thonny/thonny", license: "MIT", how: "Recommended beginner Python editor." },
    { name: "picozero", url: "https://github.com/RaspberryPiFoundation/picozero", license: "MIT", how: "Beginner Pico library used in our Python examples." },
    { name: "gpiozero", url: "https://github.com/gpiozero/gpiozero", license: "BSD-3-Clause", how: "Raspberry Pi library used in our Class 6–8 example." },
    { name: "Snap! (UC Berkeley)", url: "https://github.com/jmoenig/Snap", license: "AGPL-3.0", how: "Researched block-coding alternative. Not used." },
    { name: "micro:bit Python Editor", url: "https://github.com/microbit-foundation/python-editor-v3", license: "MIT", how: "Researched. Not used." },
    { name: "Microsoft MakeCode Arcade", url: "https://github.com/microsoft/pxt-arcade", license: "MIT", how: "Researched. Not used." },
    { name: "OpenBot (smartphone robots)", url: "https://github.com/ob-f/OpenBot", license: "MIT", how: "Researched for Class 6–8 clubs. Not used." },
    { name: "Otto DIY robot libraries", url: "https://github.com/OttoDIY/OttoDIYLib", license: "GPL-3.0", how: "Researched. Not used." },
    { name: "Webots robot simulator", url: "https://github.com/cyberbotics/webots", license: "Apache-2.0", how: "Researched for teachers. Not used." },
    { name: "Gazebo (gz-sim)", url: "https://github.com/gazebosim/gz-sim", license: "Apache-2.0", how: "Researched for advanced students. Not used." },
    { name: "PX4 Autopilot", url: "https://github.com/PX4/PX4-Autopilot", license: "BSD-3-Clause", how: "Researched: real drone flight software. For adults only. Not used." },
    { name: "ArduPilot", url: "https://github.com/ArduPilot/ardupilot", license: "GPL-3.0", how: "Researched: real drone flight software. For adults only. Not used." },
    { name: "Crazyflie firmware (Bitcraze)", url: "https://github.com/bitcraze/crazyflie-firmware", license: "GPL-3.0", how: "Researched: small educational drone. Not used." },
    { name: "DJITelloPy", url: "https://github.com/damiafuentes/DJITelloPy", license: "MIT", how: "Researched: Python for Tello toy drones. For supervised Class 6–8 clubs. Not used." },
    { name: "Raspberry Pi Foundation projects", url: "https://projects.raspberrypi.org/en", license: "See each project page", how: "Linked for teachers. No content copied." }
  ]
};
