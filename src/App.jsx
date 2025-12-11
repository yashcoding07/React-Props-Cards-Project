import Card from "./components/Card"
import { jobs } from "./data/jobs"

const App = () => {



  return (
    <div className="parent">
      {jobs.map((job, idx) => {
        return (
          <Card key={idx} job={job} />
        )
      })}
    </div>
  )
}

export default App