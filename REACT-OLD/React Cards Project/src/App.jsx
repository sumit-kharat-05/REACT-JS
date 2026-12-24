// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

import Card from "./Components/Card";

const App = () => {
  const jobs = [
    {
      id: 1,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPcqL5BqkpTqsld-aKCBHSM0Ss1n6fKwWxcAZ-vva8Sw&s=10",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Bengaluru, India",
    },
    {
      id: 2,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3MBgs478hUJvYlJWAoPdEecDML0f_K2mkb13ysPS8dg&s=10",
      companyName: "Meta",
      datePosted: "2 days ago",
      post: "React Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Mumbai, India",
    },
    {
      id: 3,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtLnjbMyICEEpwJFgwjyb7SSwAFRpyMn6blHgzFvBMUA&s=10",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Hyderabad, India",
    },
    {
      id: 4,
      brandLogo:
        "data:image/png;base64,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",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Cupertino, USA",
    },
    {
      id: 5,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScVS4NQFlaYuJ0TriJ9AhCuSklrnnxJXw5QxFOTXcjdA&s=10",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "UI Engineer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$90/hr",
      location: "Los Gatos, USA",
    },
    {
      id: 6,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRpX6LLQ-9ZQ1Cr8B42xUu30zZS3jD_W_qP6m3qHTPWQ&s=10",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$42/hr",
      location: "Pune, India",
    },
    {
      id: 7,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEPXbGXIh65QF_xmt0jZucCkbXh0DDKjun5PejI5e-kA&s",
      companyName: "Nvidia",
      datePosted: "6 weeks ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Santa Clara, USA",
    },
    {
      id: 8,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhxIOBdwbEGXJ4d1Vp-TNJu_0_s7ur-TqW553Idjlxw&s=10",
      companyName: "Adobe",
      datePosted: "2 weeks ago",
      post: "Web Developer Intern",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$25/hr",
      location: "Noida, India",
    },
    {
      id: 9,
      brandLogo:
        "data:image/png;base64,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",
      companyName: "Salesforce",
      datePosted: "8 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$48/hr",
      location: "Bengaluru, India",
    },
    {
      id: 10,
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScNlxDrxKkVDTdhr-YCaNFCHI5rvAJh5XaZHaspXjSMw&s=10",
      companyName: "Uber",
      datePosted: "10 weeks ago",
      post: "Data Engineer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Mumbai, India",
    },
  ];
  return (
    <div className="parent">
      {jobs.map(function (elem, idx) {
  return (
    <div key={idx}>
      <Card
        brandLogo={elem.brandLogo}
        company={elem.companyName}
        datePosted={elem.datePosted}
        post={elem.post}
        tag1={elem.tag1}
        tag2={elem.tag2}
        pay={elem.pay}
        location={elem.location}
      />
    </div>
  );
})}
    </div>
  );
}

export default App;
