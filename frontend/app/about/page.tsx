import { Navigation } from '@/components/navigation'
import React from 'react'
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description:
    "About tech.",
}

const About = () => {
	return (
		<main>
      <h1>About</h1>
		<div>I enjoy exploring how software systems evolve when intelligence, data, 
		and thoughtful design come together.</div>
    

      <p>
        This is a personal technical blog focused on systems,
        tooling, and frontend-heavy full-stack development.
      </p>

      <p>
        The site is built with Next.js and FastAPI, optimized
        for static delivery, performance, and long-form reading.
      </p>

      <nav>
        <a href="/">← Home</a>
      </nav>
			</main>
	)
}

export default About