import ChallengePill from "./ChallengePill"
import Progress from "./Progress"

const Navbar = () => {
  return (
    <div className="flex flex-row justify-around p-3 m-3">
        <ChallengePill />
        <Progress dayNumber={1}/>
    </div>
  )
}

export default Navbar