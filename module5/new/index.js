let newVideo = [
  {
    id: 1,
    title: "যে ১০ টি ভুল বিগিনার রিয়্যাক্ট ডেভেলপাররা করে থাকেন",
    description: "hello",
    author: "Learn with Sumit",
    avatar: "https://avatars.githubusercontent.com/u/73503432?v=4",
    date: "May 10, 2022",
    duration: "10:12",
    views: "10.5k",
    link: "https://www.youtube-nocookie.com/embed/6O4s7v28nlw",
    thumbnail: "https://i3.ytimg.com/vi/6O4s7v28nlw/maxresdefault.jpg",
    tags: ["javascript", "react", "tips"],
    likes: 0,
    unlikes: 0,
  },
  {
    id: 4,
    title:
      "Debounce Function in JavaScript - JavaScript Job Interview question",
    description:
      "In this video, I have explained about the debounce function in JavaScript. This is a common question interviewers ask at Job Interviews. If you watch this video carefully, you will understand what is debounce and how to handle it with custom debounce function.",
    author: "Learn with Sumit",
    avatar: "https://avatars.githubusercontent.com/u/73503432?v=4",
    date: "Jan 06, 2022",
    duration: "10:12",
    views: "5.3k",
    link: "https://www.youtube-nocookie.com/embed/dD9O8DnIBj4",
    thumbnail: "https://i3.ytimg.com/vi/dD9O8DnIBj4/maxresdefault.jpg",
    tags: ["debounce", "javascript", "tips"],
    likes: 0,
    unlikes: 0,
  },
  {
    id: 6,
    title:
      "React Router DOM v6 Bangla Tutorial - Breaking Changes - React Router 6 vs 5",
    description:
      "In this React Router DOM v6 Bangla tutorial, you will learn how to install react router dom 6, what are the breaking changes in react router 6, difference between react router 6 vs 5, how to upgrade from react router v5 to react router v6. ",
    author: "Learn with Sumit",
    avatar: "https://avatars.githubusercontent.com/u/73503432?v=4",
    date: "Nov 08, 2021",
    duration: "10:12",
    views: "9.4k",
    link: "https://www.youtube-nocookie.com/embed/34tjWL9wi4g",
    thumbnail: "https://i3.ytimg.com/vi/34tjWL9wi4g/maxresdefault.jpg",
    tags: ["react", "router", "javascript"],
    likes: 0,
    unlikes: 0,
  },
];

newVideo.sort((a, b) => {
  let bViews = b.views.slice(0, b.views.length - 1);
  let aViews = a.views.slice(0, b.views.length - 1);

  return bViews - aViews;
});
console.log(newVideo);
