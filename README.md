# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)

  - [AI Collaboration](#ai-collaboration)

- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./contact-form-mob.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

I learned diferent selectors in css and grid layouts like:

```css
.input-row:first-child {
  grid-column: 1/2;
}

.input-row:nth-child(2) {
  grid-column: 2/3;
}

.input-row[aria-labelledby="query_type"] {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.input-row[aria-labelledby="query_type"] .error-message {
  grid-row: 3/4;
}
```

and native validity check in JS

```js
const isValid = input.checkValidity();

errMsg.ariaHidden = isValid;
input.setAttribute("data-valid", isValid);
```

### AI Collaboration

I use Copilot

## Author

- Frontend Mentor - [@bobson](https://www.frontendmentor.io/profile/bobson)
