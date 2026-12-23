// All the text on the site lives here. Edit this file to update your portfolio.
export const profile = {
  name: 'Thejashri S',
  email: 'thejashri.sush@gmail.com',
  collegeEmail: 'sthejaBTECH23@ced.alliance.edu.in',
  phone: '+91-9566366407',
  linkedin: 'https://www.linkedin.com/in/theja-shri-s-277377286',
  github: 'https://github.com/', // replace with your own profile, e.g. https://github.com/your-username
}

export const projects = [
  {
    id: 'distress', tab: 'Distress',
    title: 'Real-time distress recognition with wearable sensors',
    sense: 'Readings from multiple wearable sensors',
    decide: 'Recognises signs of distress in real time',
    act: 'Sends an alert through an API',
    tags: ['IoT', 'Python', 'Embedded systems', 'Sensors'],
    paper: { label: 'IEEE conference paper, 2026', url: 'https://doi.org/10.1109/ICICI68867.2026.11564917' },
  },
  {
    id: 'skin', tab: 'Skin lesion',
    title: 'Skin lesion diagnosis using deep learning and transfer learning',
    sense: 'An image of a skin lesion',
    decide: 'CNN models, including U-Net and MobileNetV3, analyse it',
    act: 'Returns a result in real time through an API',
    tags: ['Python', 'Deep learning', 'CNN', 'Transfer learning'],
    paper: { label: 'Journal paper, IJFMR, 2026' },
  },
  {
    id: 'energy', tab: 'Energy',
    title: 'Hybrid wireless energy harvesting system',
    sense: 'Piezoelectric, solar and RF sources',
    decide: 'Monitors the energy being harvested',
    act: 'Transmits power and reports through IoT monitoring',
    tags: ['Embedded systems', 'IoT', 'RF transmission'],
  },
  {
    id: 'farm', tab: 'Irrigation',
    title: 'Smart fertigation and irrigation system',
    sense: 'Field sensors',
    decide: 'Sensor-based automation with cloud monitoring',
    act: 'Controls water and fertiliser, also remotely',
    tags: ['IoT', 'Smart agriculture', 'Cloud'],
  },
  {
    id: 'fire', tab: 'Fire',
    title: 'Fire alarm with temperature and smoke detection',
    sense: 'Temperature and smoke sensors',
    decide: 'Detects a likely fire',
    act: 'Sends a real-time alert over Wi-Fi and the cloud',
    tags: ['IoT', 'Embedded systems', 'Wi-Fi'],
  },
  {
    id: 'devops', tab: 'Docker pipeline',
    title: 'Secure Docker image build and vulnerability scanning pipeline',
    sense: 'Application code run through GitHub Actions',
    decide: 'Pytest runs the tests and Trivy scans the image for vulnerabilities',
    act: 'Produces a tested and scanned Docker image',
    tags: ['Python', 'Flask', 'Docker', 'GitHub Actions', 'Pytest', 'Trivy'],
  },
  {
    id: 'brain', tab: 'Brain tumour', status: 'Ongoing major capstone',
    title: 'AI-based brain tumour segmentation, classification and 3D quantitative analysis from MRI',
    sense: 'MRI images of the brain',
    decide: 'U-Net and ResNet18 segment and classify the tumour',
    act: 'Aims to show 3D measurements and explain the result',
    tags: ['Python', 'PyTorch', 'U-Net', 'ResNet18', 'MRI image processing', '3D visualization', 'FastAPI', 'Explainable AI'],
  },
]

export const about = [
  'I am studying B.Tech Information Technology, specialising in Cloud Computing, at Alliance University, Bengaluru (2023 to 2027).',
  'My projects connect hardware to software: sensors and embedded systems on one side, Python, deep learning and cloud services on the other.',
  'Two of them led to research publications in 2026.',
]

export const papers = [
  { title: 'Real-time distress recognition using multi-sensor wearable devices', where: 'IEEE conference paper, 2026', url: 'https://doi.org/10.1109/ICICI68867.2026.11564917' },
  { title: 'Enhanced skin lesion diagnosis using deep learning', where: 'Journal paper, IJFMR, 2026' },
]

export const education = [
  ['2023 to 2027', 'B.Tech in Information Technology', 'Cloud Computing specialisation, Alliance University, Bengaluru. CGPA 8.2'],
  ['2023', '12th grade, CBSE', 'Nalandha International Public School, Hosur'],
  ['2021', '10th grade, CBSE', 'Nalandha International Public School, Hosur'],
]

export const skills = [
  ['Programming', ['Python', 'SQL', 'HTML', 'CSS', 'Data structures', 'OOP']],
  ['AI and machine learning', ['PyTorch', 'U-Net', 'ResNet18', 'FastAPI', 'Explainable AI', 'Computer vision', 'Image processing']],
  ['DevOps and cloud', ['Docker', 'Git', 'GitHub', 'GitHub Actions', 'Pytest', 'Trivy', 'Oracle Cloud', 'Microsoft Azure', 'AWS basics', 'Google Cloud']],
  ['Databases and more', ['MySQL', 'IoT', 'Networking basics']],
]

// [name, year, topic]. The topic drives the filter buttons
export const certificates = [
  ['AWS Solutions Architect Associate, Infosys Springboard', 2026, 'Cloud'],
  ['Essentials of Cloud Computing, Infosys Springboard', 2026, 'Cloud'],
  ['Oracle Cloud Infrastructure 2025 AI Foundations Associate, Oracle, 26 April 2026', 2026, 'AI'],
  ['Microsoft Azure AI Fundamentals', 2025, 'AI'],
  ['AWS Cloud Technical Essentials', 2025, 'Cloud'],
  ['AI Principles with Edge Computing', 2025, 'AI'],
  ['DevOps on AWS: Code, Build, Test', 2024, 'DevOps'],
  ['DevOps on AWS: Release and Deploy', 2024, 'DevOps'],
  ['DevOps on AWS: Operate and Monitor', 2024, 'DevOps'],
  ['Fundamentals of Network Communication', 2024, 'Networking'],
]

export const awards = [
  ['First prize, Adaptune', 'TECHFINIX 26, Paavai Engineering College, 2026'],
  ['First prize, Paper presentation', 'TECHFINIX 26, Paavai Engineering College, 2026'],
]

export const competitions = [
  'Alliance One 2.0 (2024)',
  'NAVITANTRIKS (12 to 13 March 2025)',
  "PRAKALP'25 (15 March 2025)",
  'Code Breakers (10 to 11 September 2026)',
  'Project Expo (10 to 11 September 2026)',
]

export const workshops = [
  'Annual Science Expo, Amrita Vishwa Vidyapeetham (2024)',
  'Sustainable Tech Hackathon, MG Institute of Rural Energy (2024)',
  'LLaMA Models Workshop, Sahaj Software (2024)',
]

export const conference = {
  name: 'ICICI 2026 conference',
  title: 'A deep learning driven framework for real-time weapon detection and behavioural threat assessment in CCTV networks',
  result: 'Paper presentation certificate',
}
