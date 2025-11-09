import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

// stair component is a page transition animation component
const Stairs = (props) => {

     const currentPath =useLocation().pathname

     const stairParentRef =useRef(null)

     const pageRef = useRef(null) //give reference to actual content of page wrapped in stairs(app)

    useGSAP(function(){
        const tl =gsap.timeline()
        //show the stair container
        tl.to(stairParentRef.current,{
            display :'block'
        })
        //animating stair height (reveal upward)
        tl.from('.stair',{
            height:0,
            stagger :{
                amount: -0.2
            }
        })
        //animating stair height (fall downward)
        tl.to('.stair',{
            y:'100%',
            stagger: {
                amount : -0.25
            }
        })
        //hide stairs again
        tl.to(stairParentRef.current,{
            display:'none'
        })
        //reset the y-position of stair for next animation
        tl.to('.stair',{
            y:'0%',
        })
        //amimating the page content
        gsap.from(pageRef.current,{
            opacity:0,
            delay:1.3,
            scale:1.2,
        })
    },[currentPath]) // when route change,it runs useGSAP hool bcz it depends on [currentPath]
  return (
    <div>
       <div ref={stairParentRef} className='h-screen w-full fixed z-20 top-0'>
        <div className='h-full w-full flex'>
           <div className="stair h-full w-1/5 bg-black"></div>
           <div className="stair h-full w-1/5 bg-black"></div>
           <div className="stair h-full w-1/5 bg-black"></div>
           <div className="stair h-full w-1/5 bg-black"></div>
           <div className="stair h-full w-1/5 bg-black"></div>
        </div>
       </div>
       <div ref={pageRef}>
        {props.children}
       </div>
    </div>
  )
}

export default Stairs
