---
title: "“But it works on my browser!” said the convict"
slug: "but-it-works-on-my-browser-said-the-convict"
lastEdited: "Mar 20, 2023"
published: true
---

Have you ever visited a website that works perfectly on Chrome but seems to break on Firefox? Or noticed how Chrome on Windows acts differently from Chrome on a Mac? It can be frustrating when the same web page behaves oddly across different browsers or devices. These quirks happen because each browser has its own way of interpreting HTML, CSS, and JavaScript.

Different rendering engines, like Blink for Chrome and Gecko for Firefox, handle things in unique ways, leading to those annoying compatibility issues. In this article, we'll dive into how browsers work, why these inconsistencies occur, and why it's important to ensure that websites run smoothly for everyone, no matter what browser they're using.

When we create web applications, we rely on three fundamental technologies: HTML, CSS, and JavaScript. While we have established standards for these technologies—guided by the W3C for HTML and CSS and ECMAScript for JavaScript—issues still arise with browser compatibility. To understand why, we need to delve into how browsers function.

### How Browsers Work

When you open a web page, your browser undergoes a process called rendering to display the content. This involves several key steps:

**The Rendering Process**

1. Receiving Files: The browser retrieves HTML, CSS, and JavaScript files that constitute the web page.
1. Rendering Engine: The rendering engine interprets these files. Popular rendering engines include Blink for Chromium-based browsers, Gecko for Firefox, and WebKit for Safari.
1. Document Object Model (DOM): The rendering engine constructs the DOM, a tree-like structure that represents the elements on the page and their relationships.
1. CSS Parsing: The browser parses CSS to create Style Rules that define how each element should be styled.
1. Render Tree Creation: The DOM and Style Rules are combined to form the Render Tree, which includes all visible elements and their styles.
1. Layout Calculation: The browser calculates the layout, determining the size and position of each element.
1. Painting: The rendering engine paints each element on the screen.
1. JavaScript Execution: Finally, the browser executes any JavaScript found on the page using its JavaScript engine, such as V8, SpiderMonkey, or JavaScriptCore.

### Inconsistencies Across Platforms

You may notice that Chrome behaves differently on Android compared to PC or iOS. This difference arises because Chrome on Android and PC uses the same rendering engine (Blink), ensuring consistent behavior. In contrast, Safari on iOS relies on WebKit and is subject to specific restrictions imposed by Apple on third-party browsers. These restrictions can impact features and performance, leading to inconsistent behavior across platforms.

### Vendor Prefixes and Modern Development Practices

To enhance compatibility across various browsers, developers often utilize vendor prefixes in CSS, such as -moz- for Firefox and -webkit- for WebKit-based browsers. These prefixes allow targeting specific browser implementations for experimental features. However, as web standards evolve, the need for vendor prefixes is diminishing, and developers are encouraged to adopt standardized CSS properties.

Tools like Autoprefixer, often used alongside frameworks like Tailwind CSS, automatically generate the necessary vendor prefixes, enabling developers to write modern CSS without worrying about compatibility issues.

### Bridging the Digital Divide

While it may seem unnecessary to cater to outdated browsers, we must consider that in many regions, including emerging markets, smartphone usage continues to rise. Users may lack access to updated devices or software, highlighting our responsibility to ensure that everyone can access the internet, including those who are less privileged.

By understanding how browsers work and the importance of compatibility, we can create a more inclusive digital environment for all users.
