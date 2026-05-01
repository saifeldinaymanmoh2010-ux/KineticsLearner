export const notesData = [
  {
    title: "Quantities and Units",
    items: [
      "The difference between mass and weight: Mass is the amount of matter (kg). Weight is the Force due to gravity (N).",
      "The difference between speed and velocity: Speed is how far we travel in a certain amount of time. Velocity is speed combined with direction.",
    ]
  },
  {
    title: "What is Kinematics?",
    items: [
      "Kinematics is the description and analysis of the motion of an object without studying the cause of the motion."
    ]
  },
  {
    title: "SI Units",
    table: [
      { quantity: "Speed", unit: "m/s" },
      { quantity: "Acceleration", unit: "m/s²" },
      { quantity: "Force", unit: "N" },
      { quantity: "Energy", unit: "J" },
      { quantity: "Momentum", unit: "kg·m/s" },
    ]
  },
  {
    title: "Graphs",
    items: [
      "Plot the independent variable on the x-axis and the dependent variable on the y-axis.",
      "Equation of a line: y = mx + b",
      "Quantitative analysis: Area under graph (e.g., S = vt)"
    ]
  },
  {
    title: "Scalars vs Vectors",
    items: [
      "A scalar is any quantity that has a magnitude but does not have a direction.",
      "A vector is any quantity that has magnitude and a direction associated with it.",
      "Vectors are normally represented as arrows, the length of the line represents the magnitude of the vector.",
      "In 1 dimension, we can only have two opposite directions (left/right, up/down). We can indicate direction using positive and negative numbers.",
      "The negative sign reverses the direction. If motion to the right is positive, negative values mean opposite direction (to the left)."
    ]
  }
];

export const flashcardsData = [
  { question: "What is the difference between mass and weight?", answer: "Mass is the amount of matter (kg), while weight is the force due to gravity (N)." },
  { question: "What is the difference between speed and velocity?", answer: "Speed is how far we travel in a certain amount of time. Velocity is speed combined with direction." },
  { question: "Define Kinematics.", answer: "The description and analysis of the motion of an object without studying the cause of the motion." },
  { question: "What is the SI Unit for Acceleration?", answer: "m/s²" },
  { question: "What is the SI Unit for Momentum?", answer: "kg·m/s" },
  { question: "Where do you plot the independent and dependent variables on a graph?", answer: "Independent variable on the x-axis, dependent variable on the y-axis." },
  { question: "What does the area under a velocity-time graph represent?", answer: "Displacement / Distance (S = vt)" },
  { question: "What is a scalar quantity?", answer: "Any quantity that has a magnitude but does not have a direction." },
  { question: "What is a vector quantity?", answer: "Any quantity that has magnitude and a direction associated with it." },
  { question: "In 1D motion, what does a negative sign indicate for a vector?", answer: "It reverses the direction (e.g., if right is positive, negative is left)." }
];

export const quizData = [
  {
    question: "Which of the following describes mass?",
    options: ["Force due to gravity", "Amount of matter", "Speed combined with direction", "How far we travel"],
    correct: 1,
    explanation: "Mass is the amount of matter in an object, usually measured in kilograms (kg). Weight is the force due to gravity."
  },
  {
    question: "Acceleration is measured in what SI unit?",
    options: ["m/s", "N", "m/s²", "J"],
    correct: 2,
    explanation: "Acceleration is the rate of change of velocity, measured in meters per second squared (m/s²)."
  },
  {
    question: "Which of the following is a scalar quantity?",
    options: ["Velocity", "Force", "Speed", "Momentum"],
    correct: 2,
    explanation: "Speed is a scalar quantity because it only has magnitude, whereas velocity, force, and momentum are vector quantities (they have both magnitude and direction)."
  },
  {
    question: "Kinematics studies the motion of an object without studying its:",
    options: ["Velocity", "Acceleration", "Cause", "Direction"],
    correct: 2,
    explanation: "Kinematics focuses on describing how objects move (using concepts like velocity and acceleration) without considering the forces that cause the motion."
  },
  {
    question: "When plotting a graph, which axis is used for the dependent variable?",
    options: ["x-axis", "y-axis", "z-axis", "It doesn't matter"],
    correct: 1,
    explanation: "The independent variable is generally plotted on the x-axis, while the dependent variable is plotted on the y-axis."
  },
  {
    question: "What does the length of a vector arrow represent?",
    options: ["Direction", "Cause", "Magnitude", "Negative sign"],
    correct: 2,
    explanation: "In a vector representation, the length of the arrow signifies the magnitude of the vector, while the way it points indicates its direction."
  }
];
