import { cn } from '../../lib/tw-merge'

interface Props {
	triggerChildren: React.ReactNode | React.ReactElement
	bodyChildren: React.ReactNode | React.ReactElement
	isOpen: boolean
	setIsOpen: (arg: boolean) => void
}

export default function GenericDropdown({
	triggerChildren,
	bodyChildren,
	isOpen,
	setIsOpen,
}: Props) {
	return (
		<>
			<button onClick={() => setIsOpen(isOpen === true ? false : true)}>
				{triggerChildren}
			</button>
			{isOpen ? (
				<div
					className='fixed inset-0 z-40 bg-transparent'
					onClick={() => setIsOpen(isOpen === true ? false : true)}
				></div>
			) : null}
			<div
				className={cn(
					'relative z-50 w-full grid transition-[grid-template-rows, opacity] duration-300 delay-150 ease-out',
					!isOpen ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
				)}
			>
				<div className='overflow-hidden'>{bodyChildren}</div>
			</div>
		</>
	)
}
