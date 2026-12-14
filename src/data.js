export const profile = {
  name: 'Nouha MADIEN', title: 'Full-Stack Developer', location: 'Dar Fadhal, La Soukra, Ariana', email: 'madiennouha96@gmail.com',
  github: 'https://github.com/MadienNouha1', linkedin: 'https://linkedin.com/in/nouhamadien', cv: '/CV_Nouha_Madien.pdf', image: '/images/graduation-portrait.png',
  headline: 'Full-Stack Developer building intelligent web applications.',
  intro: 'I am a recent computer science graduate with a professional master’s degree in Intelligent Web Applications. I build responsive web experiences and am seeking opportunities in full-stack development and AI.'
};
export const skillGroups = [
  { title: 'Frontend', icon: '◈', skills: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Responsive design'] },
  { title: 'Backend', icon: '⌘', skills: ['Node.js', 'Express.js', 'REST APIs', 'Python', 'FastAPI'] },
  { title: 'Data', icon: '▤', skills: ['SQL Server', 'MySQL'] },
  { title: 'Tools & infrastructure', icon: '⌁', skills: ['Git', 'Docker', 'Jenkins', 'Terraform', 'Monitoring tools'] }
];
export const projects = [
  { id: 'mycbs', name: 'MyCBS', category: 'Healthcare · PWA', year: 'Featured', description: 'A clinic management web and mobile Progressive Web App designed to bring clinic workflows and role-based spaces together, with an AI-powered FAQ and orientation chatbot.', tags: ['React', 'Node.js', 'Express', 'SQL Server', 'AI'], visual: 'medical', visualImage: '/images/mycbs-homepage.png', problem: 'Clinic teams need a clear digital space for information and day-to-day workflows.', objectives: 'Build an accessible web and mobile experience with role-aware spaces and helpful orientation.', features: 'Role-based spaces, workflow management, and an AI-powered FAQ/orientation chatbot.', architecture: 'React client with a Node.js and Express API backed by SQL Server.', challenges: 'Balancing workflow clarity, permissions, and approachable chatbot guidance.', lessons: 'Role-aware information architecture makes complex tools easier to navigate.', repo: '', demo: '' },
  { id: 'cogarde', name: 'CoGarde', category: 'Web application', year: 'Project', description: 'A childcare platform built with Angular and Spring Boot, with separate experiences for parents and nannies.', tags: ['Angular', 'Spring Boot'], visual: 'cogarde', visualImage: '/images/cogarde-homepage.png', problem: 'Help families and nannies find a clear starting point for using the childcare platform.', objectives: 'Present distinct entry points for parents and nannies.', features: 'Homepage with separate parent and nanny pathways.', architecture: 'Angular frontend and Spring Boot backend.', challenges: 'Make the two user pathways easy to identify.', lessons: 'Clear role-based entry points help users choose the right path.', repo: '', demo: '' },
  { id: 'rock-paper-scissors', name: 'Rock Paper Scissors', category: 'AI · Computer vision', year: 'Project', description: 'An image classification project that uses a simple CNN to recognize rock, paper, and scissors hand gestures and display prediction confidence scores.', tags: ['AI', 'Computer vision', 'CNN', 'Image classification'], visual: 'rps', visualImage: '/images/rock-paper-scissors.png', visualImageLayout: 'portrait', problem: 'Recognize rock, paper, and scissors hand gestures from an image.', objectives: 'Classify an uploaded hand gesture with a simple CNN and show the confidence scores for each class.', features: 'Image analysis, predicted gesture, and probability bars for rock, paper, and scissors.', architecture: 'A simple CNN model classifies the input image into one of the three gesture classes.', challenges: 'Distinguish hand gestures and present the model confidence clearly.', lessons: 'Showing the scores for every class helps make each prediction easier to interpret.', repo: '', demo: '' },
  { id: 'devops', name: 'DevOps Projects', category: 'Infrastructure · Collection', year: 'Collection', description: 'A collection of practical projects involving containerization, CI, infrastructure as code, and observability.', tags: ['Docker', 'Jenkins', 'SonarQube', 'Terraform', 'AWS', 'Prometheus', 'Grafana'], visual: 'terminal', visualImage: '/images/devops-pipeline.jpg', problem: 'Add the operational problems explored in these projects.', objectives: 'Add the goals for each practical exercise.', features: 'Add verified pipeline, infrastructure, and observability features.', architecture: 'Add the architecture for each project.', challenges: 'Add implementation challenges.', lessons: 'Add lessons learned.', repo: '', demo: '' },
  { id: 'agroart', name: 'AgroArt', category: 'Web application', year: 'Project', description: 'A Laravel web application. Add its specific features and project context here.', tags: ['Laravel', 'PHP'], visual: 'agro', problem: 'Add the problem this project set out to address.', objectives: 'Describe the project objectives.', features: 'Add verified features.', architecture: 'Add architecture details.', challenges: 'Add implementation challenges.', lessons: 'Add lessons learned.', repo: '', demo: '' },
  { id: 'randotn', name: 'RandoTN', category: 'Tourism · Web app', year: 'Project', description: 'A PHP and MySQL web application related to hiking or tourism. Add the exact scope and features here.', tags: ['PHP', 'MySQL'], visual: 'travel', problem: 'Add the problem this project set out to address.', objectives: 'Describe the project objectives.', features: 'Add verified features.', architecture: 'Add architecture details.', challenges: 'Add implementation challenges.', lessons: 'Add lessons learned.', repo: '', demo: '' }
];
export const education = [
  { title: 'Professional Master’s in Intelligent Web Applications', date: '2026' },
  { title: 'Bachelor’s in Computer Science · Software Engineering', date: '2024' }
];
export const experience = [];
export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'B2 · IELTS' },
  { name: 'French', level: 'B2' }
];
export const certificates = [
  { id: 'spring-boot-backend', name: 'Back End Web Development with Spring Boot', issuer: 'Spring Boot training and coaching', file: '/certificates/spring-boot-backend.pdf' },
  { id: 'spring-boot-angular', name: 'Full Stack Spring Boot & Angular', issuer: 'Full Stack training and coaching', file: '/certificates/spring-boot-angular-full-stack.pdf' },
  { id: 'nvidia-deep-learning', name: 'Fundamentals of Deep Learning', issuer: 'NVIDIA Deep Learning Institute', file: '/certificates/nvidia-fundamentals-deep-learning.pdf' },
  { id: 'coursera-jira-scrum', name: 'How to create a Jira SCRUM project', issuer: 'Coursera Project Network', date: 'April 18, 2025', file: '/certificates/coursera-jira-scrum-project.pdf' }
];

