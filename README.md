# Frontend Mentor - IP address tracker solution

This is a solution to the [IP address tracker challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements on the page
- See their own IP address on the map on the initial page load
- Search for any IP addresses or domains and see the key information and location

### Screenshot

![ip-address-tracker](https://github.com/user-attachments/assets/98f6a65f-87ca-4f02-9530-5ed4b7825a23)

### Links

-  [Solution URL](https://github.com/JudithJude369/IP-Address-Tracker)
-  [Live Site URL](https://ip-address-tracker-psi-tawny.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library



### What I learned


### What I learned
This project really thought me alot, especially in the aspect of using useEffect for data fetching and useState for re-rendering.
```react
 const fetchData = async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        setIsError(true);
        setIsLoading(false);
        return;
      }
```
```css

main {
  max-width: 900px;
  width: 90%;
  border-radius: 5px;
  background-color: var(--Blue-900);
  box-shadow: 0 10px 15px -3px rgba(61, 8, 8, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  display: flex;
  padding: 1rem;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  font-size: var(--FS);
  position: relative;
}
```

### Continued development

I hope to build more with React and also improve my responsive design.

### Useful resources

- [FreeCodeCamp]https://www.freecodecamp.org/) - This freecodecamp fullstack curriculum is helping me understand Javascript.

## Author

- Frontend Mentor - [@JudithJude369](https://www.frontendmentor.io/profile/JudithJude369)
- Twitter - [@JudithJ08832378](https://x.com/JudithJ08832378)

## Acknowledgments
I would like to really acknowledge freecodecamp for making learning easy and resources accessible for everyone.
