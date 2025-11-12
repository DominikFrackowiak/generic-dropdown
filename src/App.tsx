import './App.css'
import { useState, useEffect } from 'react'
import GenericDropdown from './components/generic-dropdown/generic-dropdown'

function handleClick(event) {
	alert(event.textContent)
}

function Trigger() {
	return (
		<>
			<h2>CLICK ME TO OPEN</h2>
		</>
	)
}

function Body() {
	return (
		<ul>
			<li onClick={e => handleClick(e.target)}>CLICK ME TO CLOSE</li>
		</ul>
	)
}

function App() {
	const [isOpen, setIsOpen] = useState(false)

  useEffect(()=>{

  }, [])

	return (
		<>
			{/* <h1 className='inline-block text-3xl font-bold underline bg-amber-400'>
				Hello world!
			</h1> */}
			<GenericDropdown
				triggerChildren={<Trigger />}
				bodyChildren={<Body />}
				isOpen={isOpen}
				setIsOpen={setIsOpen}
			/>
		</>
	)
}

export default App
