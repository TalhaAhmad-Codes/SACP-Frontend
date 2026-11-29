import {format} from "date-fns"

const Header = ({user}) => {
      const currentDate=new Date();
    const formattedDate = format(currentDate, `EEEE / MMMM d  /  yyyy`);
  return (
      <div className="flex flex-col  font-semibold ">

    <span className=" hidden tracking-wide text-page-title text-primary-text z-60 lg:block absolute top-5 font-dash-mono">
        Dashboard
    </span>
      <div className="uppercase text-dash-eyebrow tracking-wide mb-5  font-dash-mono">
    <span className=" md:flex text-dash-meta text-dash-date ">

    {formattedDate}
    </span>
     <div className="flex flex-col h-full rounded-2xl ">
<div className="text-welcome md:text-welcome-md text-dash-welcome flex flex-col "><div className="flex gap-3">
   Welcome Back,
    <span className="text-dash-name md:text-welcome-md uppercase">{user.name}</span>
    </div> 
    <div className="text-secondary-text text-dash-sub md:text-dash-sub-md">{}</div>
</div>   
        </div>
    </div>
   
      </div>
  )
}

export default Header
