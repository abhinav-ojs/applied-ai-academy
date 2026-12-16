window.CURRICULUM = [
 {id:1,name:'Foundations',weeks:'Weeks 1–2',start:1,end:14,description:'Python, developer tools and the habits of clear engineering.',days:[
  {day:1,title:'Set up your Python workspace',file:'content/phase-1/day-01.html',status:'published',time:'3–4 hours'},
  {day:2,title:'Work in the terminal and structure a project',file:'content/phase-1/day-02.html',status:'published',time:'3–4 hours'},
  {day:3,title:'Python data: values, types and collections',file:'content/phase-1/day-03.html',status:'published',time:'3–4 hours'},
  {day:4,title:'Program logic: conditions, loops and functions',file:'content/phase-1/day-04.html',status:'published',time:'3–4 hours'},
  ...Array.from({length:10},(_,i)=>({day:i+5,title:'Lesson to be published',status:'planned'}))
 ]},
 {id:2,name:'Backend Engineering',weeks:'Weeks 3–4',start:15,end:28,description:'APIs, application structure, data and service design.',days:Array.from({length:14},(_,i)=>({day:i+15,title:'Lesson to be published',status:'planned'}))},
 {id:3,name:'LLM Applications & RAG',weeks:'Weeks 5–7',start:29,end:49,description:'Model integration, prompting, tools and retrieval-augmented generation.',days:Array.from({length:21},(_,i)=>({day:i+29,title:'Lesson to be published',status:'planned'}))},
 {id:4,name:'Evaluation & Reliability',weeks:'Weeks 8–9',start:50,end:63,description:'Testing, evaluation datasets, failure analysis and quality.',days:Array.from({length:14},(_,i)=>({day:i+50,title:'Lesson to be published',status:'planned'}))},
 {id:5,name:'Deployment & Automation',weeks:'Weeks 10–11',start:64,end:77,description:'Deployment, observability, automation and operations.',days:Array.from({length:14},(_,i)=>({day:i+64,title:'Lesson to be published',status:'planned'}))},
 {id:6,name:'Portfolio & Interviews',weeks:'Weeks 12–13',start:78,end:90,description:'Demonstrable projects, system explanations and interview readiness.',days:Array.from({length:13},(_,i)=>({day:i+78,title:'Lesson to be published',status:'planned'}))}
];
