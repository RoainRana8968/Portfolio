var typed = new Typed(".text", { // typed object will type words from the strings array on UI
    strings: ["Frontend Developer", "Backend Developer"],
    typeSpeed: 100, // speed of typing
    backSpeed: 100, // speed of backspacing
    backDelay: 1000, // delay before backspacing
    loop: true // repeat infinitely
});


const elements = document.querySelectorAll(".fade");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

elements.forEach(el => observer.observe(el));

const left = document.querySelectorAll(".left");

const observerleft = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("showleft");
    }
  });
}, {
  threshold: 0.2
});

left.forEach(el => observerleft.observe(el));


const right = document.querySelectorAll(".right");

const observerright = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("showright");
    }
  });
}, {
  threshold: 0.2
});
right.forEach(el => observerright.observe(el));



// progress line update code.
const progress=document.querySelectorAll(".progress-fade");
const progressel=new IntersectionObserver((entries)=>{// entries is just metadataobject which contains all html elements interally it will look like 
  // entries=[target:          <div classs="progress-fade"></div>,
  //          isIntersecting:  true,
  //          intersectionRatio: 0.6  ]
entries.forEach((entry)=>{
   if (entry.isIntersecting) {
    entry.target.classList.remove("progress-fade");
      entry.target.classList.add("progress-width");
    }
})
});
progress.forEach((el)=>{
  progressel.observe(el);
});

const progressbar=document.querySelectorAll(".hidden");
const progressbarel=new IntersectionObserver((entries)=>{// entries is just metadataobject which contains all html elements interally it will look like 
  // entries=[target:          <div classs="progress-fade"></div>,
  //          isIntersecting:  true,
  //          intersectionRatio: 0.6  ]
entries.forEach((entry)=>{
   if (entry.isIntersecting) {
  entry.target.classList.remove("hidden");
  entry.target.classList.add("radial-bars");
    }
})
});
progressbar.forEach((el)=>{
  progressbarel.observe(el);
});
