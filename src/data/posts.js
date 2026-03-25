export const posts = [
  {
    id: 1,
    category: 'React',
    date: 'March 15, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Mastering React Hooks',
    excerpt: 'Learn how to use useEffect, useState and custom hooks to build scalable applications with clean, readable code.',
    content: `
      React Hooks revolutionized the way we build functional components by allowing us to use state and other React features without writing a class. 
      In this guide, we'll dive deep into the most commonly used hooks and explore how to create your own custom hooks for better code reuse.

      ### Why Hooks?
      Before Hooks, stateful logic was often tied to class components, leading to "wrapper hell" with higher-order components and render props. Hooks simplify this by allowing you to extract stateful logic from a component so it can be tested independently and reused.

      ### The Essentials: useState and useEffect
      The 'useState' hook lets you add React state to function components. 'useEffect' adds the ability to perform side effects, similar to lifecycle methods in classes. Understanding the dependency array is crucial for avoiding infinite loops in 'useEffect'.

      ### Creating Custom Hooks
      Custom hooks are simply JavaScript functions whose names start with "use" and that may call other hooks. They allow you to bundle logic into a single, reusable piece.
    `,
    bg: 'bg-blue-100',
    textColor: 'text-blue-500',
    badge: 'text-blue-600',
    label: 'React Tutorial',
  },
  {
    id: 2,
    category: 'JavaScript',
    date: 'March 12, 2024',
    author: 'Abhishek Chamlagain',
    title: 'JavaScript ES2024 Features',
    excerpt: 'Explore the latest JavaScript features including new array methods, pattern matching, and improved async handling.',
    content: `
      JavaScript continues to evolve at a rapid pace. ES2024 brings several exciting features that improve developer productivity and code readability.

      ### New Array Methods
      ES2024 introduces several new utility methods for arrays, making common operations like finding, sorting, and grouping even more intuitive.

      ### Pattern Matching (Proposal)
      While still in proposal stages, pattern matching is one of the most anticipated features. it allows for more expressive conditional logic compared to traditional switch statements.

      ### Improved Async Handling
      Asynchronous programming is at the core of modern web apps. New syntax improvements make handling multiple promises and complex async flows much cleaner.
    `,
    bg: 'bg-yellow-100',
    textColor: 'text-yellow-600',
    badge: 'text-yellow-600',
    label: 'JavaScript',
  },
  {
    id: 3,
    category: 'WordPress',
    date: 'March 10, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Building Dynamic WordPress Sites',
    excerpt: 'Go beyond static pages — use the WP REST API, ACF, and custom post types to build fully dynamic WordPress applications.',
    content: `
      WordPress isn't just for blogging anymore. With Advanced Custom Fields (ACF) and the REST API, you can turn it into a powerful headless CMS.

      ### Leveraging Custom Post Types
      Custom post types allow you to define your own content structures, like "Products," "Events," or "Movies," instead of just sticking to standard posts and pages.

      ### ACF: Advanced Custom Fields
      ACF is the industry standard for adding metadata to your content. It provides a user-friendly interface for adding customized data fields to the WordPress editor.

      ### The Power of Dynamic Content
      By combining these tools, you can build sites where every element is easily editable by clients while maintaining a complex, dynamic frontend architecture.
    `,
    bg: 'bg-indigo-100',
    textColor: 'text-indigo-500',
    badge: 'text-indigo-600',
    label: 'Dynamic WordPress',
  },
  {
    id: 4,
    category: 'WordPress',
    date: 'March 08, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Headless WordPress with React',
    excerpt: 'Decouple your WordPress backend from the frontend and power a blazing-fast React app using the WP REST API.',
    content: `
      Headless architecture is the future of the web. By using WordPress as a backend and React as a frontend, you get the best of both worlds.

      ### Why Go Headless?
      Traditional WordPress is tightly coupled with its PHP-based templating system. Going headless allows you to use modern frontend frameworks like React or Next.js for a faster, more interactive user experience.

      ### Connecting via the WP REST API
      The WP REST API provides an interface for your React app to "talk" to the WordPress database. You can fetch posts, pages, and custom data via standard HTTP requests.

      ### Performance Benefits
      By serving a pre-rendered or client-side rendered app, you can achieve significantly faster load times and smoother page transitions compared to standard WordPress sites.
    `,
    bg: 'bg-indigo-100',
    textColor: 'text-indigo-500',
    badge: 'text-indigo-600',
    label: 'Headless WP',
  },
  {
    id: 5,
    category: 'AI',
    date: 'March 05, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Getting Started with AI in 2024',
    excerpt: 'A beginner-friendly introduction to Artificial Intelligence — concepts, tools, and how to start building AI-powered apps.',
    content: `
      Artificial Intelligence is no longer just a buzzword. For developers, it's becoming an essential tool in the belt.

      ### Understanding AI, ML, and DL
      At its core, AI is the broad concept of machines being able to carry out tasks in a way that we would consider "smart." Machine Learning (ML) is a subset of AI that involves training algorithms on data so they can learn. Deep Learning (DL) is a further subset based on neural networks.

      ### Essential Tools for Beginners
      You don't need to be a data scientist to start. Tools like OpenAI's API, Hugging Face, and Google's Gemini allow you to integrate powerful models into your apps with just a few lines of code.

      ### Building Your First AI App
      Start small — maybe a simple text summarizer or a chatbot. Focus on how to structure your prompts and handle the model's responses.
    `,
    bg: 'bg-purple-100',
    textColor: 'text-purple-500',
    badge: 'text-purple-600',
    label: 'Artificial Intelligence',
  },
  {
    id: 6,
    category: 'AI',
    date: 'March 02, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Building AI Apps with React & OpenAI',
    excerpt: 'Learn how to integrate OpenAI APIs into your React applications to build smart, context-aware user experiences.',
    content: `
      Integrating AI into a React app opens up a world of possibilities. From smart search to automated customer support, the potential is vast.

      ### Setting Up the OpenAI API
      First, you'll need an API key from OpenAI. In your React project, you'll want to set up a backend or use a secure way to call the API without exposing your key.

      ### Building a Chat Interface
      A common use case is a chat interface. We'll explore how to use React state to manage conversation history and display responses in real-time.

      ### Streaming Responses
      To improve perceived performance, you can use the streaming capability of the OpenAI API, allowing the user to see the response as it's being generated.
    `,
    bg: 'bg-purple-100',
    textColor: 'text-purple-500',
    badge: 'text-purple-600',
    label: 'AI + React',
  },
  {
    id: 7,
    category: 'Machine Learning',
    date: 'February 28, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Machine Learning for Web Developers',
    excerpt: 'You don\'t need a PhD to use ML. Learn how to train simple models with Python and Scikit-learn from scratch.',
    content: `
      Machine Learning can seem daunting, but for web developers, it's often more about problem-solving and data management than complex math.

      ### The Python Advantage
      While JavaScript has its own ML libraries (like TensorFlow.js), Python remains the king of the data world. We'll look at why learning the basics of Python is worth it for any developer.

      ### Training Your First Model
      Using libraries like Scikit-learn, we'll walk through a "Hello World" of ML: predicting house prices or classifying species of flowers based on physical characteristics.

      ### Integrating with the Web
      Once you have a trained model, how do you use it in your web app? We'll discuss using Flask or FastAPI to create an endpoint that your React app can call.
    `,
    bg: 'bg-pink-100',
    textColor: 'text-pink-500',
    badge: 'text-pink-600',
    label: 'Machine Learning',
  },
  {
    id: 8,
    category: 'Machine Learning',
    date: 'February 25, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Neural Networks Explained Simply',
    excerpt: 'Break down the math and intuition behind neural networks — from perceptrons to deep learning with TensorFlow.',
    content: `
      Neural networks are the engines behind modern AI breakthroughs. But what are they, really?

      ### The Biological Inspiration
      Neural networks are loosely modeled after the human brain. We'll explore the basic unit of a network: the "neuron" or "perceptron."

      ### Layers and Connections
      A network consists of an input layer, one or more hidden layers, and an output layer. We'll look at how data moves through these layers and how the network "learns" by adjusting weights.

      ### Using TensorFlow and Keras
      TensorFlow is one of the most powerful libraries for deep learning. We'll see how Keras (a high-level API) makes it surprisingly simple to build and train complex networks.
    `,
    bg: 'bg-pink-100',
    textColor: 'text-pink-500',
    badge: 'text-pink-600',
    label: 'Deep Learning',
  },
  {
    id: 9,
    category: 'Data Science',
    date: 'February 20, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Data Science with Python & Pandas',
    excerpt: 'Master data cleaning, exploration, and visualization using Python, Pandas, and Matplotlib with real-world datasets.',
    bg: 'bg-green-100',
    textColor: 'text-green-500',
    badge: 'text-green-600',
    label: 'Data Science',
    content: `
      Data Science is all about extracting meaning from raw data. In this post, we'll explore the core tools used in the field.

      ### The Pandas Library
      Pandas is the workhorse of data science in Python. It provides easy-to-use data structures like DataFrames, which are perfect for working with tabular data.

      ### Exploratory Data Analysis (EDA)
      EDA is the process of summarizing and visualizing the main characteristics of a dataset. It's often the most critical step in any data project.

      ### Cleaning and Transforming Data
      Real-world data is messy. We'll learn how to handle missing values, filter outliers, and transform data into a format suitable for analysis.
    `
  },
  {
    id: 10,
    category: 'Data Science',
    date: 'February 15, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Data Visualization with Python',
    excerpt: 'Turn raw numbers into beautiful, meaningful charts using Matplotlib, Seaborn, and Plotly in Python.',
    bg: 'bg-green-100',
    textColor: 'text-green-500',
    badge: 'text-green-600',
    label: 'Data Viz',
    content: `
      A good visualization can tell a story that raw numbers never could. Let's look at the top Python libraries for the job.

      ### Matplotlib: The Foundation
      Matplotlib is the oldest and most versatile plotting library in Python. It gives you complete control over every aspect of your charts.

      ### Seaborn: Statistical Graphics
      Built on top of Matplotlib, Seaborn makes it much easier to create complex statistical visualizations that are also aesthetically pleasing.

      ### Interactive Charts with Plotly
      For web-based projects, Plotly allows you to create interactive charts that users can hover over, zoom, and filter.
    `
  },
  {
    id: 11,
    category: 'Tools',
    date: 'February 10, 2024',
    author: 'Abhishek Chamlagain',
    title: 'Lightning Fast Builds with Vite',
    excerpt: 'Stop waiting for your build tool. See why Vite is the industry standard for modern web development.',
    bg: 'bg-orange-100',
    textColor: 'text-orange-500',
    badge: 'text-orange-600',
    label: 'Vite & Beyond',
    content: `
      Build tools have come a long way. Vite has emerged as the winner for modern web development, and for good reason.

      ### The Problem with Webpack
      Traditional bundlers like Webpack became slow as projects grew larger. Cold starts and hot module replacement (HMR) could take several seconds, breaking the flow of development.

      ### How Vite Works
      Vite uses ES modules in the browser during development, meaning it doesn't need to bundle your code until you're ready for production. This results in instant cold starts and near-instant HMR.

      ### Production Ready
      When it's time to build for production, Vite uses Rollup to create a highly optimized bundle, ensuring your app is as fast as possible for users.
    `
  },
  {
    id: 12,
    category: 'Career',
    date: 'February 05, 2024',
    author: 'Abhishek Chamlagain',
    title: 'From Junior to Senior Developer',
    excerpt: 'The mindset shifts, technical skills, and soft skills that define a senior engineering career path.',
    bg: 'bg-teal-100',
    textColor: 'text-teal-500',
    badge: 'text-teal-600',
    label: 'Career',
    content: `
      Becoming a "Senior" developer isn't just about years of experience. It's about a fundamental shift in how you approach your work.

      ### Technical Breadth and Depth
      A senior developer doesn't just know how to write code; they understand system design, architectural patterns, and how to make trade-offs between speed and maintainability.

      ### Soft Skills: Mentorship and Communication
      One of the hallmarks of a senior engineer is their ability to elevate the team. This involves mentoring juniors, communicating clearly with stakeholders, and resolving conflicts.

      ### Owning the Problem
      Juniors are often task-oriented, while seniors are problem-oriented. They don't just ask "how do I fix this bug?"; they ask "why did this bug happen, and how can we prevent it from ever happening again?"
    `
  },
]

export const categories = ['All', 'React', 'JavaScript', 'WordPress', 'AI', 'Machine Learning', 'Data Science', 'Tools', 'Career']

export const categoryColors = {
  All: 'bg-gray-800 text-white',
  React: 'bg-blue-500 text-white',
  JavaScript: 'bg-yellow-400 text-gray-900',
  WordPress: 'bg-indigo-500 text-white',
  AI: 'bg-purple-500 text-white',
  'Machine Learning': 'bg-pink-500 text-white',
  'Data Science': 'bg-green-500 text-white',
  Tools: 'bg-orange-500 text-white',
  Career: 'bg-teal-500 text-white',
}
