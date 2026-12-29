export const portfolioData = {
  personal: {
    name: "Bruk Gebregziabher",
    title: "Robotics & AI Engineer",
    subtitle: "Autonomous Navigation • SLAM • Vision-Language-Action Models",
    email: "bruk@signalbotics.com",
    phone: "+4915252074355",
    location: "Germany",
    linkedin: "https://linkedin.com/in/bruk-g",
    github: "https://github.com/brukg",
    x: "https://x.com/bruk_phi",
    summary:
      "Experienced Robotics Engineer specializing in autonomous navigation, SLAM, and Vision-Language-Action models for humanoid and mobile robots. Strong background in ROS2, sensor fusion, and real-time systems with publications at ICRA and IRCE conferences.",
  },

  skills: {
    primary: [
      { name: "ROS2", category: "Robotics" },
      { name: "Python", category: "Programming" },
      { name: "C++", category: "Programming" },
      { name: "SLAM", category: "Navigation" },
      { name: "Computer Vision", category: "Perception" },
      { name: "Sensor Fusion", category: "Perception" },
    ],
    technical: {
      "Navigation & SLAM": [
        "RTABMAP",
        "CARTOGRAPHER",
        "AMCL",
        "ISAAC-VSLAM",
        "KISS-ICP",
        "Nav2",
      ],
      "Planning & Control": [
        "MoveIt",
        "RRT",
        "PRM",
        "A*",
        "DWA",
        "MPPI",
        "MPC",
        "Pure Pursuit",
        "PID",
        "Dijkstra",
        "Theta*",
        "cuRobo",
      ],
      "ML & Vision": ["OWL-ViT", "YOLO", "SAM", "CNNs", "TensorRT"],
      Simulation: ["Isaac Sim", "Isaac Lab", "Gazebo", "PyBullet"],
      "Design & Tools": ["Fusion 360", "Blender (Phobos)", "MATLAB", "Simulink"],
      Hardware: [
        "NVIDIA Jetson (Xavier, Orin)",
        "LiDAR",
        "IMU",
        "Stereo Vision",
        "CANopen",
        "VTOL",
      ],
      "VLA Frameworks": ["ACT", "OpenPI", "SmolVLA", "XVLA", "Gr00t"],
      "World Action Models": ["Zero-WAM", "WATCH", "Flex-π"],
    },
  },

  experience: [
    {
      title: "AI and Robotics Engineer",
      company: "Neura Robotics",
      location: "Germany",
      period: "June 2025 – Present",
      highlights: [
        "Developing autonomous navigation systems for bimanual mobile robots (MIPA, 4NE-1)",
        "Building Vision-Language-Action models from data collection to model architecture",
        "Working with Isaac Lab, Isaac Sim, ACT, OpenPI, SmolVLA, XVLA, and Gr00t frameworks",
      ],
    },
    {
      title: "Senior Robotics Engineer - VSLAM",
      company: "Biel Glasses",
      location: "Barcelona, Spain",
      period: "Oct 2023 – May 2025",
      highlights: [
        "Directed creation of Visual SLAM system for precise outdoor navigation with 6DOF tracking",
        "Developed multi-sensor fusion strategy combining stereo vision, IMUs, and GPS",
        "Configured NVIDIA Jetson platforms (XAVIER and ORIN) for efficient on-device AI processing",
        "Applied optimization tools (GTSAM, g2o) for real-time mapping and localization",
        "Boosted performance across varied and unpredictable terrains, improving operational reliability and safety",
      ],
    },
    {
      title: "Robotics Engineer - Autonomy Engineer",
      company: "TAVIL IND, S.A.U.",
      location: "Girona, Spain",
      period: "Feb 2023 – Sep 2023",
      highlights: [
        "Developed comprehensive autonomy solutions for industrial AMRs (forklifts)",
        "Integrated LiDAR, IMU, and odometry for robust perception systems tailored for industrial forklifts",
        "Implemented DWA and MPPI control strategies for real-time path planning",
        "Engineered CANopen communication protocols for reliable system integration",
        "Collaborated with cross-functional teams to scale up robotic system deployments",
      ],
    },
    {
      title: "Robotics Engineer - Sensor Fusion",
      company: "Romb Technologies",
      location: "Zagreb, Croatia",
      period: "Jul 2022 – Oct 2022",
      highlights: [
        "Specialized in multi-sensor fusion achieving sub-centimeter level noise reduction",
        "Developed sophisticated sensor fusion algorithm minimizing environmental noise",
        "Enabled implementation of precise control algorithms reducing jerk in forklift operations",
      ],
    },
    {
      title: "Internship - Task Planning",
      company: "Girona Underwater Robotics Lab (CIRS)",
      location: "Girona, Spain",
      period: "Jun 2022 – Aug 2022",
      highlights: [
        "Developed AI-driven task planning algorithms using PDDL and Behaviour Trees for an underwater robot with dual robotic arms",
        "Targeted precise underwater metal inspection tasks",
        "Enhanced the AUV's ability to perform complex inspection tasks autonomously, contributing to safer underwater surveys",
      ],
    },
    {
      title: "CEO & Founder",
      company: "Signal Technologies",
      location: "Mekelle, Ethiopia",
      period: "Oct 2019 – May 2022",
      highlights: [
        "Founded and led software development startup",
        "Managed team and led technical projects",
      ],
    },
    {
      title: "Senior Software Engineer and Team Lead",
      company: "Swarm Cybersecurity",
      location: "Mekelle, Ethiopia",
      period: "Apr 2019 – Apr 2021",
      highlights: [
        "Led PaaS development for national digital identity management system",
      ],
    },
    {
      title: "Computer Science Lecturer",
      company: "Mekelle University",
      location: "Mekelle, Ethiopia",
      period: "Jul 2017 – Jun 2021",
      highlights: [
        "Taught advanced courses in computer science",
        "Mentored over 200 students and guided 20+ projects",
      ],
    },
  ],

  education: [
    {
      degree: "M.Sc. Intelligent Field Robotic Systems",
      specialization: "Multi-Robot Systems and Aerial Robotics",
      institution: "University of Girona & University of Zagreb (IFRoS)",
      gpa: "8.86/10",
      thesis: "Multi Object Tracking for Predictive Collision Avoidance",
      coursework: [
        "Computer Vision",
        "Manipulation",
        "Probabilistic Robotics",
        "Task/Motion Planning",
        "Machine Learning",
        "Aerial Robotics",
        "Multi Robot Systems",
      ],
    },
    {
      degree: "B.Sc. Computer Science and Engineering",
      institution: "Mekelle Institute of Technology - Mekelle University",
      gpa: "3.93/4.0",
      coursework: [
        "Embedded Systems",
        "C/C++",
        "Microcontrollers",
        "Digital Electronics",
        "Operating Systems",
        "Probability Theory",
        "Numerical Methods",
      ],
    },
  ],

  publications: [
    {
      title:
        "Predictive Collision Avoidance Via Probabilistic Multi-Object Tracking in Dynamic Environments",
      venue:
        "2026 IEEE International Conference on Cybernetics and Intelligent Systems / Robotics, Automation and Mechatronics (CIS-RAM)",
      year: "2026",
      type: "Conference",
      link: "https://ieeexplore.ieee.org/abstract/document/11667923/",
    },
    {
      title:
        "VQA-driven Event Maps for Assistive Navigation for People with Low Vision in Urban Environments",
      venue:
        "2025 IEEE International Conference on Robotics and Automation (ICRA)",
      year: "2025",
      type: "Conference",
      link: "https://ieeexplore.ieee.org/abstract/document/11128754/",
    },
    {
      title:
        "Forecast-Driven MPC for Decentralized Multi-Robot Collision Avoidance",
      venue:
        "2025 IEEE International Conference on Intelligent Robotics and Control Engineering (IRCE)",
      year: "2025",
      type: "Conference",
      link: "https://ieeexplore.ieee.org/document/11203067",
    },
    {
      title:
        "Quantifying Motion Excitation for Metric Scale Observability in Monocular Visual-Inertial Odometry",
      year: "2026",
      type: "arXiv",
      link: "https://arxiv.org/abs/2603.26740",
    },
    {
      title:
        "OPTED: Open Preprocessed Trachoma Eye Dataset Using Zero-Shot SAM 3 Segmentation",
      year: "2026",
      type: "arXiv",
      link: "https://arxiv.org/abs/2603.06885",
    },
  ],

  projects: [
    {
      title: "Vision-Language-Action Models for Bimanual Robots",
      description:
        "End-to-end VLA pipeline from data collection to model deployment for bimanual mobile manipulation.",
      tags: ["Isaac Lab", "VLA", "ACT", "SmolVLA", "Gr00t"],
      type: "Professional",
    },
    {
      title: "VTOL Tilt-Rotor Aircraft",
      description:
        "Developed a VTOL tilt-rotor aircraft with ROS2-based autonomy flight stack leveraging ArduPilot.",
      tags: ["ROS2", "ArduPilot", "UAV", "Autonomous Navigation"],
      type: "Personal",
    },
    {
      title: "Multi-object Tracking and Collision Avoidance",
      description:
        "Real-time tracking and trajectory prediction using 2D LiDAR for autonomous collision avoidance. Validated through industrial tests.",
      tags: ["LiDAR", "Tracking", "Prediction", "Industrial"],
      link: "https://youtu.be/demo",
      type: "Research",
    },
    {
      title: "Autonomous UAV Landing on Docking Station",
      description:
        "Comprehensive autonomous landing using Behavior Trees and Twin Delayed DDPG (TD3) for adaptive response.",
      tags: ["Behavior Trees", "TD3", "Reinforcement Learning", "UAV"],
      type: "Research",
    },
    {
      title: "Swarm Formation Control",
      description:
        "Dynamic formation control algorithms for multi-robot systems with adaptive formations based on environmental cues.",
      tags: ["Multi-Robot", "Swarm", "Formation Control"],
      type: "Research",
    },
    {
      title: "Pose EKF SLAM",
      description:
        "Extended Kalman Filter based SLAM with pose graph optimization for reduced computational demands.",
      tags: ["SLAM", "EKF", "Pose Graph"],
      type: "Research",
    },
    {
      title: "Mobile Robot with Adaptive Manipulation",
      description:
        "Adaptive motion planning for a mobile manipulator picking objects from the ground using a RealSense stereo camera, integrating manipulation, SLAM, and task planning.",
      tags: ["Manipulation", "SLAM", "Task Planning", "RealSense"],
      type: "Research",
    },
    {
      title: "Fixed Wing UAV",
      description:
        "Autonomous control system for a fixed-wing UAV with waypoint navigation, automatic takeoff, and landing using GPS and inertial navigation.",
      tags: ["UAV", "GPS/INS", "Autonomous Flight"],
      type: "Research",
    },
    {
      title: "Autonomous Humanoid Soccer Robot",
      description:
        "Designed humanoid robot for RoboCup with locomotion, ball detection, and strategic decision-making algorithms.",
      tags: ["Humanoid", "Computer Vision", "Motion Planning"],
      type: "Competition",
    },
    {
      title: "Meninet Platform",
      description: "Platform-as-a-Service built with Node.js, Express, and MongoDB.",
      tags: ["PaaS", "Node.js", "Express", "MongoDB"],
      type: "Professional",
    },
  ],

  demos: [
    // --- Landscape (16:9) ---
    {
      title: "Meta Quest 3 VR/MR Teleoperation",
      description:
        "Real-time whole-arm and dexterous finger teleoperation of 4NE-1 Wheels using Meta Quest 3 hand tracking on real hardware.",
      category: "Real Hardware",
      aspect: "landscape",
      poster: "/demos/thumbs/quest3-teleop-real.jpg",
      videoUrl: "https://drive.google.com/file/d/1xCznhCb9NP6umb5hj9WIT155mqKblPl9/preview",
      tags: ["4NE-1 Wheels", "Meta Quest 3", "Teleoperation", "Dexterous Hands"],
    },
    {
      title: "4NE-1 Humanoid Locomotion (Isaac Lab)",
      description:
        "Massively parallel reinforcement learning locomotion policy rollout across dozens of simulated 4NE-1 humanoids in NVIDIA Isaac Lab.",
      category: "Simulation",
      aspect: "landscape",
      poster: "/demos/thumbs/isaac-lab-locomotion-sim.jpg",
      videoUrl: "https://drive.google.com/file/d/1pBQR1h1KVJH74D6CjXw2GNtPQYQS5dMn/preview",
      tags: ["4NE-1", "Isaac Lab", "RL", "Locomotion"],
    },
    {
      title: "4NE-1 Manipulation Policy Rollout (Isaac Sim)",
      description:
        "Simulated policy rollout for single-arm picking and placing of an industrial part into a bin in NVIDIA Isaac Sim.",
      category: "Simulation",
      aspect: "landscape",
      poster: "/demos/thumbs/isaac-sim-manipulation-sim.jpg",
      videoUrl: "https://drive.google.com/file/d/1iMLnrexmHBsA4rDmF4C2uDUs7pK_yVLM/preview",
      tags: ["Isaac Sim", "Manipulation", "Policy Rollout", "4NE-1"],
    },
    {
      title: "MIPA Mobile Manipulator Pick & Place (Isaac Sim)",
      description:
        "Simulated manipulation rollout on the MIPA mobile bimanual platform grasping and placing an object into a transport tray.",
      category: "Simulation",
      aspect: "landscape",
      poster: "/demos/thumbs/isaac-sim-placement-sim.jpg",
      videoUrl: "https://drive.google.com/file/d/1lhRK-mVaL5Xy0tAL0QGO2n55JEsatDPx/preview",
      tags: ["Isaac Sim", "MIPA", "Mobile Manipulation"],
    },
    {
      title: "4NE-1 Bimanual Sequential Manipulation (Isaac Sim)",
      description:
        "True two-arm sequential manipulation in Isaac Sim: the left arm places a cylinder into a bin while the right arm transfers a cup onto a target pad.",
      category: "Simulation",
      aspect: "landscape",
      poster: "/demos/thumbs/isaac-sim-bimanual-sim.jpg",
      videoUrl: "https://drive.google.com/file/d/1bI2I31H7IQVNOaYWtBvRuNmFjSuibqNQ/preview",
      tags: ["Isaac Sim", "Bimanual", "4NE-1", "Manipulation"],
    },

    // --- Portrait (9:16) ---
    {
      title: "4NE-1 Wheels Shelf Pick & Place",
      description:
        "Autonomous bimanual grasping of a parcel from a shelf on 4NE-1 Wheels, mobile base transfer across the workspace, and coordinated placement onto a cabinet.",
      category: "Real Hardware",
      aspect: "portrait",
      poster: "/demos/thumbs/bimanual-shelf-pickplace-real.jpg",
      videoUrl: "https://drive.google.com/file/d/1HAHtLRJ32gkfWg3JPpGBDvOAKnxZvPF9/preview",
      tags: ["4NE-1 Wheels", "Bimanual", "Mobile Manipulation", "Real Hardware"],
    },
    {
      title: "4NE-1 Wheels Appliance Door Closing",
      description:
        "Real-hardware 4NE-1 Wheels reaching out to smoothly close an open dishwasher door and retracting cleanly.",
      category: "Real Hardware",
      aspect: "portrait",
      poster: "/demos/thumbs/bimanual-door-close-real.jpg",
      videoUrl: "https://drive.google.com/file/d/1ZbJrmveHw3KTspssBCFOTNom12IAlekE/preview",
      tags: ["4NE-1 Wheels", "Mobile Manipulation", "Contact-Rich", "Real Hardware"],
    },
    {
      title: "4NE-1 Wheels Autonomous Pick, Place & Bin Transport",
      description:
        "End-to-end autonomous pipeline on 4NE-1 Wheels: picking a metal pipe into a bin, grasping the loaded bin, and navigating back to the storage shelf.",
      category: "Real Hardware",
      aspect: "portrait",
      poster: "/demos/thumbs/4ne1-pick-place-real.jpg",
      videoUrl: "https://drive.google.com/file/d/1pSVAJKZV6o6FesPtJnk5QPOt7E6C_Nd6/preview",
      tags: ["4NE-1 Wheels", "VLA", "Autonomous Pick & Place", "Navigation"],
    },
    {
      title: "4NE-1 Wheels Autonomous Navigation",
      description:
        "Omnidirectional 4NE-1 Wheels platform transporting a payload across an industrial warehouse environment.",
      category: "Real Hardware",
      aspect: "portrait",
      poster: "/demos/thumbs/4ne1-navigation-real.jpg",
      videoUrl: "https://drive.google.com/file/d/1BktMgVYdnbqOMuJ1-emu9yXhOhrQiG9v/preview",
      tags: ["4NE-1 Wheels", "Navigation", "Mobile Base", "Real Hardware"],
    },
    {
      title: "Humanoid Teleoperation & VLA Data Collection",
      description:
        "Live operator teleoperation of a humanoid in a gantry paired with multi-camera feeds and digital-twin visualization for VLA training data collection.",
      category: "Real Hardware",
      aspect: "portrait",
      poster: "/demos/thumbs/teleop-data-collection-real.jpg",
      videoUrl: "https://drive.google.com/file/d/1urA1dmhssz8k5vLvLGPrAmY0a7bhJcEw/preview",
      tags: ["Teleoperation", "VLA", "Data Collection", "Digital Twin"],
    },
  ],
};
