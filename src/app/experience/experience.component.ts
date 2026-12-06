import { Component } from '@angular/core';

interface Experience {
  title: string;
  company: string;
  date: string;
  description: string[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent {

  experiences: Experience[] = [
    {
      title: 'Project Delivery Engineer (PDE)',
      company: 'Travidux Technologies Pvt. Ltd.',
      date: 'Jan 2026 - Present',
      description: [
        'Led end-to-end technical delivery of ERP systems, two booking portals, and a CMS platform, overseeing requirement analysis, resource planning, development, and production deployment on AWS EC2.',
        'Translated business requirements into technical solutions and developed scalable application modules using Python, Django, DRF, Angular, and PostgreSQL.',
        'Collaborated with clients and cross-functional teams to define technical requirements, development strategies, and project delivery milestones.',
        'Coordinated Agile/Scrum sprints, resource allocation, code reviews, quality assurance, and technical issue resolution.',
        'Oversaw production readiness, API security, application performance, deployment configurations, and production support.',
        'Served as the reporting manager for the HRMS project, overseeing team coordination, technical delivery, and production support.'
      ],
      tags: ['Python', 'Django', 'DRF', 'Angular', 'PostgreSQL', 'AWS EC2', 'Agile/Scrum', 'Technical Leadership', 'Project Delivery', 'Production Support']
    },
    {
      title: 'Software Developer',
      company: 'Travidux Technologies Pvt. Ltd.',
      date: 'Nov 2023 - Dec 2025',
      description: [
        'Developed and maintained scalable enterprise applications supporting 50+ operational branches using Python, Django, Angular, and PostgreSQL.',
        'Designed, developed, tested, and documented 100+ RESTful APIs using Python, Django, and DRF, securely processing 5,000+ monthly financial payloads.',
        'Integrated third-party APIs, payment gateways, WhatsApp, SMS, email services, and e-commerce platforms to automate business workflows.',
        'Optimized PostgreSQL queries, database indexing, and Redis caching to improve application performance and query response times.',
        'Deployed and maintained Django applications on AWS EC2 using Linux, uWSGI, and Nginx, reducing application latency by 30%.',
        'Developed and enhanced business-critical modules across ERP, POS, CRM, and booking platforms, ensuring reliable functionality and production stability.'
      ],
      tags: ['Python', 'Django', 'DRF', 'Angular', 'PostgreSQL', 'AWS EC2', 'Redis', 'REST APIs', 'Third-Party APIs', 'AWS EC2', 'Linux', 'Nginx', 'uWSGI']
    },
    {
      title: 'Front-End Developer',
      company: 'NTH Index Software Solutions LLP',
      date: 'Jan 2023 - Aug 2023',
      description: [
        'Developed interactive and responsive client-facing interfaces using React.js, improving page-load performance by 20%.',
        'Identified and resolved 50+ UI rendering defects, improving application usability and responsiveness across mobile and desktop devices.',
        'Converted 40+ UI wireframes into reusable, modular React.js components, ensuring consistent design and cross-browser compatibility.'
      ],
      tags: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Figma', 'Responsive Design', 'UI Development']
    },
    {
      title: 'Software Developer Intern',
      company: 'Right Soft Options',
      date: 'Jan 2022 - Aug 2022',
      description: [
        'Developed three standalone Django and Flask-based evaluation applications, coordinating application testing and feedback with 50 active beta testers.',
        'Developed reusable web components and modular application logic to improve code maintainability and reduce code duplication.'
      ],
      tags: ['Python', 'Flask', 'Django', 'Sandbox Testing', 'Web Development']
    }
  ];
}
