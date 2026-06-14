# Tamaam.pk Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a beautiful, animated, highly interactive prototype of Tamaam.pk featuring a responsive Bento Grid layout, floating background elements, and a reactive "Owner" mascot using Framer Motion.

**Architecture:** React SPA using Context for global state (cart items, mascot current message), with Framer Motion handling complex staggered and physics-based animations. We will use a Bento Grid layout for the book display.

**Tech Stack:** React, Vite, Tailwind CSS, Framer Motion, Vitest (for unit testing), Lucide React (for icons).

---

### Task 1: Project Scaffolding & Initial Setup

**Files:**
- Create: `package.json` (via vite), `vite.config.js`, `tailwind.config.js`, `index.css`
- Test: `src/App.test.jsx`

- [ ] **Step 1: Scaffold Vite App and Install Dependencies**

```bash
npm create vite@latest tamaam-prototype -- --template react
cd tamaam-prototype
npm install
npm install tailwindcss postcss autoprefixer framer-motion lucide-react clsx tailwind-merge
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
npx tailwindcss init -p
```

- [ ] **Step 2: Configure Vitest and Tailwind**

Modify `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  }
})
```

Create `src/setupTests.js`:
```javascript
import '@testing-library/jest-dom'
```

Modify `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5', // Indigo-600
        background: '#f8fafc', // Slate-50
      }
    },
  },
  plugins: [],
}
```

Modify `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #f8fafc;
  overflow-x: hidden;
}
```

- [ ] **Step 3: Write failing test for App component**

Create `src/App.test.jsx`:
```javascript
import { render, screen } from '@testing-library/react'
import App from './App'

test('renders the App wrapper', () => {
  render(<App />)
  expect(screen.getByText(/Tamaam.pk Prototype/i)).toBeInTheDocument()
})
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run src/App.test.jsx`
Expected: FAIL (Cannot find "Tamaam.pk Prototype")

- [ ] **Step 5: Write minimal implementation**

Modify `src/App.jsx`:
```javascript
import React from 'react'

function App() {
  return (
    <div className="min-h-screen text-slate-900 font-sans">
      <h1>Tamaam.pk Prototype</h1>
    </div>
  )
}

export default App
```

- [ ] **Step 6: Run test to verify it passes**

Run: `npx vitest run src/App.test.jsx`
Expected: PASS

- [ ] **Step 7: Commit**

```bash
git init
git add .
git commit -m "chore: scaffold project with tailwind, vitest, and framer-motion"
```

---

### Task 2: Global Context (Cart & Mascot State)

**Files:**
- Create: `src/context/StoreContext.jsx`
- Test: `src/context/StoreContext.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/context/StoreContext.test.jsx`:
```javascript
import { render, screen, act } from '@testing-library/react'
import { StoreProvider, useStore } from './StoreContext'

const TestComponent = () => {
  const { cart, addToCart, mascotMessage, setMascotMessage } = useStore()
  return (
    <div>
      <div data-testid="cart-count">{cart.length}</div>
      <div data-testid="mascot-message">{mascotMessage}</div>
      <button onClick={() => addToCart({ id: 1, title: 'Book 1' })}>Add</button>
      <button onClick={() => setMascotMessage('Hello!')}>Speak</button>
    </div>
  )
}

test('manages cart and mascot state', () => {
  render(
    <StoreProvider>
      <TestComponent />
    </StoreProvider>
  )
  
  expect(screen.getByTestId('cart-count')).toHaveTextContent('0')
  
  act(() => { screen.getByText('Add').click() })
  expect(screen.getByTestId('cart-count')).toHaveTextContent('1')
  
  act(() => { screen.getByText('Speak').click() })
  expect(screen.getByTestId('mascot-message')).toHaveTextContent('Hello!')
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/context/StoreContext.test.jsx`
Expected: FAIL (Cannot read properties of null)

- [ ] **Step 3: Write minimal implementation**

Create `src/context/StoreContext.jsx`:
```javascript
import React, { createContext, useContext, useState } from 'react'

const StoreContext = createContext()

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [mascotMessage, setMascotMessage] = useState('Kese ho? Konsi kitaab chahiye aaj?')

  const addToCart = (item) => {
    setCart(prev => [...prev, item])
  }

  return (
    <StoreContext.Provider value={{ cart, addToCart, mascotMessage, setMascotMessage }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/context/StoreContext.test.jsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/context/
git commit -m "feat: add global store context for cart and mascot"
```

---

### Task 3: The Persistent Owner Mascot

**Files:**
- Create: `src/components/Mascot.jsx`
- Test: `src/components/Mascot.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/Mascot.test.jsx`:
```javascript
import { render, screen } from '@testing-library/react'
import Mascot from './Mascot'
import { StoreProvider } from '../context/StoreContext'

test('renders mascot with initial message', () => {
  render(
    <StoreProvider>
      <Mascot />
    </StoreProvider>
  )
  expect(screen.getByText('Kese ho? Konsi kitaab chahiye aaj?')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/Mascot.test.jsx`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**

Create `src/components/Mascot.jsx`:
```javascript
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../context/StoreContext'

const Mascot = () => {
  const { mascotMessage } = useStore()

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none"
    >
      <AnimatePresence mode="wait">
        {mascotMessage && (
          <motion.div
            key={mascotMessage}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="mb-4 p-4 rounded-2xl bg-white/80 backdrop-blur-md shadow-2xl border border-white/40 max-w-[250px] text-sm font-medium text-slate-800"
          >
            {mascotMessage}
            {/* Speech bubble tail */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white/80 border-b border-r border-white/40 transform rotate-45"></div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="w-20 h-20 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl pointer-events-auto cursor-pointer hover:scale-110 transition-transform">
        Ali
      </div>
    </motion.div>
  )
}

export default Mascot
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/Mascot.test.jsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/Mascot*
git commit -m "feat: implement animated owner mascot component"
```

---

### Task 4: Books Bento Grid

**Files:**
- Create: `src/components/BentoGrid.jsx`, `src/data/books.js`
- Test: `src/components/BentoGrid.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/BentoGrid.test.jsx`:
```javascript
import { render, screen } from '@testing-library/react'
import BentoGrid from './BentoGrid'
import { StoreProvider } from '../context/StoreContext'

test('renders a list of books', () => {
  render(
    <StoreProvider>
      <BentoGrid />
    </StoreProvider>
  )
  expect(screen.getByText('Dopamine Nation')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/BentoGrid.test.jsx`
Expected: FAIL

- [ ] **Step 3: Write minimal implementation**

Create `src/data/books.js`:
```javascript
export const mockBooks = [
  { id: 1, title: 'Dopamine Nation', category: 'Self Help', price: 250, span: 'col-span-2 row-span-2', message: 'Bara dopamine chahiye aaj kal? Yeh parho, life set ho jayegi.' },
  { id: 2, title: 'Playing to Win', category: 'Business', price: 2300, span: 'col-span-1 row-span-1', message: 'Bara businessman ban-na hai? Chalo start yahin se karte hain.' },
  { id: 3, title: 'Fourth Wing', category: 'Fantasy', price: 4700, span: 'col-span-1 row-span-2', message: 'Asal duniya se bhaag ke kahan jaogay? Khair, yeh book zabardast hai.' },
  { id: 4, title: 'Intelligent Investor', category: 'Deals', price: 1350, span: 'col-span-1 row-span-1', message: 'Paise double karne ki scheme? Yeh book best hai.' },
]
```

Create `src/components/BentoGrid.jsx`:
```javascript
import React from 'react'
import { motion } from 'framer-motion'
import { mockBooks } from '../data/books'
import { useStore } from '../context/StoreContext'
import { ShoppingCart } from 'lucide-react'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
}

const BentoGrid = () => {
  const { setMascotMessage, addToCart } = useStore()

  const handleHover = (book) => {
    setMascotMessage(book.message)
  }

  const handleAdd = (e, book) => {
    e.stopPropagation()
    addToCart(book)
    setMascotMessage('Cart mein toh daal di, bill kaun dega?')
  }

  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show" 
      className="grid grid-cols-3 gap-6 p-8 max-w-6xl mx-auto"
    >
      {mockBooks.map((book) => (
        <motion.div 
          key={book.id} 
          variants={item}
          whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
          onMouseEnter={() => handleHover(book)}
          className={`relative bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex flex-col justify-between overflow-hidden group ${book.span}`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="z-10">
            <span className="text-xs font-bold tracking-wider text-indigo-500 uppercase">{book.category}</span>
            <h3 className="text-2xl font-black mt-2 text-slate-800 leading-tight">{book.title}</h3>
          </div>
          <div className="z-10 flex items-center justify-between mt-8">
            <span className="text-xl font-bold text-slate-900">Rs. {book.price}</span>
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={(e) => handleAdd(e, book)}
              className="bg-slate-900 text-white p-3 rounded-full hover:bg-indigo-600 transition-colors shadow-lg"
            >
              <ShoppingCart size={20} />
            </motion.button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default BentoGrid
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/BentoGrid.test.jsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/BentoGrid* src/data/
git commit -m "feat: build responsive bento grid for books with staggered animations"
```

---

### Task 5: App Integration & Floating Background

**Files:**
- Modify: `src/App.jsx`
- Create: `src/components/FloatingBackground.jsx`

- [ ] **Step 1: Create Floating Background Component**

Create `src/components/FloatingBackground.jsx`:
```javascript
import React from 'react'
import { motion } from 'framer-motion'

const FloatingBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-40 bg-white/40 rounded-xl border border-white/60 shadow-2xl backdrop-blur-sm"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            rotate: Math.random() * 45
          }}
          animate={{
            y: [null, Math.random() * -100 - 50, null],
            rotate: [null, Math.random() * 90, null]
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}

export default FloatingBackground
```

- [ ] **Step 2: Update App.jsx to integrate all pieces**

Modify `src/App.jsx`:
```javascript
import React from 'react'
import { StoreProvider } from './context/StoreContext'
import Mascot from './components/Mascot'
import BentoGrid from './components/BentoGrid'
import FloatingBackground from './components/FloatingBackground'
import { ShoppingBag } from 'lucide-react'

function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen text-slate-900 font-sans relative selection:bg-indigo-200">
        <FloatingBackground />
        
        {/* Navbar */}
        <nav className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-white/40 px-8 py-4 flex justify-between items-center shadow-sm">
          <h1 className="text-2xl font-black tracking-tighter">Tamaam.pk</h1>
          <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors">
            <ShoppingBag size={24} />
          </button>
        </nav>

        {/* Main Content */}
        <main className="pt-12 pb-32">
          <header className="max-w-6xl mx-auto px-8 mb-12">
            <h2 className="text-5xl font-black mb-4">Discover Your Next Read.</h2>
            <p className="text-xl text-slate-500 font-medium">Curated books with a touch of magic.</p>
          </header>
          
          <BentoGrid />
        </main>

        <Mascot />
      </div>
    </StoreProvider>
  )
}

export default App
```

- [ ] **Step 3: Run existing tests to ensure no breakage**

Run: `npx vitest run`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx src/components/FloatingBackground.jsx
git commit -m "feat: integrate main components and add magical floating background"
```
