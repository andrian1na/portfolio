import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {

  skillCategories = [

    {
      title: 'Frontend',
      icon: '💻',
      skills: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS'
      ]
    },

    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        'Java',
        'Python',
        'PHP',
        'REST API'
      ]
    },

    {
      title: 'Mobile',
      icon: '📱',
      skills: [
        'Ionic',
        'React Native'
      ]
    },

    {
      title: 'Database',
      icon: '🗄️',
      skills: [
        'MySQL',
        'PostgreSQL',
        'Oracle Database',
      ]
    },

    {
      title: 'Tools',
      icon: '🛠️',
      skills: [
        'Git',
        'GitHub',
        'Docker',
        'Postman',
        'Figma',
        'VS Code'
      ]
    }

  ];

}
