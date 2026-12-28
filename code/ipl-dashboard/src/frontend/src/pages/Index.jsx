import { ArrowRight, CircleXIcon, Cross, CrossIcon, Search } from "lucide-react";
import { useState , useEffect } from "react";
import { useNavigate } from "react-router";

export const Index = () => {
  const [teamName , setTeamName]= useState("");
  const [message , setMessgae] = useState("");
  const navigate = useNavigate();
  const teams = [
    "Mumbai Indians",
  "Pune Warriors",
  "Sunrisers Hyderabad",
  "Gujarat Titans",
  "Lucknow Super Giants",
  "Rajasthan Royals",
  "Kolkata Knight Riders",
  "Royal Challengers Bangalore",
  "Gujarat Lions",
  "Punjab Kings",
  "Rising Pune Supergiant",
  "Kochi Tuskers Kerala",
  "Delhi Capitals",
  "Kings XI Punjab",
  "Royal Challengers Bengaluru",
  "Deccan Chargers",
  "Rising Pune Supergiants",
  "Chennai Super Kings",
  ]
  const [searchTeams,setSearchTeams] = useState([])
  useEffect(()=>{
    let temp = [];
    if(teamName.trim() !== ""){
    teams.forEach((team)=> {
      if(team.toLowerCase().includes(teamName.toLowerCase())){
        temp.push(team);
      }
    })
  }
    setSearchTeams(temp);
    console.log(searchTeams);
  },[teamName])

  const formHandle = () => {
    if(teamName.trim()!==""){
      if(isValidTeamName(teamName.toLowerCase())){
        //send the request
        
        navigate(`/teams/${encodeURIComponent(teamName)}`);

      }else{
        setMessgae("Make sure to use a full team name.")
      }
    }else{
      setMessgae("Field is empty.");
    }

  }
  const isValidTeamName = (teamName) => {
    return teams.find(team => team.toLowerCase() === teamName);
  }
  return (
    <>
      {message !== "" ? (<div className=" absolute w-40 bg-white border-2 border-red-800 flex flex-col items-center rounded-[8px] font-medium text-center top-3 left-[45vw] w-14 p-3"><CircleXIcon size={35} stroke="black"/>{message}</div>) : ""}
    <section className="h-screen flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-20 text-white">
      <div className="w-full max-w-3xl text-center">

        <h1 className="mb-3 mt-5 bg-gradient-to-r from-white via-[#ffc5a1] to-[#f6a139] bg-clip-text text-6xl font-extrabold leading-none tracking-tight text-transparent md:text-8xl">
          IPL Dashboard
        </h1>

        <p className="mb-8 min-h-[3rem] text-base text-slate-200 md:text-xl">
          Explore teams, results and match statistics. [2008 - 2024]
        </p>

        {/* Search box */}
        <form className="flex items-center gap-3 rounded-[28px] border  focus-within:border-3 focus-within:border-amber-700 border-white/30 bg-white px-5 py-3 text-slate-600 shadow-2xl">
          <Search size={22} />

          <input
            aria-label="Search IPL teams"
            placeholder="Search for an IPL team..."
            name="teamName"
            value={teamName}
            onChange={(e)=>{

              setTeamName(e.target.value);
            }}
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-slate-900 outline-none placeholder:text-slate-500"
          />

          <button
            type="button"
            aria-label="Search"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ed1460] to-[#c34825] text-xl text-white transition hover:brightness-110"
            onClick={formHandle}
          >
            <ArrowRight />
          </button>
        </form>

        {/* Quick search */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-slate-300">Quick search</span>

          <button className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100 hover:-translate-y-1  hover:border-orange-200" onClick={()=>setTeamName("Chennai Super Kings")}>
            Chennai Super Kings
          </button>

          <button className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100 hover:-translate-y-1 hover:border-orange-200" onClick={()=>setTeamName("Mumbai Indians")}>
            Mumbai Indians
          </button>

          <button className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100 hover:-translate-y-1 hover:border-orange-200" onClick={()=>setTeamName("Delhi Capitals")}>
            Delhi Capitals
          </button>
        </div>
        {searchTeams.length > 0 ? (<div className=" mt-6 w-full max-h-[200px] bg-amber-50 rounded-[8px] overflow-scroll hide-scrollbar">
            {searchTeams.map(team =>  (
                <button className="w-full text-black text-left p-2 cursor-pointer hover:bg-gray-300 " onClick={()=>setTeamName(team)}>
                  {team}
                </button>
              ))}
        </div>) : ""}
      </div>
    </section>
    </>
  
  );
};