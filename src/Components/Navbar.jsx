import Heading from './Heading'
import Point_upper from './Points_upper'
const Navbar = ({isOpen}) => {
return (
    <div className='flex'>
    <div className= {`bg-rose-400 fixed top-0 left-0 h-full z-50 sm:relative ${isOpen ? 'block' : 'hidden sm:block'}`}>
        <Heading />
        <Point_upper />
    </div>
    
    </div>
)
}

export default Navbar
